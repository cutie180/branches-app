import { NextRequest, NextResponse } from 'next/server'
import { createHash, timingSafeEqual } from 'crypto'

// Admin panel password lives ONLY in Cloudflare variables (Secret type):
//   ADMIN_PANEL_PASSWORD
// It is never stored in code. To rotate, change that Secret in the
// Cloudflare dashboard (Workers & Pages -> branches-app -> Settings ->
// Variables and Secrets) and redeploy.
const ADMIN_EMAIL = 'contact@listpak.com'
const COOKIE = 'listpak_admin_session'

function sessionValue() {
  const pw = process.env.ADMIN_PANEL_PASSWORD || ''
  return createHash('sha256').update(pw + ':listpak-admin-session').digest('hex')
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a); const bb = Buffer.from(b)
  return ba.length === bb.length && timingSafeEqual(ba, bb)
}

export async function POST(req: NextRequest) {
  const expected = process.env.ADMIN_PANEL_PASSWORD
  if (!expected) {
    return NextResponse.json(
      { ok: false, error: 'Admin password is not configured. Set ADMIN_PANEL_PASSWORD (Secret) in Cloudflare variables and redeploy.' },
      { status: 500 }
    )
  }
  const { email, password } = await req.json().catch(() => ({}))
  if ((email || '').trim().toLowerCase() !== ADMIN_EMAIL) {
    return NextResponse.json({ ok: false, error: 'Only contact@listpak.com can access the Admin Portal.' }, { status: 403 })
  }
  if (!safeEqual(String(password || ''), expected)) {
    return NextResponse.json({ ok: false, error: 'Invalid password.' }, { status: 401 })
  }
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE, sessionValue(), { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 12 })
  return res
}

export async function GET(req: NextRequest) {
  if (!process.env.ADMIN_PANEL_PASSWORD) return NextResponse.json({ ok: false })
  const v = req.cookies.get(COOKIE)?.value || ''
  return NextResponse.json({ ok: safeEqual(v, sessionValue()) })
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE, '', { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 0 })
  return res
}
