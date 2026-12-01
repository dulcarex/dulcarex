import type { VercelRequest, VercelResponse } from '@vercel/node'
import { isAuthenticated } from './_lib.js'
export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store')
  return res.status(200).json({ authenticated: isAuthenticated(req) })
}
