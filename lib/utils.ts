import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getBusinessLogoUrl(
  logoUrl?: string,
  businessName?: string,
  slug?: string
): string {
  if (logoUrl && logoUrl.trim() !== '') return logoUrl
  
  const nameLower = businessName?.toLowerCase() || ''
  const slugLower = slug?.toLowerCase() || ''
  
  if (nameLower.includes('yango') || slugLower.includes('yango')) {
    return '/yango-logo.jpg'
  }
  
  if (
    nameLower.includes('ubl') ||
    nameLower.includes('united bank limited') ||
    slugLower.includes('ubl') ||
    slugLower.includes('united-bank-limited')
  ) {
    return '/ubl-logo.png'
  }
  
  return ''
}


/**
 * Short plain-text excerpt for listing cards.
 * Card descriptions must be truncated server-side: CSS line-clamp alone still
 * ships the full text in the HTML, which duplicates one business's full copy
 * across every listing/related card it appears on (near-duplicate pages).
 */
export function excerpt(text: string | null | undefined, max = 180): string {
  if (!text) return ''
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trim()}…`
}

/**
 * Clamp a meta title/description to a maximum length at a word boundary.
 * Keeps SERP snippets inside standard display limits (titles ~50-60 chars,
 * descriptions ~120-160) instead of being cut mid-word by Google.
 */
export function clampMeta(text: string | null | undefined, max: number): string {
  if (!text) return ''
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  let result = (lastSpace > max * 0.55 ? cut.slice(0, lastSpace) : cut).trim()
  // End cleanly: strip trailing punctuation and dangling conjunctions /
  // prepositions left by truncation (e.g. "...operating hours and",
  // "...phone number, location,").
  result = result.replace(/[\s,;:–—-]+$/, '')
  while (/\s+(and|or|with|in|of|to|the|for|a|an|by|at|on|&)$/i.test(result)) {
    result = result
      .replace(/\s+(and|or|with|in|of|to|the|for|a|an|by|at|on|&)$/i, '')
      .replace(/[\s,;:–—-]+$/, '')
  }
  return result
}

/**
 * True only for a direct image URL usable as og:image. Rejects stored
 * values that are not images (e.g. Google Images redirect URLs such as
 * google.com/imgres?...) and non-http(s) values. Extensionless URLs are
 * accepted only from known image hosts / the biz-logo API route.
 */
export function isDirectImageUrl(url: string | null | undefined): boolean {
  if (!url) return false
  const value = url.trim()
  if (!value || value.includes('google.com/imgres') || value.includes('/imgres?')) return false
  if (value.startsWith('/')) {
    if (value.startsWith('//')) return false
    return value.startsWith('/api/biz-logo') || /\.(jpe?g|png|webp|gif|avif|svg)(\?|#|$)/i.test(value)
  }
  try {
    const parsed = new URL(value)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false
    if (/(^|\.)google\.[a-z.]+$/i.test(parsed.hostname)) return false
    if (/\.(jpe?g|png|webp|gif|avif|svg)$/i.test(parsed.pathname)) return true
    return (
      parsed.pathname.startsWith('/api/biz-logo') ||
      [
        'images.unsplash.com',
        'firebasestorage.googleapis.com',
        'storage.googleapis.com',
        'lh3.googleusercontent.com',
        'www.listpak.com',
        'listpak.com',
      ].includes(parsed.hostname)
    )
  } catch {
    return false
  }
}

/** Return the first candidate title that fits the max length, else a clamped fallback. */
export function fitTitle(candidates: string[], max = 62): string {
  for (const c of candidates) {
    const t = (c || '').replace(/\s+/g, ' ').trim()
    if (t && t.length <= max) return t
  }
  return clampMeta(candidates[candidates.length - 1] || '', max)
}
