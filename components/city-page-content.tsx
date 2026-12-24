import React from 'react'
import { excerpt } from '@/lib/utils'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { getAllJobs } from '@/lib/job-service'
import { getPublicJobPath } from '@/lib/job-url'
import { getAllBusinesses } from '@/lib/db-service'
import { getAllProfessionals } from '@/lib/professional-service'
import Link from 'next/link'
import Image from 'next/image'
import {
  MapPin,
  ShieldCheck,
  Building2,
  Briefcase,
  Users,
  Phone,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  HelpCircle,
} from 'lucide-react'
import { BreadcrumbSchema } from '@/components/seo/breadcrumb-schema'
import { getCitySeoCopy } from '@/lib/seo-directory-content'
import { getCitySeoOverride } from '@/lib/city-seo-overrides'
import {
  filterBusinessesByCity,
  getCategoriesWithListingsForCity,
  getCityDisplayName,
  normalizeCitySlug,
  toCanonicalUrl,
  VERIFICATION_DISCLAIMER,
} from '@/lib/directory-helpers'

const PAGE_SIZE = 20

interface CityPageContentProps {
  citySlug: string
  pageNumber?: number
}

export default async function CityPageContent({
  citySlug,
  pageNumber = 1,
}: CityPageContentProps) {
  const normCity = citySlug.toLowerCase()
  const cityName = getCityDisplayName(normCity)
  const citySeo = getCitySeoOverride(normCity)
  const seoCopy = getCitySeoCopy(normCity)

  const allApproved = await getAllBusinesses(false)
  const cityBusinesses = filterBusinessesByCity(allApproved, normCity)

  const allJobs = await getAllJobs(false)
  const cityJobs = allJobs.filter(
    (job) =>
      normalizeCitySlug(job.city) === normCity ||
      job.cities?.some((c) => normalizeCitySlug(c) === normCity)
  )

  const allPros = await getAllProfessionals(false)
  const cityPros = allPros.filter((p) => normalizeCitySlug(p.city) === normCity)

  const activeCategories = getCategoriesWithListingsForCity(allApproved, normCity)

  // Pagination calculation
  const totalListings = cityBusinesses.length
  const totalPages = Math.max(1, Math.ceil(totalListings / PAGE_SIZE))
  const currentPage = Math.min(Math.max(1, pageNumber), totalPages)
  const offset = (currentPage - 1) * PAGE_SIZE
  const paginatedBusinesses = cityBusinesses.slice(offset, offset + PAGE_SIZE)

  // Canonicals and rel next/prev
  const baseCanonicalUrl = toCanonicalUrl(`city/${normCity}`)
  const currentCanonicalUrl =
    currentPage === 1
      ? baseCanonicalUrl
      : toCanonicalUrl(`city/${normCity}/page/${currentPage}`)

  const relPrev =
    currentPage > 1
      ? currentPage === 2
        ? baseCanonicalUrl
        : toCanonicalUrl(`city/${normCity}/page/${currentPage - 1}`)
      : null

  const relNext =
    currentPage < totalPages
      ? toCanonicalUrl(`city/${normCity}/page/${currentPage + 1}`)
      : null

  // Schemas
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name:
      currentPage === 1
        ? citySeo?.title || `Businesses in ${cityName}, Pakistan`
        : `Businesses in ${cityName}, Pakistan – Page ${currentPage}`,
    description:
      currentPage === 1
        ? citySeo?.description ||
          `Explore businesses, services, jobs and professionals in ${cityName}, Pakistan.`
        : `Page ${currentPage} of verified local businesses in ${cityName}, Pakistan.`,
    url: currentCanonicalUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: 'ListPak',
      url: 'https://www.listpak.com/',
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: paginatedBusinesses.map((biz, idx) => ({
        '@type': 'ListItem',
        position: offset + idx + 1,
        name: biz.name,
        url: toCanonicalUrl(`business/${biz.slug}`),
      })),
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.listpak.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Cities',
        item: 'https://www.listpak.com/cities/',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: currentPage === 1 ? cityName : `${cityName} (Page ${currentPage})`,
        item: currentCanonicalUrl,
      },
    ],
  }

  const faqSchema =
    citySeo?.faqs && citySeo.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: citySeo.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null

  const schemasToInject = [collectionSchema, breadcrumbSchema]
  if (faqSchema) {
    schemasToInject.push(faqSchema as any)
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
      <Navbar />
      <BreadcrumbSchema pathname={`/city/${normCity}`} />

      {/* Rel prev / next pagination link tags */}
      {relPrev && <link rel="prev" href={relPrev} />}
      {relNext && <link rel="next" href={relNext} />}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemasToInject) }}
      />

      {/* Hero Header */}
      <section className="bg-[#0F172A] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-slate-400 flex items-center flex-wrap gap-1.5"
          >
            <Link href="/" className="hover:text-white underline">
              Home
            </Link>
            <span>/</span>
            <Link href="/cities" className="hover:text-white underline">
              Cities
            </Link>
            <span>/</span>
            <span className="text-slate-200 font-medium">
              {cityName}
              {currentPage > 1 && ` (Page ${currentPage})`}
            </span>
          </nav>

          <Link
            href="/cities"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Pakistani Cities</span>
          </Link>

          <div className="flex items-center gap-3.5 pt-2">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Businesses in {cityName}, Pakistan
                {currentPage > 1 && (
                  <span className="text-xl sm:text-2xl text-slate-400 font-semibold ml-2">
                    (Page {currentPage} of {totalPages})
                  </span>
                )}
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                Explore local companies, services, active job vacancies, and professionals based in {cityName}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full space-y-10">
        {/* Verification Trust Notice */}
        <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-4 flex items-start gap-3 text-xs text-emerald-900">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Directory Trust Notice:</strong> {VERIFICATION_DISCLAIMER}
          </p>
        </div>

        {/* Unique Intro Copy (Phase 2 SEO Specification - rendered above listings) */}
        {citySeo?.intro ? (
          <section className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-xs space-y-4">
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
              {citySeo.intro}
            </p>
            {seoCopy && seoCopy.links && seoCopy.links.length > 0 && (
              <nav
                aria-label={`Related ${cityName} guides`}
                className="flex flex-wrap gap-2 pt-2 border-t border-slate-100"
              >
                {seoCopy.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            )}
          </section>
        ) : seoCopy ? (
          <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <p className="text-sm text-slate-700 leading-relaxed">{seoCopy.intro}</p>
            <p className="text-xs text-slate-600 leading-relaxed">{seoCopy.guidance}</p>
            <nav aria-label="Related ListPak guides" className="flex flex-wrap gap-2">
              {seoCopy.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </section>
        ) : null}

        {/* Requirement 5: "Browse by category in {City}" link block */}
        {activeCategories.length > 0 && (
          <section className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
            <div className="flex justify-between items-center">
              <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span>{`Browse by category in ${cityName}`}</span>
              </h2>
              <span className="text-xs text-slate-500">
                {activeCategories.length}{' '}
                {activeCategories.length === 1 ? 'Active Category' : 'Active Categories'}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {activeCategories.map((cat) => (
                <Link
                  key={cat.categorySlug}
                  href={`/category/${cat.categorySlug}/${normCity}/`}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-all flex items-center justify-between text-xs font-bold text-slate-800"
                >
                  <span>{cat.categoryName}</span>
                  <span className="text-[11px] text-slate-400 bg-white px-2 py-0.5 rounded-md border">
                    {cat.count}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* City Businesses List (Paginated to 20 listings per page) */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              <span>
                Businesses in {cityName} ({totalListings})
                {totalPages > 1 && (
                  <span className="text-xs font-normal text-slate-500 ml-2">
                    Showing {offset + 1}–{Math.min(offset + PAGE_SIZE, totalListings)} of {totalListings}
                  </span>
                )}
              </span>
            </h2>
            <Link
              href={`/search?city=${encodeURIComponent(cityName)}`}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              Advanced Search in {cityName} &rarr;
            </Link>
          </div>

          {cityBusinesses.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 space-y-3">
              <p className="text-slate-600 text-sm">No businesses currently listed in {cityName} yet.</p>
              <p className="text-slate-400 text-xs">
                Are you a business owner in {cityName}? List your company free for local visibility.
              </p>
              <Link
                href="/add-business"
                className="inline-block mt-2 px-4 py-2 bg-orange-500 text-white text-xs font-bold rounded-xl"
              >
                Add Your {cityName} Business Free
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paginatedBusinesses.map((biz) => (
                <div
                  key={biz.id}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Image
                          src={biz.logo}
                          alt={biz.name}
                          width={48}
                          height={48}
                          loading="lazy"
                          sizes="48px"
                          className="w-12 h-12 rounded-xl object-cover border border-slate-100 shrink-0"
                        />
                        <div>
                          <Link
                            href={`/business/${biz.slug}`}
                            className="font-bold text-slate-900 text-base flex items-center gap-1.5 hover:text-blue-600 transition-colors"
                          >
                            <span>{biz.name}</span>
                            {biz.verified && (
                              <span title="Verified Business">
                                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                              </span>
                            )}
                          </Link>
                          <p className="text-xs text-slate-500">{biz.category}</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-lg shrink-0">
                        {biz.reviewCount > 0 && biz.rating > 0 ? `★ ${biz.rating}` : 'Active'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {excerpt(biz.description, 180)}
                    </p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                    {biz.phone ? (
                      <span className="text-slate-500 flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        <span>{biz.phone}</span>
                      </span>
                    ) : (
                      <span></span>
                    )}
                    <Link
                      href={`/business/${biz.slug}`}
                      className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:text-blue-700"
                    >
                      <span>View Listing</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination Controls (Requirement 4) */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200">
              <div className="text-xs text-slate-500">
                Showing{' '}
                <span className="font-bold text-slate-700">
                  {offset + 1}–{Math.min(offset + PAGE_SIZE, totalListings)}
                </span>{' '}
                of <span className="font-bold text-slate-700">{totalListings}</span> listings in{' '}
                {cityName} (Page {currentPage} of {totalPages})
              </div>

              <div className="flex items-center gap-2">
                {currentPage > 1 ? (
                  <Link
                    href={
                      currentPage === 2
                        ? `/city/${normCity}/`
                        : `/city/${normCity}/page/${currentPage - 1}/`
                    }
                    className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors flex items-center gap-1"
                    rel="prev"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </Link>
                ) : (
                  <span className="px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-400 cursor-not-allowed flex items-center gap-1">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </span>
                )}

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
                  const isCurrent = p === currentPage
                  const href = p === 1 ? `/city/${normCity}/` : `/city/${normCity}/page/${p}/`
                  return (
                    <Link
                      key={p}
                      href={href}
                      className={`w-9 h-9 rounded-xl text-xs font-bold flex items-center justify-center transition-colors ${
                        isCurrent
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200'
                      }`}
                      aria-current={isCurrent ? 'page' : undefined}
                    >
                      {p}
                    </Link>
                  )
                })}

                {currentPage < totalPages ? (
                  <Link
                    href={`/city/${normCity}/page/${currentPage + 1}/`}
                    className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors flex items-center gap-1"
                    rel="next"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <span className="px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-400 cursor-not-allowed flex items-center gap-1">
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* City Jobs (Shown on page 1 if available) */}
        {currentPage === 1 && cityJobs.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-emerald-600" />
              <span>Jobs in {cityName} ({cityJobs.length})</span>
            </h2>
            <div className="space-y-3">
              {cityJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row justify-between sm:items-center gap-3"
                >
                  <div>
                    <Link
                      href={getPublicJobPath(job)}
                      className="font-bold text-slate-900 text-base hover:text-blue-600 transition-colors"
                    >
                      {job.title}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {job.company} • {job.salary} • {job.type}
                    </p>
                  </div>
                  <Link
                    href={getPublicJobPath(job)}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 self-start sm:self-auto"
                  >
                    <span>View Vacancy</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* City Professionals (Shown on page 1 if available) */}
        {currentPage === 1 && cityPros.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-600" />
              <span>Professionals in {cityName} ({cityPros.length})</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cityPros.map((pro) => (
                <div
                  key={pro.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src={pro.avatar}
                      alt={pro.name}
                      width={44}
                      height={44}
                      className="w-11 h-11 rounded-full object-cover border border-slate-100"
                    />
                    <div>
                      <Link
                        href={`/professionals/${pro.username || pro.slug}`}
                        className="font-bold text-slate-900 text-sm hover:text-blue-600 transition-colors flex items-center gap-1"
                      >
                        <span>{pro.name}</span>
                        {pro.verified && (
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                        )}
                      </Link>
                      <p className="text-xs text-slate-500">{pro.profession}</p>
                    </div>
                  </div>
                  <Link
                    href={`/professionals/${pro.username || pro.slug}`}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                  >
                    <span>Profile</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Visible FAQ Section (Requirement 3: exact match with JSON-LD) */}
        {citySeo?.faqs && citySeo.faqs.length > 0 && (
          <section className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 space-y-6 shadow-xs">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                Frequently Asked Questions
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                Frequently Asked Questions About Businesses in {cityName}
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">
                Verified answers to common questions about finding and listing businesses in {cityName}, Pakistan.
              </p>
            </div>

            <div className="space-y-4">
              {citySeo.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-[#F8FAFC] rounded-xl p-5 border border-slate-200/80 space-y-2"
                >
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Quick Links Back to Hubs */}
        <div className="flex flex-wrap gap-3 pt-4 justify-center text-xs">
          <Link
            href="/cities"
            className="px-4 py-2 rounded-xl bg-white border border-slate-200 font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
          >
            ← View All Pakistani Cities
          </Link>
          <Link
            href="/categories"
            className="px-4 py-2 rounded-xl bg-white border border-slate-200 font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
          >
            Browse Business Categories
          </Link>
          <Link
            href="/jobs"
            className="px-4 py-2 rounded-xl bg-white border border-slate-200 font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
          >
            Find Jobs in Pakistan
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}
