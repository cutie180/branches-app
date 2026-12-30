import { cache } from 'react'
import { MOCK_BUSINESSES, BusinessItem, ContactMessage, RejectedBusinessNotice } from './data'
import { db } from './firebase'
import { collection, getDocs, query, where, limit, addDoc, doc, updateDoc, deleteDoc, setDoc } from 'firebase/firestore/lite'
import { sanitizeText, sanitizeUrl, sanitizeImageUrl, sanitizePhone } from './sanitizer'

// Memory cache store for super fast reads and SSG generation
// Listings removed by owner decision (2026-12-21): spammy prize-bond /
// SNGPL bill-check pages. Filtered everywhere, including Firestore copies.
const REMOVED_BUSINESS_SLUGS = new Set([
  'rs-25000-prize-bond-draw-schedule',
  'rs-25000-premium-prize-bond-draw-schedule-overview-islamabad',
  'sngpl-online-bill-check-14-digit',
  'sngpl-online-bill-check-14-digit-account-id-lahore',
])
const withoutRemoved = (items: BusinessItem[]) =>
  items.filter(b => !REMOVED_BUSINESS_SLUGS.has((b.slug || '').toLowerCase()))

let memoryBusinessesCache: BusinessItem[] = [...MOCK_BUSINESSES]
let memoryContactMessagesCache: ContactMessage[] = []

export function normalizeSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

/**
 * Generate clean SEO friendly business slug.
 * - ONLY the business name.
 * - If exactly 1 unique city is selected: appends the city name (e.g. "shadab-group-real-estate-builders-sargodha")
 * - If 2 or more cities are selected: NO city in slug, only business name (e.g. "shadab-group-real-estate-builders")
 * - Prevents repetitive keywords and prevents duplicate city tokens.
 */
export function generateBusinessSlug(name: string, cities?: string[] | string): string {
  const cleanName = (name || '').trim()
  const cityList = Array.isArray(cities)
    ? Array.from(new Set(cities.map(c => (c || '').trim()).filter(Boolean)))
    : (cities ? [cities.trim()] : [])

  const validCities = cityList.filter(c => {
    const lc = c.toLowerCase()
    return lc !== 'pakistan' && lc !== 'all cities' && lc !== 'all pakistan' && lc !== 'nationwide'
  })

  let nameNorm = normalizeSlug(cleanName)

  // If exactly 1 unique city is selected: append that single city
  if (validCities.length === 1) {
    const cityNorm = normalizeSlug(validCities[0])
    if (cityNorm) {
      if (nameNorm.endsWith(`-in-${cityNorm}`)) {
        nameNorm = nameNorm.slice(0, -(4 + cityNorm.length)).replace(/-+$/, '')
      } else if (nameNorm.endsWith(`-${cityNorm}`)) {
        nameNorm = nameNorm.slice(0, -(1 + cityNorm.length)).replace(/-+$/, '')
      }
      return `${nameNorm || normalizeSlug(cleanName)}-${cityNorm}`
    }
  }

  // If 2 or more cities (or 0 valid cities): NO city in route slug, ONLY the name
  for (const c of validCities) {
    const cNorm = normalizeSlug(c)
    if (cNorm) {
      if (nameNorm.endsWith(`-in-${cNorm}`)) {
        nameNorm = nameNorm.slice(0, -(4 + cNorm.length)).replace(/-+$/, '')
      } else if (nameNorm.endsWith(`-${cNorm}`)) {
        nameNorm = nameNorm.slice(0, -(1 + cNorm.length)).replace(/-+$/, '')
      }
    }
  }

  return nameNorm || normalizeSlug(cleanName) || 'business'
}

/**
 * Deprecated review helper: returns empty array to strictly comply with Google AdSense
 * policy prohibiting fabricated customer reviews or artificial ratings.
 */
export const GENERATE_STARTER_REVIEWS = (_businessName: string): any[] => []

export function normalizeBusinessDoc(docId: string, data: any): BusinessItem {
  const bName = data.businessName || data.name || 'Verified Business'
  const rawStatus = (data.status || '').toString().toLowerCase().trim()
  const rawPaymentStatus = (data.paymentStatus || '').toString().toUpperCase().trim()
  
  // Extract payment screenshot from all possible fields
  const screenshot = data.paymentScreenshot || 
    data.paymentProof || 
    data.screenshotUrl || 
    data.proofDoc || 
    data.paymentDetails?.paymentScreenshot || 
    data.paymentDetails?.screenshot || 
    data.paymentDetails?.paymentProof || 
    ''

  const paymentMethod = data.paymentMethod || 
    data.paymentDetails?.paymentMethod || 
    'Easypaisa'

  const refNumber = data.paymentReference || 
    data.referenceNumber || 
    data.transactionRef || 
    data.transactionId || 
    data.paymentDetails?.referenceNumber || 
    data.paymentDetails?.transactionRef || 
    ''

  const paymentDetails = data.paymentDetails || (screenshot ? {
    paymentMethod,
    referenceNumber: refNumber,
    paymentScreenshot: screenshot,
    amount: Number(data.amount || data.paymentDetails?.amount || 50),
    paymentDate: data.paymentDate || data.submittedAt || data.createdAt || new Date().toISOString()
  } : undefined)

  // Determine normalized status:
  let itemStatus: 'pending' | 'approved' | 'rejected' = 'approved'
  if (rawStatus === 'rejected') {
    itemStatus = 'rejected'
  } else if (
    rawStatus === 'approved' ||
    rawStatus === 'active' ||
    rawStatus === 'published' ||
    data.isApproved === true ||
    (data.approvedAt && rawStatus !== 'pending')
  ) {
    itemStatus = 'approved'
  } else if (rawStatus === 'pending' || rawStatus === 'pending_approval' || (data.createdAt && !data.approvedAt) || screenshot || rawPaymentStatus === 'PENDING') {
    itemStatus = 'pending'
  }

  const paymentStatus = rawPaymentStatus || (screenshot || paymentDetails ? 'PENDING' : (itemStatus === 'approved' ? 'VERIFIED' : 'UNPAID'))

  const itemSlug = data.slug || normalizeSlug(bName)
  
  const docLocations = data.locations && data.locations.length > 0
    ? data.locations
    : [{ city: data.city || 'Pakistan', address: data.address || 'Commercial Center, Pakistan', isPrimary: true }]
  const docCities = data.cities && data.cities.length > 0
    ? data.cities
    : Array.from(new Set(docLocations.map((l: { city: string }) => l.city)))
  const primaryLoc = docLocations.find((l: { isPrimary?: boolean }) => l.isPrimary) || docLocations[0]

  return {
    id: docId || data.id || 'biz-' + Date.now(),
    userId: data.userId || '',
    slug: itemSlug,
    name: bName,
    category: data.category || 'Services',
    categoryId: data.categoryId || data.category || 'services',
    city: primaryLoc.city || data.city || 'Pakistan',
    cities: docCities,
    province: data.province || 'Pakistan',
    rating: Number.isFinite(data.rating) ? data.rating : 0,
    reviewCount: data.reviewCount || (data.reviews ? data.reviews.length : 0),
    verified: data.verified === true,
    isClaimed: data.isClaimed === true,
    isFeatured: data.isFeatured === true,
    status: itemStatus,
    submittedAt: data.submittedAt || data.createdAt || new Date().toISOString(),
    approvedAt: data.approvedAt,
    approvedBy: data.approvedBy,
    rejectionReason: data.rejectionReason,
    ownerName: data.ownerName || data.fullName || 'Business Representative',
    phone: data.phone || '+92 300 0000000',
    whatsapp: data.whatsapp || '923000000000',
    email: data.email || 'contact@business.pk',
    website: data.website || data.websiteUrl || 'https://listpak.com',
    address: primaryLoc.address || data.address || 'Commercial Center, Pakistan',
    locations: docLocations,
    coverImage: (() => {
      const rawCover = (data.coverImage || data.coverUrl || '').trim()
      if (rawCover.startsWith('data:image/')) {
        return `/api/biz-logo?id=${encodeURIComponent(docId)}&type=cover`
      }
      return rawCover || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'
    })(),
    logo: (() => {
      const isCrustCrave = itemSlug === 'crust-crave-karachi' || itemSlug.includes('crust-crave')
      const isShadab = itemSlug === 'shadab-group-real-estate-builders' || itemSlug.includes('shadab')
      const isIndrive = itemSlug.includes('indrive') || bName.toLowerCase().includes('indrive')
      const rawLogo = (data.logo || data.logoUrl || '').trim()

      if (isCrustCrave) {
        return '/crust-and-crave-logo.jpg'
      }
      if (isShadab) {
        return '/shadab-group-logo.png'
      }
      if (isIndrive) {
        return '/indrive-logo.png'
      }
      if (rawLogo) {
        if (rawLogo.startsWith('data:image/')) {
          return `/api/biz-logo?id=${encodeURIComponent(docId)}`
        }
        return rawLogo
      }
      return 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80'
    })(),
    description: data.description || data.aboutText || data.shortIntro || 'Verified business listing on ListPak.',
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    metaTitle: data.metaTitle,
    metaDescription: data.metaDescription,
    canonical: data.canonical,
    introduction: data.introduction || data.shortIntro,
    secondaryCategories: data.secondaryCategories,
    schemaType: data.schemaType,
    services: data.services || ['General Services', 'Customer Support'],
    detailedServices: data.detailedServices,
    sections: data.sections,
    operatingHours: data.operatingHours || { 'Monday - Sunday': '10:00 AM - 09:00 PM' },
    features: data.features || ['Verified Profile'],
    paymentDetails,
    paymentScreenshot: screenshot,
    paymentStatus,
    tier: data.tier || data.paymentDetails?.tier || undefined,
    reviews: data.reviews && data.reviews.length > 0 ? data.reviews : [],
    faqs: data.faqs || []
  }
}

// Local storage keys for browser client persistence
const LOCAL_CUSTOM_BIZ_KEY = 'listpak_custom_businesses'
const LOCAL_USER_BIZ_IDS_KEY = 'listpak_user_business_ids'

function getStoredCustomBusinesses(): BusinessItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(LOCAL_CUSTOM_BIZ_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch (_) {
    return []
  }
}

function saveStoredCustomBusiness(biz: BusinessItem) {
  if (typeof window === 'undefined') return
  try {
    const current = getStoredCustomBusinesses()
    const updated = [biz, ...current.filter(b => b.id !== biz.id && b.slug.toLowerCase() !== biz.slug.toLowerCase())]
    localStorage.setItem(LOCAL_CUSTOM_BIZ_KEY, JSON.stringify(updated))

    // Also register to user's local business ID list if applicable
    if (biz.userId || biz.email) {
      const rawIds = localStorage.getItem(LOCAL_USER_BIZ_IDS_KEY)
      const ids: string[] = rawIds ? JSON.parse(rawIds) : []
      if (!ids.includes(biz.id)) {
        ids.push(biz.id)
        localStorage.setItem(LOCAL_USER_BIZ_IDS_KEY, JSON.stringify(ids))
      }
    }
  } catch (_) {}
}

function updateStoredCustomBusiness(idOrSlug: string, updates: Partial<BusinessItem>) {
  if (typeof window === 'undefined') return
  try {
    const current = getStoredCustomBusinesses()
    const norm = idOrSlug.toLowerCase().trim()
    const updated = current.map(b => {
      if (b.id === idOrSlug || b.slug.toLowerCase() === norm || b.name.toLowerCase() === norm) {
        return { ...b, ...updates }
      }
      return b
    })
    localStorage.setItem(LOCAL_CUSTOM_BIZ_KEY, JSON.stringify(updated))
  } catch (_) {}
}

const LOCAL_REJECTED_NOTICES_KEY = 'listpak_rejected_business_notices'

export function removeStoredCustomBusiness(idOrSlug: string, altSlug?: string) {
  if (typeof window === 'undefined') return
  try {
    const norm = (idOrSlug || '').toLowerCase().trim()
    const altNorm = (altSlug || '').toLowerCase().trim()
    const current = getStoredCustomBusinesses()
    const updated = current.filter(b => {
      const bId = (b.id || '').toLowerCase().trim()
      const bSlug = (b.slug || '').toLowerCase().trim()
      const matchPrimary = bId === norm || bSlug === norm
      const matchAlt = altNorm ? (bId === altNorm || bSlug === altNorm) : false
      return !matchPrimary && !matchAlt
    })
    localStorage.setItem(LOCAL_CUSTOM_BIZ_KEY, JSON.stringify(updated))

    const rawIds = localStorage.getItem(LOCAL_USER_BIZ_IDS_KEY)
    if (rawIds) {
      const ids: string[] = JSON.parse(rawIds)
      const filteredIds = ids.filter(i => {
        const iNorm = i.toLowerCase().trim()
        return iNorm !== norm && (!altNorm || iNorm !== altNorm)
      })
      localStorage.setItem(LOCAL_USER_BIZ_IDS_KEY, JSON.stringify(filteredIds))
    }
  } catch (_) {}
}

export function getStoredRejectedNotices(): RejectedBusinessNotice[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(LOCAL_REJECTED_NOTICES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch (_) {
    return []
  }
}

export function saveStoredRejectedNotice(notice: RejectedBusinessNotice) {
  if (typeof window === 'undefined') return
  try {
    const current = getStoredRejectedNotices()
    const updated = [notice, ...current.filter(n => n.id !== notice.id && n.businessId !== notice.businessId)]
    localStorage.setItem(LOCAL_REJECTED_NOTICES_KEY, JSON.stringify(updated))
  } catch (_) {}
}

export function dismissStoredRejectedNotice(noticeId: string) {
  if (typeof window === 'undefined') return
  try {
    const current = getStoredRejectedNotices()
    const updated = current.map(n => n.id === noticeId ? { ...n, dismissed: true } : n).filter(n => !n.dismissed)
    localStorage.setItem(LOCAL_REJECTED_NOTICES_KEY, JSON.stringify(updated))
  } catch (_) {}
}

/**
 * Fetch all businesses. If includePending is false (default), returns ONLY approved businesses.
 */
// Firestore read cache: the free-tier daily read quota is easily exhausted
// when every page render re-reads the whole collection. Reuse the last
// successful snapshot for a while (admin/pending views refresh sooner),
// and back off after errors (e.g. quota) instead of retrying every call.
//
// Partial-data guard (2026-12-24): on a cold start the in-memory cache only
// holds seed listings (~78), so when the Firestore read failed on quota the
// site/admin/sitemap served that partial seed set and businesses looked
// deleted. Fix: persist the last FULL snapshot (browser localStorage on the
// client, Cloudflare Cache API on the server), adopt it on cold start, never
// replace a fuller snapshot with a smaller one, dedupe concurrent fetches,
// and back off after errors even when no fetch has succeeded yet.
let businessesFetchedAt = 0
let businessesFromFirestore = false
let businessesCacheHasPending = false
let businessesErrorAt = 0
let businessesFetchInFlight: Promise<void> | null = null
let businessesFetchInFlightPending = false
let persistedSnapshotLoaded = false
const BUSINESSES_TTL_PUBLIC_MS = 60 * 60 * 1000
const BUSINESSES_TTL_ADMIN_MS = 5 * 60 * 1000 // was 60s: admin open burned ~170 reads/min
const BUSINESSES_ERROR_BACKOFF_MS = 30 * 60 * 1000 // quota error: retry at most twice/hour per isolate
const BUSINESSES_SNAPSHOT_KEY = 'listpak-businesses-snapshot-v2'
const BUSINESSES_SNAPSHOT_URL = 'https://www.listpak.com/__businesses-snapshot-v2'

type BusinessesSnapshot = { at: number; items: BusinessItem[] }

async function loadPersistedSnapshot(): Promise<BusinessesSnapshot | null> {
  try {
    if (typeof window !== 'undefined') {
      const raw = localStorage.getItem(BUSINESSES_SNAPSHOT_KEY)
      if (!raw) return null
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed?.items) ? parsed : null
    }
    const cacheStore = (globalThis as any).caches?.default
    if (!cacheStore) return null
    const hit = await cacheStore.match(BUSINESSES_SNAPSHOT_URL)
    if (!hit) return null
    const parsed = await hit.json()
    return Array.isArray(parsed?.items) ? parsed : null
  } catch (_) {
    return null
  }
}

function trimForSnapshot(items: BusinessItem[]): BusinessItem[] {
  // Payment screenshots / data-URI images make snapshots many MB and the
  // Cache API / localStorage put silently fails. Strip them: logos/covers
  // are served via /api/biz-logo, screenshots only matter in admin (live read).
  return items.map(b => ({
    ...b,
    paymentDetails: undefined,
    paymentScreenshot: undefined,
    logo: b.logo?.startsWith('data:image/') ? `/api/biz-logo?id=${encodeURIComponent(b.id)}` : b.logo,
    coverImage: b.coverImage?.startsWith('data:image/')
      ? `/api/biz-logo?id=${encodeURIComponent(b.id)}&type=cover`
      : b.coverImage,
  }))
}

async function savePersistedSnapshot(items: BusinessItem[]): Promise<void> {
  const snapshot: BusinessesSnapshot = { at: Date.now(), items: trimForSnapshot(items) }
  try {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(BUSINESSES_SNAPSHOT_KEY, JSON.stringify(snapshot))
      } catch (_) {
        // localStorage quota: store a trimmed copy (counts/status/slugs intact)
        const trimmed = snapshot.items.map(b => ({ ...b, description: (b.description || '').slice(0, 300) }))
        localStorage.setItem(BUSINESSES_SNAPSHOT_KEY, JSON.stringify({ at: snapshot.at, items: trimmed }))
      }
      return
    }
    const cacheStore = (globalThis as any).caches?.default
    if (!cacheStore) return
    await cacheStore.put(
      BUSINESSES_SNAPSHOT_URL,
      new Response(JSON.stringify(snapshot), {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=2592000' },
      })
    )
  } catch (_) {}
}

function mergeBusinesses(primary: BusinessItem[], extra: BusinessItem[]): BusinessItem[] {
  const slugs = new Set(primary.map(b => b.slug.toLowerCase()))
  const ids = new Set(primary.map(b => b.id.toLowerCase()))
  return [...primary, ...extra.filter(b => !slugs.has(b.slug.toLowerCase()) && !ids.has(b.id.toLowerCase()))]
}

// Root cause of the recurring partial list (2026-12-24): business docs carry
// base64 payment screenshots + data-URI logos (~50KB/doc, 359 docs ≈ 18MB).
// Reading the whole collection with the SDK on Cloudflare Workers blows the
// CPU/memory budget (and burns 359 free-tier reads per cold isolate), so the
// read failed and pages/sitemap fell back to the ~76 seed listings — even
// after the daily quota reset. Public reads now use a Firestore REST
// runQuery for APPROVED docs only, projecting light fields (no screenshots,
// no data-URI images): ~104 docs / ~0.6MB. Logos/covers go via /api/biz-logo.
// Bulk list read stays light (~200KB): heavy text fields (description,
// faqs, services, locations...) tripled the payload to ~584KB and the
// Workers free-tier CPU budget killed the refresh, dropping the site to
// the seed set once the 1-day snapshot expired (2026-12-27 Hoist 404).
// Detail pages fetch their single doc with DETAIL_BUSINESS_FIELDS.
const PUBLIC_BUSINESS_FIELDS = [
  'businessName', 'name', 'slug', 'status', 'category', 'categoryId', 'city',
  'cities', 'province', 'rating', 'reviewCount', 'verified', 'isFeatured',
  'createdAt', 'approvedAt', 'phone', 'whatsapp', 'email', 'website',
  'websiteUrl', 'address', 'shortIntro', 'secondaryCategories',
  'isApproved', 'paymentStatus', 'tier', 'id',
]
const DETAIL_BUSINESS_FIELDS = [
  ...PUBLIC_BUSINESS_FIELDS,
  'isClaimed', 'submittedAt', 'ownerName', 'fullName', 'locations',
  'description', 'aboutText', 'seoTitle', 'seoDescription', 'metaTitle',
  'metaDescription', 'canonical', 'introduction', 'schemaType', 'services',
  'operatingHours', 'features', 'faqs', 'userId',
]

function decodeFirestoreValue(v: any): any {
  if (!v || typeof v !== 'object') return v
  if ('stringValue' in v) return v.stringValue
  if ('integerValue' in v) return Number(v.integerValue)
  if ('doubleValue' in v) return v.doubleValue
  if ('booleanValue' in v) return v.booleanValue
  if ('timestampValue' in v) return v.timestampValue
  if ('nullValue' in v) return null
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(decodeFirestoreValue)
  if ('mapValue' in v) {
    const out: Record<string, any> = {}
    for (const [k, val] of Object.entries(v.mapValue.fields || {})) out[k] = decodeFirestoreValue(val)
    return out
  }
  return undefined
}

async function fetchBusinessesLight(field: string, value: string, fields: string[]): Promise<BusinessItem[]> {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'branches-app-ff0a2'
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY || ''
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:runQuery?key=${apiKey}`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'businesses' }],
        where: {
          fieldFilter: {
            field: { fieldPath: field },
            op: 'EQUAL',
            value: { stringValue: value },
          },
        },
        select: { fields: fields.map((f) => ({ fieldPath: f })) },
      },
    }),
  })
  if (!res.ok) throw new Error(`Firestore runQuery failed: ${res.status}`)
  const rows = await res.json()
  const items: BusinessItem[] = []
  for (const row of Array.isArray(rows) ? rows : []) {
    const docSnap = row?.document
    if (!docSnap?.name) continue
    const docId = docSnap.name.split('/').pop() || ''
    const data: Record<string, any> = {}
    for (const [k, val] of Object.entries(docSnap.fields || {})) data[k] = decodeFirestoreValue(val)
    const item = normalizeBusinessDoc(docId, data)
    // Logo/cover were not projected; serve them via the image endpoint
    // (it redirects to the stored URL or decodes the data-URI).
    if (!item.logo.startsWith('/')) item.logo = `/api/biz-logo?id=${encodeURIComponent(docId)}`
    if (item.coverImage.includes('images.unsplash.com')) {
      item.coverImage = `/api/biz-logo?id=${encodeURIComponent(docId)}&type=cover`
    }
    items.push(item)
  }
  return items
}

async function refreshBusinessesFromFirestore(localItems: BusinessItem[], includePending: boolean): Promise<void> {
  let firestoreItems: BusinessItem[]
  if (includePending) {
    // Admin: light REST queries instead of reading the whole collection
    // with full docs (base64 screenshots/logos ~18MB) — that read failed
    // on quota/CPU and admin silently fell back to the old snapshot, so
    // new pending submissions never appeared. Pending docs are few, so
    // project their payment fields too; approved stay light.
    const [pendingItems, approvedItems] = await Promise.all([
      fetchBusinessesLight('status', 'pending', [...DETAIL_BUSINESS_FIELDS, 'paymentScreenshot', 'paymentDetails', 'paymentMethod', 'referenceNumber', 'amount', 'logo', 'coverImage']),
      fetchBusinessesLight('status', 'approved', PUBLIC_BUSINESS_FIELDS),
    ])
    firestoreItems = mergeBusinesses(pendingItems, approvedItems)
    if (firestoreItems.length === 0) return
  } else {
    firestoreItems = await fetchBusinessesLight('status', 'approved', PUBLIC_BUSINESS_FIELDS)
    if (firestoreItems.length === 0) return
  }

  // Firestore items have priority, then local custom items, then seed/previous cache
  const merged = mergeBusinesses(mergeBusinesses(firestoreItems, localItems), memoryBusinessesCache)

  // Never replace a fuller snapshot with a drastically smaller one
  // (partial read): union-merge instead so nothing disappears.
  if (businessesFromFirestore && merged.length < memoryBusinessesCache.length * 0.7) {
    memoryBusinessesCache = mergeBusinesses(merged, memoryBusinessesCache)
  } else {
    memoryBusinessesCache = merged
  }
  businessesFromFirestore = true
  businessesCacheHasPending = includePending || businessesCacheHasPending
  businessesFetchedAt = Date.now()
  businessesErrorAt = 0
  await savePersistedSnapshot(memoryBusinessesCache)
}

export async function getAllBusinesses(includePending: boolean = false): Promise<BusinessItem[]> {
  const localItems = getStoredCustomBusinesses()
  const ttl = includePending ? BUSINESSES_TTL_ADMIN_MS : BUSINESSES_TTL_PUBLIC_MS
  const now = Date.now()

  // Cold start: adopt the last full persisted snapshot before anything else,
  // so a quota failure can never drop us back to the seed-only set.
  if (!persistedSnapshotLoaded) {
    persistedSnapshotLoaded = true
    const persisted = await loadPersistedSnapshot()
    if (persisted && persisted.items.length > memoryBusinessesCache.length) {
      memoryBusinessesCache = mergeBusinesses(persisted.items, memoryBusinessesCache)
      businessesFromFirestore = true
      businessesFetchedAt = persisted.at
      // Extend the snapshot's life whenever we serve it, so it can never
      // expire while the site gets traffic (1-day TTL caused 2026-12-27).
      if (now - persisted.at > 60 * 60 * 1000) {
        savePersistedSnapshot(memoryBusinessesCache).catch(() => {})
      }
    }
  }

  // QUOTA FIX (2026-12-30): public browser reads must NOT hit Firestore
  // directly — every new visitor was burning ~150 reads (whole approved
  // list). Browsers now read the CDN-cached snapshot endpoint; Firestore
  // is refreshed at most hourly per Cloudflare colo by the server.
  if (typeof window !== 'undefined' && !includePending) {
    if (businessesFromFirestore && now - businessesFetchedAt < BUSINESSES_TTL_PUBLIC_MS) {
      return withoutRemoved(memoryBusinessesCache).filter(b => b.status === 'approved')
    }
    try {
      const res = await fetch('/api/businesses-snapshot')
      if (res.ok) {
        const data = await res.json()
        if (Array.isArray(data?.items) && data.items.length > 0) {
          memoryBusinessesCache = mergeBusinesses(mergeBusinesses(data.items, localItems), memoryBusinessesCache)
          businessesFromFirestore = true
          businessesFetchedAt = typeof data.at === 'number' ? data.at : Date.now()
          savePersistedSnapshot(memoryBusinessesCache).catch(() => {})
        }
      }
    } catch (_) { /* snapshot/seed fallback below, no Firestore burn */ }
    return withoutRemoved(memoryBusinessesCache).filter(b => b.status === 'approved')
  }

  // A public (approved-only) cache must not satisfy an admin/pending read.
  const freshEnough =
    businessesFromFirestore &&
    now - businessesFetchedAt < ttl &&
    (!includePending || businessesCacheHasPending)
  const errorBackoff = includePending ? BUSINESSES_TTL_ADMIN_MS : BUSINESSES_ERROR_BACKOFF_MS
  const inErrorBackoff = businessesErrorAt > 0 && now - businessesErrorAt < errorBackoff

  if (!freshEnough && !inErrorBackoff) {
    // A public (approved-only) fetch in flight must not satisfy an
    // admin/pending read — wait for it, then fetch pending properly.
    if (businessesFetchInFlight && includePending && !businessesFetchInFlightPending) {
      await businessesFetchInFlight.catch(() => {})
    }
    if (!businessesFetchInFlight) {
      businessesFetchInFlightPending = includePending
      businessesFetchInFlight = refreshBusinessesFromFirestore(localItems, includePending)
        .catch((err) => {
          console.warn('Firestore getAllBusinesses fallback to last full snapshot:', err)
          businessesErrorAt = Date.now()
          if (localItems.length > 0) {
            memoryBusinessesCache = mergeBusinesses(localItems, memoryBusinessesCache)
          }
          // Quota/CPU failure: keep the last full snapshot alive.
          if (businessesFromFirestore) {
            savePersistedSnapshot(memoryBusinessesCache).catch(() => {})
          }
        })
        .finally(() => {
          businessesFetchInFlight = null
          businessesFetchInFlightPending = false
        })
    }
    await businessesFetchInFlight
  }

  if (includePending) {
    return withoutRemoved(memoryBusinessesCache)
  }

  // Public filter: only return approved items
  return withoutRemoved(memoryBusinessesCache).filter(b => b.status === 'approved')
}

export async function getPendingBusinesses(): Promise<BusinessItem[]> {
  const all = await getAllBusinesses(true)
  return all.filter(b => b.status === 'pending' || b.paymentStatus === 'PENDING')
}

async function updateBusinessInFirestore(idOrSlug: string, fieldsToUpdate: Record<string, any>): Promise<void> {
  const norm = (idOrSlug || '').trim()
  if (!norm) return

  // Strip all undefined fields to prevent Firestore serialization errors
  const cleanFields = JSON.parse(JSON.stringify(fieldsToUpdate))

  try {
    const docRef = doc(db, 'businesses', norm)
    await updateDoc(docRef, cleanFields)
    return
  } catch (err) {
    try {
      const q = query(collection(db, 'businesses'), where('slug', '==', norm.toLowerCase()), limit(1))
      const snap = await getDocs(q)
      if (!snap.empty) {
        await updateDoc(snap.docs[0].ref, cleanFields)
        return
      }
      const qId = query(collection(db, 'businesses'), where('id', '==', norm), limit(1))
      const snapId = await getDocs(qId)
      if (!snapId.empty) {
        await updateDoc(snapId.docs[0].ref, cleanFields)
        return
      }
    } catch (innerErr) {
      console.warn('Firestore updateBusinessInFirestore error:', innerErr)
    }
  }
}

export async function approveBusiness(id: string, adminUid: string): Promise<boolean> {
  const norm = id.toLowerCase().trim()
  const idx = memoryBusinessesCache.findIndex(b => b.id === id || b.slug.toLowerCase() === norm)
  if (idx !== -1) {
    memoryBusinessesCache[idx].status = 'approved'
    memoryBusinessesCache[idx].paymentStatus = 'VERIFIED'
    memoryBusinessesCache[idx].approvedAt = new Date().toISOString()
    memoryBusinessesCache[idx].approvedBy = adminUid
  }

  updateStoredCustomBusiness(id, {
    status: 'approved',
    paymentStatus: 'VERIFIED',
    approvedAt: new Date().toISOString(),
    approvedBy: adminUid
  })

  await updateBusinessInFirestore(id, {
    status: 'approved',
    paymentStatus: 'VERIFIED',
    approvedAt: new Date().toISOString(),
    approvedBy: adminUid
  })

  return true
}

export async function rejectBusiness(
  id: string, 
  reason?: string,
  adminUid?: string
): Promise<{ success: boolean; notice?: RejectedBusinessNotice }> {
  const norm = (id || '').trim().toLowerCase()
  const cleanReason = (reason || '').trim() || 'Does not satisfy business verification requirements.'
  
  // 1. Locate the business first before deleting so we retain its info for the user's rejection notice
  let targetBiz = memoryBusinessesCache.find(b => b.id.toLowerCase() === norm || b.slug.toLowerCase() === norm)
  
  if (!targetBiz && typeof window !== 'undefined') {
    const localList = getStoredCustomBusinesses()
    targetBiz = localList.find(b => b.id.toLowerCase() === norm || b.slug.toLowerCase() === norm)
  }

  // If not found in cache or local, check Firestore
  if (!targetBiz) {
    try {
      const snap = await getDocs(query(collection(db, 'businesses'), where('id', '==', id), limit(1)))
      if (!snap.empty) {
        targetBiz = normalizeBusinessDoc(snap.docs[0].id, snap.docs[0].data())
      } else {
        const qSlug = query(collection(db, 'businesses'), where('slug', '==', norm), limit(1))
        const snapSlug = await getDocs(qSlug)
        if (!snapSlug.empty) {
          targetBiz = normalizeBusinessDoc(snapSlug.docs[0].id, snapSlug.docs[0].data())
        }
      }
    } catch (e) {
      console.warn('Error locating business before rejection:', e)
    }
  }

  // 2. Formulate the rejection notice for the user
  const noticeId = `rej-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`
  const notice: RejectedBusinessNotice = {
    id: noticeId,
    businessId: targetBiz?.id || id,
    businessName: targetBiz?.name || 'Business Submission',
    category: targetBiz?.category || 'Services',
    city: targetBiz?.city || 'Pakistan',
    ownerName: targetBiz?.ownerName || '',
    ownerEmail: (targetBiz?.email || '').toLowerCase().trim(),
    userId: (targetBiz?.userId || '').trim(),
    phone: targetBiz?.phone || '',
    rejectionReason: cleanReason,
    rejectedAt: new Date().toISOString(),
    rejectedBy: adminUid || 'admin-master',
    dismissed: false
  }

  // 3. Store rejection notice in Firestore so it's delivered to the user's dashboard in the cloud
  try {
    const cleanNotice = JSON.parse(JSON.stringify(notice))
    await setDoc(doc(db, 'rejected_business_notices', noticeId), cleanNotice)
  } catch (err) {
    console.warn('Failed to save rejection notice to Firestore, trying addDoc:', err)
    try {
      await addDoc(collection(db, 'rejected_business_notices'), JSON.parse(JSON.stringify(notice)))
    } catch (innerErr) {
      console.warn('Could not addDoc rejection notice:', innerErr)
    }
  }

  // 4. Save to localStorage for instant local/offline availability
  saveStoredRejectedNotice(notice)

  // 5. REMOVE BUSINESS DATA FROM DATABASE to free up space for the user
  // Delete from Firestore
  try {
    await deleteDoc(doc(db, 'businesses', id))
  } catch (_) {}

  if (targetBiz?.id && targetBiz.id !== id) {
    try {
      await deleteDoc(doc(db, 'businesses', targetBiz.id))
    } catch (_) {}
  }

  try {
    const qBySlug = query(collection(db, 'businesses'), where('slug', '==', norm), limit(5))
    const snapSlug = await getDocs(qBySlug)
    for (const d of snapSlug.docs) {
      await deleteDoc(d.ref)
    }
  } catch (_) {}

  try {
    const qById = query(collection(db, 'businesses'), where('id', '==', id), limit(5))
    const snapId = await getDocs(qById)
    for (const d of snapId.docs) {
      await deleteDoc(d.ref)
    }
  } catch (_) {}

  // Delete from memory cache
  memoryBusinessesCache = memoryBusinessesCache.filter(
    b => b.id.toLowerCase() !== norm && 
         b.id !== (targetBiz?.id || '') && 
         b.slug.toLowerCase() !== norm && 
         b.slug.toLowerCase() !== (targetBiz?.slug || '').toLowerCase()
  )

  // Remove from localStorage
  removeStoredCustomBusiness(id, targetBiz?.slug)

  return { success: true, notice }
}

export async function deleteBusiness(id: string): Promise<boolean> {
  const norm = id.toLowerCase().trim()
  try {
    await deleteDoc(doc(db, 'businesses', id))
  } catch (_) {}

  try {
    const qSlug = query(collection(db, 'businesses'), where('slug', '==', norm), limit(5))
    const snap = await getDocs(qSlug)
    for (const d of snap.docs) {
      await deleteDoc(d.ref)
    }
  } catch (_) {}

  memoryBusinessesCache = memoryBusinessesCache.filter(b => b.id.toLowerCase() !== norm && b.slug.toLowerCase() !== norm)
  removeStoredCustomBusiness(id)
  return true
}

export async function getRejectedBusinessNotices(emailOrUid: string): Promise<RejectedBusinessNotice[]> {
  const norm = (emailOrUid || '').trim().toLowerCase()
  if (!norm) return []
  const normDigits = norm.replace(/[^0-9]/g, '')

  const localNotices = getStoredRejectedNotices()
  const list: RejectedBusinessNotice[] = [...localNotices]

  try {
    const snap = await getDocs(collection(db, 'rejected_business_notices'))
    snap.forEach(d => {
      const data = d.data() as RejectedBusinessNotice
      if (!data.dismissed) {
        list.push({ ...data, id: d.id || data.id })
      }
    })
  } catch (err) {
    console.warn('Error fetching Firestore rejected_business_notices:', err)
  }

  // Deduplicate by notice id or businessId
  const seen = new Set<string>()
  const uniqueNotices: RejectedBusinessNotice[] = []
  for (const n of list) {
    const key = n.id || `${n.businessId}-${n.rejectedAt}`
    if (!seen.has(key) && !n.dismissed) {
      seen.add(key)
      uniqueNotices.push(n)
    }
  }

  // Filter for matching user
  return uniqueNotices
    .filter(n => {
      const nEmail = (n.ownerEmail || '').toLowerCase().trim()
      const nUid = (n.userId || '').toLowerCase().trim()
      const nPhone = (n.phone || '').replace(/[^0-9]/g, '')
      return (
        nEmail === norm ||
        nUid === norm ||
        (normDigits.length >= 7 && nPhone.includes(normDigits))
      )
    })
    .sort((a, b) => new Date(b.rejectedAt).getTime() - new Date(a.rejectedAt).getTime())
}

export async function dismissRejectedBusinessNotice(noticeId: string): Promise<boolean> {
  if (!noticeId) return false
  dismissStoredRejectedNotice(noticeId)

  try {
    const ref = doc(db, 'rejected_business_notices', noticeId)
    await updateDoc(ref, { dismissed: true })
  } catch (_) {
    try {
      await deleteDoc(doc(db, 'rejected_business_notices', noticeId))
    } catch (err) {
      console.warn('Error dismissing notice in Firestore:', err)
    }
  }

  return true
}

export async function getFeaturedBusinesses(limitCount: number = 9): Promise<BusinessItem[]> {
  const approvedOnly = await getAllBusinesses(false)
  const featured = approvedOnly.filter(b => b.isFeatured || b.verified)
  return featured.slice(0, limitCount)
}

function matchesBusinessSlug(b: BusinessItem, normalized: string): boolean {
  const norm = (normalized || '').toLowerCase().trim().replace(/\/+$/, '')
  const bSlug = (b.slug || '').toLowerCase().trim().replace(/\/+$/, '')
  const bId = (b.id || '').toLowerCase().trim()
  const bNameNorm = normalizeSlug(b.name || '')
  if (bSlug === norm || bId === norm || bNameNorm === norm) return true
  if (b.city) {
    const cityNorm = normalizeSlug(b.city)
    if (`${bNameNorm}-${cityNorm}` === norm) return true
    if (`${bSlug}-${cityNorm}` === norm) return true
  }
  const bSlugBase = bSlug.replace(/-in-[a-z0-9-]+$/, '').replace(/-[a-z0-9]+$/, '')
  const normBase = norm.replace(/-in-[a-z0-9-]+$/, '').replace(/-[a-z0-9]+$/, '')
  if (bSlugBase && normBase && bSlugBase === normBase) return true
  return false
}

export const getBusinessBySlug = cache(async function getBusinessBySlug(slug: string): Promise<BusinessItem | null> {
  const raw = decodeURIComponent(slug || '').trim()
  const normalized = raw.toLowerCase().replace(/\/+$/, '')
  if (!normalized) return null
  if (REMOVED_BUSINESS_SLUGS.has(normalized)) return null

  // 1a. Light REST lookup by slug (single doc, detail fields) — cheap
  // enough for Workers free tier, unlike the SDK full-doc query below.
  try {
    const found = await fetchBusinessesLight('slug', normalized, DETAIL_BUSINESS_FIELDS)
    const item = found.find(b => b.slug.toLowerCase() === normalized)
    if (item && item.status === 'approved') {
      memoryBusinessesCache = [
        item,
        ...memoryBusinessesCache.filter(b => b.slug.toLowerCase() !== normalized && b.id !== item.id)
      ]
      return item
    }
  } catch (err) {
    console.warn('Firestore REST slug lookup fallback:', err)
  }

  // 1. Live Firestore check for real-time approved status
  try {
    const q = query(collection(db, 'businesses'), where('slug', '==', normalized), limit(1))
    const snap = await getDocs(q)
    if (!snap.empty) {
      const docSnap = snap.docs[0]
      const item = normalizeBusinessDoc(docSnap.id, docSnap.data())
      memoryBusinessesCache = [
        item,
        ...memoryBusinessesCache.filter(b => b.slug.toLowerCase() !== normalized && b.id !== item.id)
      ]
      if (item.status === 'approved') {
        return item
      }
    }

    // Direct doc lookup by ID
    try {
      const direct = await getDocs(query(collection(db, 'businesses'), where('id', '==', raw), limit(1)))
      if (!direct.empty) {
        const item = normalizeBusinessDoc(direct.docs[0].id, direct.docs[0].data())
        if (item.status === 'approved') {
          return item
        }
      }
    } catch (_) {}
  } catch (err) {
    console.warn('Firestore getBusinessBySlug fallback:', err)
  }

  // 2. Local storage check
  const localItems = getStoredCustomBusinesses()
  const localFound = localItems.find(b => matchesBusinessSlug(b, normalized))
  if (localFound && (localFound.status || 'approved') === 'approved') {
    return localFound
  }

  // 3. Memory cache check
  const cached = memoryBusinessesCache.find(b => matchesBusinessSlug(b, normalized))
  if (cached && (cached.status || 'approved') === 'approved') {
    return cached
  }

  // 4. Mock businesses check
  const mockFound = MOCK_BUSINESSES.find(b => matchesBusinessSlug(b, normalized))
  if (mockFound && (mockFound.status || 'approved') === 'approved') {
    return mockFound
  }

  // 5. Final fallback: perform broader lookup across all approved businesses
  try {
    const all = await getAllBusinesses(false)
    const match = all.find(b => matchesBusinessSlug(b, normalized))
    if (match) {
      return match
    }
  } catch (_) {}

  return null
})

/**
 * Save new business with status: "pending" by default
 */
export async function saveBusinessToDatabase(businessData: Partial<BusinessItem>): Promise<BusinessItem> {
  const cleanName = sanitizeText(businessData.name || 'New Business', 120)
  const inputLocations = businessData.locations && businessData.locations.length > 0
    ? businessData.locations.map(l => ({
        ...l,
        city: sanitizeText(l.city, 60),
        address: sanitizeText(l.address, 250),
      }))
    : [{ city: sanitizeText(businessData.city || 'Karachi', 60), address: sanitizeText(businessData.address || 'Pakistan', 250), isPrimary: true }]

  const primaryLoc = inputLocations.find(l => l.isPrimary) || inputLocations[0]
  const summaryCity = primaryLoc.city || sanitizeText(businessData.city || 'Karachi', 60)
  const summaryAddress = primaryLoc.address || sanitizeText(businessData.address || 'Pakistan', 250)
  const allCities = Array.from(new Set(inputLocations.map(l => l.city).filter(Boolean)))

  const slug = businessData.slug || generateBusinessSlug(cleanName, allCities)
  const bizId = businessData.id || ('biz-' + Date.now())

  const newBiz: BusinessItem = {
    id: bizId,
    userId: businessData.userId || '',
    slug,
    name: cleanName,
    category: sanitizeText(businessData.category || 'Services', 80),
    categoryId: sanitizeText(businessData.categoryId || 'services', 80),
    city: summaryCity,
    cities: allCities,
    locations: inputLocations,
    province: sanitizeText(businessData.province || 'Pakistan', 80),
    rating: 0,
    reviewCount: 0,
    verified: false,
    isClaimed: false,
    isFeatured: false,
    status: 'pending', // MANDATORY PENDING WORKFLOW
    paymentStatus: businessData.paymentStatus || (businessData.paymentScreenshot ? 'PENDING' : 'UNPAID'),
    paymentScreenshot: sanitizeImageUrl(businessData.paymentScreenshot || ''),
    paymentDetails: businessData.paymentDetails,
    submittedAt: new Date().toISOString(),
    ownerName: sanitizeText(businessData.ownerName || 'Business Representative', 80),
    phone: sanitizePhone(businessData.phone || '+92 300 0000000'),
    whatsapp: sanitizePhone(businessData.whatsapp || '923000000000'),
    email: sanitizeText(businessData.email || 'contact@business.pk', 120),
    website: sanitizeUrl(businessData.website || 'https://listpak.com'),
    address: summaryAddress,
    coverImage: sanitizeImageUrl(businessData.coverImage || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'),
    logo: sanitizeImageUrl(businessData.logo || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80'),
    description: sanitizeText(businessData.description || 'Newly registered business on ListPak.', 5000),
    services: Array.isArray(businessData.services) ? businessData.services.map(s => sanitizeText(s, 60)) : ['Professional Services'],
    operatingHours: businessData.operatingHours || { 'Monday - Saturday': '09:00 AM - 07:00 PM' },
    features: [],
    reviews: [],
    faqs: []
  }

  // Update memory cache
  memoryBusinessesCache = [newBiz, ...memoryBusinessesCache.filter(b => b.slug !== slug && b.id !== bizId)]

  // Persist immediately to localStorage so Ctrl+R refresh always preserves newly added businesses
  saveStoredCustomBusiness(newBiz)

  // Clean all undefined fields before sending to Firestore
  const cleanPayload = JSON.parse(JSON.stringify({
    ...newBiz,
    businessName: newBiz.name,
    createdAt: new Date().toISOString(),
    status: 'pending'
  }))

  // Persist to Firestore with explicit ID using setDoc
  try {
    const docRef = doc(db, 'businesses', bizId)
    await setDoc(docRef, cleanPayload)
  } catch (err) {
    console.warn('Firestore setDoc save fallback, trying addDoc:', err)
    try {
      const addedDoc = await addDoc(collection(db, 'businesses'), cleanPayload)
      newBiz.id = addedDoc.id
      saveStoredCustomBusiness(newBiz)
    } catch (innerErr) {
      console.error('Firestore save failed:', innerErr)
      // Never fake success: if Firestore rejected the write (quota,
      // rules, oversized doc) the listing exists only in this browser's
      // localStorage and admin will never see it. Throw so the user
      // is told to retry instead of waiting on a phantom submission.
      throw new Error('Listing could not be saved to the server (database quota or connection issue). Please try again in a little while — your details are still in the form.')
    }
  }

  return newBiz
}

export async function updateBusinessPaymentProof(
  idOrSlug: string,
  payment: {
    paymentMethod: string
    referenceNumber?: string
    paymentScreenshot: string
    amount?: number
    tier?: string
  }
): Promise<boolean> {
  const norm = idOrSlug.toLowerCase().trim()
  const nowIso = new Date().toISOString()
  const paymentDetails = {
    paymentMethod: payment.paymentMethod,
    referenceNumber: payment.referenceNumber || '',
    paymentScreenshot: payment.paymentScreenshot,
    amount: payment.amount || 50,
    tier: payment.tier || undefined,
    paymentDate: nowIso
  }

  const idx = memoryBusinessesCache.findIndex(b => b.id === idOrSlug || b.slug.toLowerCase() === norm || b.name.toLowerCase() === norm)
  if (idx !== -1) {
    memoryBusinessesCache[idx].paymentScreenshot = payment.paymentScreenshot
    memoryBusinessesCache[idx].paymentDetails = paymentDetails
    memoryBusinessesCache[idx].paymentStatus = 'PENDING'
    memoryBusinessesCache[idx].status = 'pending'
    if (payment.tier) memoryBusinessesCache[idx].tier = payment.tier
    memoryBusinessesCache[idx].submittedAt = nowIso
    ;(memoryBusinessesCache[idx] as any).lastRequestedAt = nowIso
  }

  updateStoredCustomBusiness(idOrSlug, {
    paymentScreenshot: payment.paymentScreenshot,
    paymentDetails,
    paymentStatus: 'PENDING',
    status: 'pending',
    ...(payment.tier ? { tier: payment.tier } : {}),
    submittedAt: nowIso,
    lastRequestedAt: nowIso
  } as any)

  await updateBusinessInFirestore(idOrSlug, {
    paymentScreenshot: payment.paymentScreenshot,
    paymentDetails,
    paymentStatus: 'PENDING',
    status: 'pending',
    ...(payment.tier ? { tier: payment.tier } : {}),
    submittedAt: nowIso,
    lastRequestedAt: nowIso
  })

  return true
}

/**
 * Submit a business under the Free plan: no payment proof.
 * The listing stays in the standard approval queue with
 * tier 'free' and paymentStatus 'FREE'.
 */
export async function submitBusinessFreePlan(idOrSlug: string): Promise<boolean> {
  const norm = idOrSlug.toLowerCase().trim()
  const nowIso = new Date().toISOString()

  const idx = memoryBusinessesCache.findIndex(b => b.id === idOrSlug || b.slug.toLowerCase() === norm || b.name.toLowerCase() === norm)
  if (idx !== -1) {
    memoryBusinessesCache[idx].tier = 'free'
    memoryBusinessesCache[idx].paymentStatus = 'FREE'
    memoryBusinessesCache[idx].status = 'pending'
    memoryBusinessesCache[idx].submittedAt = nowIso
    ;(memoryBusinessesCache[idx] as any).lastRequestedAt = nowIso
  }

  updateStoredCustomBusiness(idOrSlug, {
    tier: 'free',
    paymentStatus: 'FREE',
    status: 'pending',
    submittedAt: nowIso,
    lastRequestedAt: nowIso
  } as any)

  await updateBusinessInFirestore(idOrSlug, {
    tier: 'free',
    paymentStatus: 'FREE',
    status: 'pending',
    submittedAt: nowIso,
    lastRequestedAt: nowIso
  })

  return true
}

export async function getUserBusinesses(emailOrUid: string): Promise<BusinessItem[]> {
  const norm = (emailOrUid || '').trim().toLowerCase()
  if (!norm) return []
  const normCleanDigits = norm.replace(/[^0-9]/g, '')

  try {
    const all = await getAllBusinesses(true)
    
    // Also get registered user business IDs
    let userRegisteredIds: string[] = []
    if (typeof window !== 'undefined') {
      try {
        const rawIds = localStorage.getItem(LOCAL_USER_BIZ_IDS_KEY)
        if (rawIds) userRegisteredIds = JSON.parse(rawIds)
      } catch (_) {}
    }

    return all.filter(b => {
      const bEmail = (b.email || '').toLowerCase().trim()
      const bUid = (b.userId || '').toLowerCase().trim()
      const bOwner = (b.ownerName || '').toLowerCase().trim()
      const bPhone = (b.phone || '').replace(/[^0-9]/g, '')
      const bWhatsApp = (b.whatsapp || '').replace(/[^0-9]/g, '')

      return (
        bEmail === norm ||
        bUid === norm ||
        bOwner === norm ||
        userRegisteredIds.includes(b.id) ||
        (normCleanDigits.length >= 7 && (bPhone.includes(normCleanDigits) || bWhatsApp.includes(normCleanDigits)))
      )
    })
  } catch (err) {
    console.warn('getUserBusinesses error:', err)
    return []
  }
}

/**
 * CONTACT MESSAGES MANAGEMENT
 */
export async function saveContactMessage(msg: {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
}): Promise<ContactMessage> {
  const newMsg: ContactMessage = {
    id: 'msg-' + Date.now(),
    name: msg.name,
    email: msg.email,
    phone: msg.phone,
    subject: msg.subject,
    message: msg.message,
    createdAt: new Date().toISOString(),
    status: 'unread'
  }

  memoryContactMessagesCache = [newMsg, ...memoryContactMessagesCache]

  try {
    await addDoc(collection(db, 'contact_messages'), newMsg)
  } catch (err) {
    console.warn('Firestore saveContactMessage error:', err)
  }

  return newMsg
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  try {
    const snap = await getDocs(collection(db, 'contact_messages'))
    if (!snap.empty) {
      const items: ContactMessage[] = []
      snap.forEach(d => {
        const data = d.data()
        items.push({
          id: d.id,
          name: data.name || 'Anonymous',
          email: data.email || '',
          phone: data.phone,
          subject: data.subject || 'General Inquiry',
          message: data.message || '',
          createdAt: data.createdAt || new Date().toISOString(),
          status: data.status || 'unread'
        })
      })
      memoryContactMessagesCache = items
    }
  } catch (err) {
    console.warn('Firestore getContactMessages error:', err)
  }
  return memoryContactMessagesCache
}

export async function markContactMessageRead(id: string): Promise<boolean> {
  const idx = memoryContactMessagesCache.findIndex(m => m.id === id)
  if (idx !== -1) {
    memoryContactMessagesCache[idx].status = 'read'
  }
  try {
    const ref = doc(db, 'contact_messages', id)
    await updateDoc(ref, { status: 'read' })
  } catch (err) {
    console.warn('Firestore markContactMessageRead error:', err)
  }
  return true
}

export async function deleteContactMessage(id: string): Promise<boolean> {
  memoryContactMessagesCache = memoryContactMessagesCache.filter(m => m.id !== id)
  try {
    const ref = doc(db, 'contact_messages', id)
    await deleteDoc(ref)
  } catch (err) {
    console.warn('Firestore deleteContactMessage error:', err)
  }
  return true
}
