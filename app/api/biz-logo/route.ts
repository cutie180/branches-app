import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/firebase'
import { doc, getDoc } from 'firebase/firestore/lite'

export const revalidate = 86400

export async function GET(request: NextRequest) {
  // QUOTA FIX (2026-12-30): every logo was a full Firestore doc read.
  // Serve from Cloudflare Cache API (per colo, 30d) before touching Firestore.
  const cacheStore = (globalThis as any).caches?.default
  const cacheKey = new Request(request.url)
  if (cacheStore) {
    const hit = await cacheStore.match(cacheKey).catch(() => null)
    if (hit) return hit
  }
  const response = await handleLogo(request)
  if (cacheStore && response.status === 200) {
    const toCache = response.clone()
    // Cache API needs cacheable headers
    const headers = new Headers(toCache.headers)
    if (!headers.get('Cache-Control')) headers.set('Cache-Control', 'public, max-age=2592000')
    cacheStore.put(cacheKey, new Response(toCache.body, { status: 200, headers })).catch(() => {})
  }
  return response
}

async function handleLogo(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  const type = searchParams.get('type') || 'logo'

  if (!id) {
    return new NextResponse('Missing id', { status: 400 })
  }

  try {
    const docRef = doc(db, 'businesses', id)
    const docSnap = await getDoc(docRef)

    if (!docSnap.exists()) {
      return NextResponse.redirect(new URL('/placeholder-logo.png', request.url), { headers: { 'Cache-Control': 'public, max-age=86400' } })
    }

    const data = docSnap.data()
    const rawImage = (type === 'cover' ? (data.coverImage || data.coverUrl) : (data.logo || data.logoUrl || '')) as string

    if (!rawImage || typeof rawImage !== 'string') {
      return NextResponse.redirect(new URL('/placeholder-logo.png', request.url), { headers: { 'Cache-Control': 'public, max-age=86400' } })
    }

    if (rawImage.startsWith('data:image/')) {
      const parts = rawImage.split(';base64,')
      if (parts.length === 2) {
        const mimeType = parts[0].replace('data:', '') || 'image/png'
        const buffer = Buffer.from(parts[1], 'base64')

        return new NextResponse(buffer, {
          status: 200,
          headers: {
            'Content-Type': mimeType,
            'Cache-Control': 'public, max-age=31536000, immutable',
            'Content-Length': buffer.length.toString(),
          },
        })
      }
    }

    if (rawImage.startsWith('http://') || rawImage.startsWith('https://')) {
      return NextResponse.redirect(rawImage, { headers: { 'Cache-Control': 'public, max-age=86400' } })
    }

    return NextResponse.redirect(new URL('/placeholder-logo.png', request.url), { headers: { 'Cache-Control': 'public, max-age=86400' } })
  } catch (error) {
    console.error('Error serving business image:', error)
    return NextResponse.redirect(new URL('/placeholder-logo.png', request.url), { headers: { 'Cache-Control': 'public, max-age=86400' } })
  }
}
