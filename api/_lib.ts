import type { VercelRequest, VercelResponse } from '@vercel/node'
import { neon } from '@neondatabase/serverless'
import { createHmac, timingSafeEqual } from 'node:crypto'

export function db() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL is not configured')
  return neon(url)
}

function signature(value: string) {
  const secret = process.env.SESSION_SECRET
  if (!secret) throw new Error('SESSION_SECRET is not configured')
  return createHmac('sha256', secret).update(value).digest('hex')
}

export function setSession(res: VercelResponse) {
  const value = `${Date.now() + 1000 * 60 * 60 * 24 * 30}`
  const token = `${value}.${signature(value)}`
  res.setHeader('Set-Cookie', `archive_session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=2592000`)
}

export function clearSession(res: VercelResponse) {
  res.setHeader('Set-Cookie', 'archive_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0')
}

export function isAuthenticated(req: VercelRequest) {
  const raw = req.headers.cookie?.split(';').map(v => v.trim()).find(v => v.startsWith('archive_session='))?.slice('archive_session='.length)
  if (!raw) return false
  const [value, supplied] = raw.split('.')
  if (!value || !supplied || Number(value) < Date.now()) return false
  try {
    const expected = signature(value)
    const a = Buffer.from(supplied)
    const b = Buffer.from(expected)
    return a.length === b.length && timingSafeEqual(a, b)
  } catch { return false }
}

export function requireAuth(req: VercelRequest, res: VercelResponse) {
  if (isAuthenticated(req)) return true
  res.status(401).json({ error: 'Please unlock your archive first.' })
  return false
}

export function methodNotAllowed(res: VercelResponse, allowed: string[]) {
  res.setHeader('Allow', allowed.join(', '))
  return res.status(405).json({ error: 'Method not allowed' })
}
