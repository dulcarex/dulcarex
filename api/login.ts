import type { VercelRequest, VercelResponse } from '@vercel/node'
import { setSession, methodNotAllowed } from './_lib.js'

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return methodNotAllowed(res, ['POST'])
  const expected = process.env.ARCHIVE_PASSWORD
  if (!expected) return res.status(500).json({ error: 'ARCHIVE_PASSWORD is not configured' })
  const supplied = req.body?.password
  if (typeof supplied !== 'string' || supplied.length > 200 || supplied !== expected) return res.status(401).json({ error: 'Incorrect password.' })
  setSession(res)
  return res.status(200).json({ ok: true })
}
