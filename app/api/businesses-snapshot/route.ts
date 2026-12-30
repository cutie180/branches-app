import { NextResponse } from 'next/server'
import { getAllBusinesses } from '@/lib/db-service'

// Public snapshot endpoint (quota fix 2026-12-30): browsers read approved
// businesses from here (CDN-cached 1h) instead of querying Firestore
// directly, where every new visitor burned ~150 document reads.
export const revalidate = 3600

export async function GET() {
  const items = await getAllBusinesses(false)
  return NextResponse.json(
    { at: Date.now(), items },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    }
  )
}
