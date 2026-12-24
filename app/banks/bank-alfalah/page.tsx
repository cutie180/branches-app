import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Phone, MapPin, Globe, Landmark, CreditCard, Wallet, Home, Car, Briefcase, HelpCircle, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: "Bank Alfalah Contact Number 111-225-111 | Helpline & Branches | ListPak",
  description: "Bank Alfalah contact number 021/042 111-225-111 — 24/7 helpline, Alfa helpline 111-225-224, head office at B.A. Building, I.I. Chundrigar Road, Karachi, accounts, cards, Alfa app and branch information.",
  keywords: "Bank Alfalah contact number, Bank Alfalah helpline, Bank Alfalah phone number, Bank Alfalah customer care, Bank Alfalah head office, Bank Alfalah branches, Bank Alfalah Karachi",
  alternates: { canonical: 'https://www.listpak.com/banks/bank-alfalah/' },
  openGraph: {
    title: "Bank Alfalah Contact Number 111-225-111 | Helpline & Branches | ListPak",
    description: "Bank Alfalah contact number 021/042 111-225-111 — 24/7 helpline, Alfa helpline 111-225-224, head office at B.A. Building, I.I. Chundrigar Road, Karachi, accounts, cards, Alfa app and branch information.",
    url: 'https://www.listpak.com/banks/bank-alfalah/',
    siteName: 'ListPak',
    locale: 'en_PK',
    type: 'website',
    images: ['/logo.png'],
  },
  twitter: { card: 'summary_large_image', title: "Bank Alfalah Contact Number 111-225-111 | Helpline & Branches | ListPak", description: "Bank Alfalah contact number 021/042 111-225-111 — 24/7 helpline, Alfa helpline 111-225-224, head office at B.A. Building, I.I. Chundrigar Road, Karachi, accounts, cards, Alfa app and branch information." , images: ['/logo.png'] },
}

const FAQS = [
  { q: 'What is the Bank Alfalah contact number?', a: 'The Bank Alfalah main/retail helpline is 021/042 111-225-111 (from outside Pakistan: +92 21 111 225 111), available 24/7, as listed on the official Bank Alfalah website (bankalfalah.com). The Alfa helpline is 021/042 111-225-224 and the Premier banking helpline is 021 111-225-226.' },
  { q: 'Where is the Bank Alfalah head office?', a: 'The Bank Alfalah head office is at B.A. Building, I.I. Chundrigar Road, Karachi-74000, Pakistan. You can also email the bank at contactus@bankalfalah.com.' },
  { q: 'How can I contact Bank Alfalah for complaints or card issues?', a: 'Call the 24/7 helpline on 021/042 111-225-111 for queries, complaints, balance inquiries, bill payments and to deactivate a debit or credit card. Live chat is also available on the Alfa app and the bankalfalah.com website.' },
  { q: 'What services does Bank Alfalah offer?', a: 'Bank Alfalah offers personal and business banking, current and savings accounts (including digital and Roshan Digital accounts), Islamic banking, debit and credit cards, auto and home financing, the Alfa mobile banking app, internet banking, and branch and ATM banking across Pakistan.' },
  { q: 'How do I find a Bank Alfalah branch near me?', a: 'Use the branch and ATM locator on the official Bank Alfalah website (bankalfalah.com) or call the 24/7 helpline on 021/042 111-225-111 to ask for your nearest branch or ATM.' },
]

const SERVICES = [
  { icon: Wallet, title: 'Accounts', text: 'Current, savings and digital accounts for individuals, including Roshan Digital Account for overseas Pakistanis.' },
  { icon: CreditCard, title: 'Debit & Credit Cards', text: 'Debit cards and credit cards, including Visa and American Express credit card options.' },
  { icon: Landmark, title: 'Alfa App & Digital Banking', text: 'Alfa mobile banking app and internet banking for transfers, bill payments, Raast payments and card management.' },
  { icon: Home, title: 'Home Financing', text: 'Home financing options, including Shariah-compliant Islamic home finance through Bank Alfalah Islamic.' },
  { icon: Car, title: 'Auto Financing', text: 'Auto financing for new and used cars, with applications also available through digital channels.' },
  { icon: Briefcase, title: 'Business & Islamic Banking', text: 'Business, SME and corporate banking, plus a full range of Shariah-compliant Islamic banking products.' },
]

export default function BankAlfalahPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BankOrCreditUnion',
        name: 'Bank Alfalah Limited',
        url: 'https://www.bankalfalah.com',
        telephone: '+92-21-111-225-111',
        email: 'contactus@bankalfalah.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'B.A. Building, I.I. Chundrigar Road',
          addressLocality: 'Karachi',
          addressRegion: 'Sindh',
          postalCode: '74000',
          addressCountry: 'PK',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.listpak.com/' },
          { '@type': 'ListItem', position: 2, name: 'Banks in Pakistan', item: 'https://www.listpak.com/banks/' },
          { '@type': 'ListItem', position: 3, name: 'Bank Alfalah', item: 'https://www.listpak.com/banks/bank-alfalah/' },
        ],
      },
    ],
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <nav className="mb-6 flex items-center gap-1 text-sm text-gray-500">
          <Link href="/" className="hover:underline">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/banks/" className="hover:underline">Banks in Pakistan</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-gray-900">Bank Alfalah</span>
        </nav>

        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">Bank Alfalah — Contact Number, Helpline &amp; Branches</h1>
        <p className="mt-4 text-gray-700">
          Bank Alfalah Limited is one of Pakistan&apos;s leading commercial banks, offering personal,
          business and Islamic banking services across the country. For any query or complaint, the
          official <strong>Bank Alfalah contact number is 021/042 111-225-111</strong> — the bank&apos;s
          24/7 main helpline, as listed on bankalfalah.com. Alfa app users can also call the Alfa
          helpline on 021/042 111-225-224.
        </p>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <a href="tel:+9221111225111" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Phone className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Bank Alfalah Helpline / Contact Number (24/7)</div>
            <div className="text-xl font-bold text-gray-900">021/042 111-225-111</div>
            <div className="text-sm text-gray-600">Alfa helpline: 021/042 111-225-224</div>
          </a>
          <div className="rounded-xl border border-gray-200 p-5">
            <MapPin className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Head Office</div>
            <div className="font-medium text-gray-900">B.A. Building, I.I. Chundrigar Road, Karachi-74000</div>
          </div>
          <a href="https://www.bankalfalah.com" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Globe className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Official Website</div>
            <div className="text-xl font-bold text-gray-900">bankalfalah.com</div>
            <div className="text-sm text-gray-600">contactus@bankalfalah.com</div>
          </a>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">About Bank Alfalah</h2>
          <p className="mt-3 text-gray-700">
            Bank Alfalah provides conventional and Islamic banking products for individuals, businesses
            and corporate clients, with its head office at B.A. Building, I.I. Chundrigar Road, Karachi.
            From outside Pakistan, the contact centre can be reached on +92 21 111 225 111, and customers
            can also email contactus@bankalfalah.com.
          </p>
          <p className="mt-3 text-gray-700">
            Customers can bank through Bank Alfalah branches, ATMs, internet banking and the Alfa mobile
            banking app, or call the 24/7 helpline on 021/042 111-225-111 for balance inquiries, bill
            payments, product information, or to deactivate a debit or credit card. Premier banking
            customers have a dedicated helpline on 021 111-225-226.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">Bank Alfalah Services &amp; Products</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <div key={s.title} className="rounded-xl border border-gray-200 p-5">
                <s.icon className="mb-2 h-6 w-6 text-emerald-600" />
                <h3 className="font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">Bank Alfalah Branches</h2>
          <p className="mt-3 text-gray-700">
            Bank Alfalah serves customers through branches and ATMs across Pakistan, including Karachi,
            Lahore, Islamabad, Rawalpindi, Faisalabad and Multan. To find your nearest branch or ATM,
            use the branch and ATM locator on bankalfalah.com or call the helpline 021/042 111-225-111.
            Explore more <Link href="/category/finance/" className="font-medium text-emerald-700 underline">Finance &amp; Banking businesses</Link> and
            businesses in <Link href="/city/karachi/" className="font-medium text-emerald-700 underline">Karachi</Link> on ListPak.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-900"><HelpCircle className="h-6 w-6 text-emerald-600" /> Frequently Asked Questions</h2>
          <div className="mt-4 space-y-4">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-xl border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900">{f.q}</h3>
                <p className="mt-1 text-gray-700">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-10 text-sm text-gray-500">
          Contact details verified from the official Bank Alfalah website (bankalfalah.com) on 23 December 2026.
          ListPak is a business directory and is not affiliated with Bank Alfalah Limited. Always confirm numbers
          on the bank&apos;s official website before sharing personal information.
        </p>
      </main>
      <Footer />
    </div>
  )
}
