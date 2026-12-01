import type { VercelRequest, VercelResponse } from '@vercel/node'
import { db, requireAuth, methodNotAllowed } from '../_lib.js'
export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const sql = db()
    if (req.method === 'GET') {
      const rows = await sql`SELECT * FROM media_entries ORDER BY created_at DESC`
      const entries = rows.map(normalizeEntry)
      res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')
      return res.status(200).json({ entries })
    }
    if (req.method === 'POST') {
      if (!requireAuth(req, res)) return
      const b = req.body ?? {}
      if (!Number.isInteger(b.tmdb_id) || !['movie', 'tv'].includes(b.media_type) || typeof b.title !== 'string') return res.status(400).json({ error: 'Invalid media entry.' })
      const rows = await sql`INSERT INTO media_entries (tmdb_id, media_type, title, release_year, poster_path, overview) VALUES (${b.tmdb_id}, ${b.media_type}, ${b.title.slice(0,300)}, ${b.release_year ?? null}, ${b.poster_path ?? null}, ${b.overview ?? null}) ON CONFLICT (tmdb_id, media_type) DO NOTHING RETURNING *`
      if (rows.length) return res.status(201).json({ entry: normalizeEntry(rows[0]), already_exists: false })
      const existing = await sql`SELECT * FROM media_entries WHERE tmdb_id = ${b.tmdb_id} AND media_type = ${b.media_type} LIMIT 1`
      return res.status(200).json({ entry: normalizeEntry(existing[0]), already_exists: true })
    }
    return methodNotAllowed(res, ['GET', 'POST'])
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
