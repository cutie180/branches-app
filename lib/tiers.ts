// ============================================================
// ListPak — listing plans
// ------------------------------------------------------------
// Every business listing on ListPak can be submitted
// completely free:
//
//   Free     PKR 0   — standard free approval queue. No
//                      payment, no fast indexing.
//
// Owners who want their listing live and indexed quickly
// can skip the free queue with a one-time paid fast-track
// plan. Prices are PKR and are shown ONLY on the payment
// screen — nowhere else on the site, per the owner's
// pricing-display rule.
//
//   Basic    PKR 99  — fast-track: live + Google indexing
//                      submitted within 7 days
//   Premium  PKR 199 — live + indexing submitted within
//                      72 hours, priority support
//   Featured PKR 299 — fastest: live + indexing submitted
//                      within 24–48 hours, top of the
//                      approval queue, priority support
//
// The chosen plan is stored on the business document itself
// (`tier`, plus `amount`/`tier` inside `paymentDetails` for
// paid plans) so the admin queue can prioritise by plan.
// ============================================================

export type ListingTier = 'free' | 'basic' | 'premium' | 'featured'

export type TierDef = {
  label: string
  price: number
  tagline: string
  features: string[]
  /** How fast the listing goes live + indexing is submitted. */
  indexingTime: string
}

export const TIERS: Record<ListingTier, TierDef> = {
  free: {
    label: 'Free',
    price: 0,
    tagline: 'Free listing — standard queue',
    features: [
      'Completely free — no payment at all',
      'Standard approval queue',
      'Shows in search, city and category pages once approved',
    ],
    indexingTime: 'Free queue — standard approval',
  },
  basic: {
    label: 'Basic',
    price: 99,
    tagline: 'Skip the queue — fast-track listing',
    features: [
      'Skip the free queue — priority approval',
      'Listing live + Google indexing submitted within 7 days',
      'Shows in search, city and category pages',
    ],
    indexingTime: 'Within 7 days',
  },
  premium: {
    label: 'Premium',
    price: 199,
    tagline: 'Faster approval + priority support',
    features: [
      'Everything in Basic, but faster',
      'Listing live + Google indexing submitted within 72 hours',
      'Priority support',
    ],
    indexingTime: 'Within 72 hours',
  },
  featured: {
    label: 'Featured',
    price: 299,
    tagline: 'Fastest approval — top of the queue',
    features: [
      'Everything in Premium, but fastest',
      'Listing live + Google indexing submitted within 24–48 hours',
      'Top of the approval queue',
      'Priority support',
    ],
    indexingTime: 'Within 24–48 hours',
  },
}

export const TIER_ORDER: ListingTier[] = ['free', 'basic', 'premium', 'featured']

/** Paid fast-track tiers, in upgrade order. */
export const PAID_TIER_ORDER: ListingTier[] = ['basic', 'premium', 'featured']

export function isPaidTier(tier?: string | null): boolean {
  return tier === 'basic' || tier === 'premium' || tier === 'featured'
}

function tierDef(tier?: string | null): TierDef {
  if (tier === 'free' || tier === 'basic' || tier === 'premium' || tier === 'featured') {
    return TIERS[tier]
  }
  // Listings saved before plans existed have no tier; they were
  // paid submissions under the old flat listing fee.
  return TIERS.basic
}

export function tierLabel(tier?: string | null): string {
  return tierDef(tier).label
}

export function tierPrice(tier?: string | null): number {
  return tierDef(tier).price
}

export function indexingTimeFor(tier?: string | null): string {
  return tierDef(tier).indexingTime
}

export function formatPKR(amount: number): string {
  return amount === 0 ? 'Free' : `PKR ${amount.toLocaleString('en-PK')}`
}
