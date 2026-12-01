import type { VercelRequest, VercelResponse } from '@vercel/node'
export default async function handler(req: VercelRequest, res: VercelResponse) {
  const token = process.env.TMDB_READ_ACCESS_TOKEN
  if (!token) return res.status(500).json({ error: 'TMDB_READ_ACCESS_TOKEN is not configured' })
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : ''
  if (q.length < 2) return res.status(200).json({ results: [] })
  try {
    const url = new URL('https://api.themoviedb.org/3/search/multi')
    url.searchParams.set('query', q)
    url.searchParams.set('include_adult', 'false')
    const response = await fetch(url, { headers: { Authorization: `Bearer ${token}`, accept: 'application/json' } })
    if (!response.ok) return res.status(502).json({ error: `TMDB returned ${response.status}` })
    const data = await response.json()
    const results = (data.results ?? []).filter((x: any) => x.media_type === 'movie' || x.media_type === 'tv').slice(0, 8)
    return res.status(200).json({ results })
  } catch { return res.status(502).json({ error: 'Could not reach TMDB.' }) }
}
