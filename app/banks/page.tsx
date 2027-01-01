import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Landmark, Phone, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: "Top Banks in Pakistan 2026 — Contact Numbers & Helplines | ListPak",
  description: "Top banks in Pakistan 2026 with verified contact numbers, helplines, head office addresses and branch information for banks in Pakistan — Bank of Punjab (BOP), Meezan Bank, Bank Alfalah, HBL, MCB Bank, UBL, Allied Bank and more, verified from official bank websites.",
  alternates: { canonical: 'https://www.listpak.com/banks/' },
  openGraph: { title: "Banks in Pakistan — Contact Numbers & Helplines | ListPak", description: "Contact numbers, helplines, head office addresses and branch information for banks in Pakistan — Bank of Punjab (BOP), Meezan Bank, Bank Alfalah, HBL, MCB Bank, UBL, Allied Bank and more, verified from official bank websites.", url: 'https://www.listpak.com/banks/', siteName: 'ListPak', locale: 'en_PK', type: 'website', images: ['/logo.png'] },
  twitter: { card: 'summary_large_image', title: "Banks in Pakistan — Contact Numbers & Helplines | ListPak", description: "Contact numbers, helplines, head office addresses and branch information for banks in Pakistan, verified from official bank websites.", images: ['/logo.png'] },
}

const FAQS = [
  { q: 'Which are the top banks in Pakistan in 2026?', a: 'Rankings of the top banks in Pakistan in 2026 vary by deposits, assets, branch network and digital services, so no single list fits everyone. This page covers major banks operating in Pakistan — Bank of Punjab (BOP), Meezan Bank, Bank Alfalah, HBL, MCB Bank, UBL and Allied Bank (ABL) — with each bank\'s verified helpline and head office city so you can compare them directly.' },
  { q: 'How do I choose among the top 10 banks in Pakistan?', a: 'Compare the things that affect you daily: the 24/7 helpline and customer care quality, branch and ATM access near you, mobile app and internet banking, account charges, and whether you need conventional or Islamic banking. Open any bank above to see its contact number and details before opening an account.' },
  { q: 'Are these bank helpline numbers verified?', a: 'Yes. The contact numbers and head office cities on this page are checked against each bank\'s official website. Always confirm a number on the bank\'s own website before sharing personal information, and never share your PIN or OTP with anyone.' },
]

const BANKS = [
  { slug: 'bank-of-punjab', name: 'Bank of Punjab (BOP)', helpline: '111-267-200', city: 'Lahore' },
  { slug: 'meezan-bank', name: 'Meezan Bank', helpline: '111-331-331', city: 'Karachi' },
  { slug: 'bank-alfalah', name: 'Bank Alfalah', helpline: '111-225-111', city: 'Karachi' },
  { slug: 'hbl', name: 'HBL (Habib Bank Limited)', helpline: '111-111-425', city: 'Karachi' },
  { slug: 'mcb-bank', name: 'MCB Bank', helpline: '111-000-622', city: 'Lahore' },
  { slug: 'ubl', name: 'UBL (United Bank Limited)', helpline: '111-825-888', city: 'Karachi' },
  { slug: 'allied-bank', name: 'Allied Bank (ABL)', helpline: '111-225-225', city: 'Lahore' },
]

export default function BanksIndexPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <nav className="mb-6 flex items-center gap-1 text-sm text-gray-500">
          <Link href="/" className="hover:underline">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-gray-900">Banks in Pakistan</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">Banks in Pakistan — Contact Numbers &amp; Helplines</h1>
        <p className="mt-4 text-gray-700">
          Verified contact numbers, helplines, head office addresses and branch information for banks
          operating in Pakistan. New bank pages are added regularly — details are checked against each
          bank&apos;s official website.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {BANKS.map((b) => (
            <Link key={b.slug} href={`/banks/${b.slug}/`} className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
              <Landmark className="mb-2 h-6 w-6 text-emerald-600" />
              <div className="text-lg font-bold text-gray-900">{b.name}</div>
              <div className="mt-1 flex items-center gap-2 text-gray-700"><Phone className="h-4 w-4" /> Contact: {b.helpline}</div>
              <div className="text-sm text-gray-500">Head office: {b.city}</div>
            </Link>
          ))}
        </div>
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">Top 10 Banks in Pakistan 2026 — How to Compare</h2>
          <p className="mt-3 text-gray-700">
            Searches for the top 10 banks in Pakistan 2026, the top 5 banks in Pakistan or simply the
            top banks in Pakistan usually come down to the same needs: a helpline that answers, branches
            and ATMs near you, a reliable mobile app, and fair account charges. Pakistan&apos;s top banks
            in 2026 include large conventional banks such as HBL, MCB Bank, UBL and Allied Bank, Islamic
            banking leaders such as Meezan Bank, and Bank Alfalah and Bank of Punjab (BOP) — each listed
            above with its verified contact number and head office city. Rankings change with deposits,
            assets and service quality, so use the helplines above to ask each bank about accounts,
            cards and charges before you choose.
          </p>
        </section>
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-4">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-xl border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900">{f.q}</h3>
                <p className="mt-1 text-gray-700">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
        <p className="mt-8 text-gray-700">
          Looking for other financial services? Browse <Link href="/category/finance/" className="font-medium text-emerald-700 underline">Finance &amp; Banking businesses</Link> on ListPak.
        </p>
      </main>
      <Footer />
    </div>
  )
}
