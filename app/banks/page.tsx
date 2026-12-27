import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Landmark, Phone, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: "Banks in Pakistan — Contact Numbers & Helplines | ListPak",
  description: "Contact numbers, helplines, head office addresses and branch information for banks in Pakistan — Bank of Punjab (BOP), Meezan Bank, Bank Alfalah, HBL, MCB Bank, UBL, Allied Bank and more, verified from official bank websites.",
  alternates: { canonical: 'https://www.listpak.com/banks/' },
  openGraph: { title: "Banks in Pakistan — Contact Numbers & Helplines | ListPak", description: "Contact numbers, helplines, head office addresses and branch information for banks in Pakistan — Bank of Punjab (BOP), Meezan Bank, Bank Alfalah, HBL, MCB Bank, UBL, Allied Bank and more, verified from official bank websites.", url: 'https://www.listpak.com/banks/', siteName: 'ListPak', locale: 'en_PK', type: 'website', images: ['/logo.png'] },
  twitter: { card: 'summary_large_image', title: "Banks in Pakistan — Contact Numbers & Helplines | ListPak", description: "Contact numbers, helplines, head office addresses and branch information for banks in Pakistan, verified from official bank websites.", images: ['/logo.png'] },
}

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
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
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
        <p className="mt-8 text-gray-700">
          Looking for other financial services? Browse <Link href="/category/finance/" className="font-medium text-emerald-700 underline">Finance &amp; Banking businesses</Link> on ListPak.
        </p>
      </main>
      <Footer />
    </div>
  )
}
