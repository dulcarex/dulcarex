import type { VercelRequest, VercelResponse } from '@vercel/node'
import { db, requireAuth, methodNotAllowed } from '../_lib.js'
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!requireAuth(req, res)) return
  const id = req.query.id
  if (typeof id !== 'string' || !/^\d+$/.test(id)) return res.status(400).json({ error: 'Invalid entry ID.' })
  try {
    const sql = db()
    if (req.method === 'PATCH') {
      const b = req.body ?? {}
      const status = ['watched','watching','watchlist','dropped'].includes(b.status) ? b.status : 'watchlist'
      const enjoyment = b.enjoyment === null ? null : Math.max(0, Math.min(6, Number(b.enjoyment)))
      const score = b.score === null ? null : Math.max(0, Math.min(10, Number(b.score)))
      const comments = typeof b.comments === 'string' ? b.comments.slice(0,10000) : ''
      const rows = await sql`UPDATE media_entries SET status=${status}, enjoyment=${enjoyment}, score=${score}, comments=${comments} WHERE id=${Number(id)} RETURNING *`
      if (!rows.length) return res.status(404).json({ error: 'Entry not found.' })
      return res.status(200).json({ entry: normalizeEntry(rows[0]) })
    }
    if (req.method === 'DELETE') {
      await sql`DELETE FROM media_entries WHERE id=${Number(id)}`
      return res.status(200).json({ ok: true })
    }
    return methodNotAllowed(res, ['PATCH','DELETE'])
  } catch (e) { return res.status(500).json({ error: e instanceof Error ? e.message : 'Database error' }) }
}

function normalizeEntry(row: Record<string, any>) {
  return {
    ...row,
    id: String(row.id),
    tmdb_id: Number(row.tmdb_id),
    release_year: row.release_year == null ? null : Number(row.release_year),
    enjoyment: row.enjoyment == null ? null : Number(row.enjoyment),
    score: row.score == null ? null : Number(row.score),
  }
}
