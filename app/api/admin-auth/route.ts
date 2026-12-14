import { NextRequest, NextResponse } from 'next/server'
import { createHash, timingSafeEqual } from 'crypto'

// SHA-256 hash of the admin panel password (set 2026-12-14 at owner's request).
// The plain password is never stored in code. To rotate: replace this hash
// with sha256(newPassword) and redeploy, or set ADMIN_PANEL_PASSWORD_HASH env.
const PASSWORD_HASH = process.env.ADMIN_PANEL_PASSWORD_HASH || '96e97e3294c7663048c1d9b5825b8eab5e5103728e32c498b5f76e9efd44788f'
const COOKIE = 'listpak_admin_session'
const SESSION_VALUE = createHash('sha256').update(PASSWORD_HASH + ':listpak-admin-session').digest('hex')

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a); const bb = Buffer.from(b)
  return ba.length === bb.length && timingSafeEqual(ba, bb)
}

export async function POST(req: NextRequest) {
  const { email, password } = await req.json().catch(() => ({}))
  if ((email || '').trim().toLowerCase() !== 'contact@listpak.com') {
    return NextResponse.json({ ok: false, error: 'Only contact@listpak.com can access the Admin Portal.' }, { status: 403 })
  }
  const hash = createHash('sha256').update(String(password || '')).digest('hex')
  if (!safeEqual(hash, PASSWORD_HASH)) {
    return NextResponse.json({ ok: false, error: 'Invalid password.' }, { status: 401 })
  }
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE, SESSION_VALUE, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 12 })
  return res
}

export async function GET(req: NextRequest) {
  const v = req.cookies.get(COOKIE)?.value || ''
  return NextResponse.json({ ok: safeEqual(v, SESSION_VALUE) })
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE, '', { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 0 })
  return res
}
