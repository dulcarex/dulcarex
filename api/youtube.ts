import type { VercelRequest, VercelResponse } from '@vercel/node'

type Video = { id: string; title: string; published: string }

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600')
  try {
    // Resolve the channel handle to its stable channel ID, then read its public uploads RSS feed.
    const channelResponse = await fetch('https://www.youtube.com/@dulcarex', {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; DulcarexSite/1.0)' },
    })
    if (!channelResponse.ok) throw new Error(`YouTube channel lookup returned ${channelResponse.status}`)
    const html = await channelResponse.text()
    const channelId =
      html.match(/"channelId":"(UC[\w-]{22})"/)?.[1] ??
      html.match(/"externalId":"(UC[\w-]{22})"/)?.[1] ??
      html.match(/<meta[^>]+itemprop="channelId"[^>]+content="(UC[\w-]{22})"/)?.[1]
    if (!channelId) throw new Error('Could not resolve the YouTube channel ID')

    const feedResponse = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; DulcarexSite/1.0)' },
    })
    if (!feedResponse.ok) throw new Error(`YouTube uploads feed returned ${feedResponse.status}`)
    const xml = await feedResponse.text()
    const videos: Video[] = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((match) => {
      const entry = match[1]
      const value = (tag: string) => entry.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`))?.[1]
        ?.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'") ?? ''
      return { id: value('yt:videoId'), title: value('title'), published: value('published') }
    }).filter(video => video.id)
    return res.status(200).json({ videos, channelId })
  } catch (error) {
    return res.status(502).json({ error: error instanceof Error ? error.message : 'Could not load YouTube uploads.' })
  }
}
