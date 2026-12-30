import { NextResponse } from 'next/server'
import { getAllBusinesses } from '@/lib/db-service'

// Public snapshot endpoint (quota fix 2026-12-30): browsers read approved
// businesses from here instead of querying Firestore directly, where every
// new visitor burned ~150 document reads.
//
// NOT ISR: no revalidation queue is configured on Cloudflare/OpenNext, so
// `revalidate = 3600` never refreshed this route — it kept serving the
// build-time seed-only copy (78 items, generated 09:49 PKT during the
// quota outage) for the rest of 2026-12-30 even after the quota reset.
// force-dynamic + the in-memory TTL/error-backoff in getAllBusinesses()
// bound Firestore reads to ~once/hour/isolate; the Cache-Control below
// still lets any CDN cache a full snapshot for an hour, while a
// seed-level (partial) snapshot is cached only briefly so it self-heals
// within a minute of Firestore recovering.
export const dynamic = 'force-dynamic'

export async function GET() {
  const items = await getAllBusinesses(false)
  const partial = items.length < 100 // seed set is ~78; full list is ~168
  return NextResponse.json(
    { at: Date.now(), items },
    {
      headers: {
        'Cache-Control': partial
          ? 'public, s-maxage=60, stale-while-revalidate=60'
          : 'public, s-maxage=3600, stale-while-revalidate=600',
      },
    }
  )
}
