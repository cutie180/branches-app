import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Phone, MapPin, Globe, Landmark, CreditCard, Wallet, Home, Car, Briefcase, HelpCircle, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: "HBL Contact Number 111-111-425 | Helpline & Branches | ListPak",
  description: "HBL (Habib Bank Limited) contact number 111-111-425 — 24 hours Phone Banking helpline, head office at Habib Bank Plaza, I.I. Chundrigar Road, Karachi, accounts, cards, HBL Mobile, Konnect and branch information.",
  keywords: "HBL contact number, HBL helpline, Habib Bank Limited phone number, HBL customer care, HBL head office, HBL branches, HBL Karachi",
  alternates: { canonical: 'https://www.listpak.com/banks/hbl/' },
  openGraph: {
    title: "HBL Contact Number 111-111-425 | Helpline & Branches | ListPak",
    description: "HBL (Habib Bank Limited) contact number 111-111-425 — 24 hours Phone Banking helpline, head office at Habib Bank Plaza, I.I. Chundrigar Road, Karachi, accounts, cards, HBL Mobile, Konnect and branch information.",
    url: 'https://www.listpak.com/banks/hbl/',
    siteName: 'ListPak',
    locale: 'en_PK',
    type: 'website',
    images: [{ url: '/logo.png', width: 503, height: 271, alt: 'ListPak' }],
  },
  twitter: { card: 'summary_large_image', title: "HBL Contact Number 111-111-425 | Helpline & Branches | ListPak", description: "HBL (Habib Bank Limited) contact number 111-111-425 — 24 hours Phone Banking helpline, head office at Habib Bank Plaza, I.I. Chundrigar Road, Karachi, accounts, cards, HBL Mobile, Konnect and branch information." , images: ['/logo.png'] },
}

const FAQS = [
  { q: 'What is the HBL contact number?', a: 'The HBL (Habib Bank Limited) contact number is 111-111-425 — HBL 24 hours Phone Banking, as listed on the official HBL website (hbl.com). From outside Pakistan, dial +92 21 111 111 425.' },
  { q: 'Where is the HBL head office?', a: 'HBL principal office is at Habib Bank Plaza, I.I. Chundrigar Road, Karachi-75650, Pakistan. For inquiries email customer.care@hbl.com and for complaints customer.complaints@hbl.com.' },
  { q: 'How can I contact HBL for complaints or card issues?', a: 'Call HBL 24 hours Phone Banking on 111-111-425 for queries, complaints and card-related help, or email customer.complaints@hbl.com. HBL states it never calls customers to ask for sensitive information such as PIN, password, CNIC, OTP or CVV — never share these with anyone.' },
  { q: 'What services does HBL offer?', a: 'HBL offers personal and business banking, current and savings accounts (including Roshan Digital Account for overseas Pakistanis), Islamic banking, debit and credit cards, HBL Mobile and internet banking, Konnect branchless banking, and branch and ATM banking across Pakistan.' },
  { q: 'How do I find an HBL branch near me?', a: 'Use the branch and ATM locator on the official HBL website (hbl.com) or call the helpline on 111-111-425 to ask for your nearest HBL branch or ATM.' },
]

const SERVICES = [
  { icon: Wallet, title: 'Accounts', text: 'Current and savings accounts for individuals, including HBL Roshan Digital Account for overseas Pakistanis.' },
  { icon: CreditCard, title: 'Debit & Credit Cards', text: 'Debit cards and credit cards for everyday spending, online payments and ATM access.' },
  { icon: Landmark, title: 'HBL Mobile & Digital Banking', text: 'HBL Mobile app and internet banking for transfers, bill payments and account management.' },
  { icon: Home, title: 'Konnect by HBL', text: 'Branchless banking through Konnect by HBL for customers who prefer banking without visiting a branch.' },
  { icon: Car, title: 'Islamic Banking', text: 'Shariah-compliant Islamic banking accounts and products through HBL Islamic Banking.' },
  { icon: Briefcase, title: 'Business Banking', text: 'Business, SME and corporate banking services for companies operating in Pakistan and abroad.' },
]

export default function HBLPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BankOrCreditUnion',
        name: 'Habib Bank Limited (HBL)',
        url: 'https://www.hbl.com',
        telephone: '+92-21-111-111-425',
        email: 'customer.care@hbl.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Habib Bank Plaza, I.I. Chundrigar Road',
          addressLocality: 'Karachi',
          addressRegion: 'Sindh',
          postalCode: '75650',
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
          { '@type': 'ListItem', position: 3, name: 'HBL', item: 'https://www.listpak.com/banks/hbl/' },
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
          <span className="font-medium text-gray-900">HBL</span>
        </nav>

        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">HBL — Contact Number, Helpline &amp; Branches</h1>
        <p className="mt-4 text-gray-700">
          HBL (Habib Bank Limited) is one of Pakistan&apos;s largest commercial banks, offering personal,
          business and Islamic banking services across the country. For any query or complaint, the
          official <strong>HBL contact number is 111-111-425</strong> — HBL 24 hours Phone Banking,
          as listed on hbl.com. From outside Pakistan, dial +92 21 111 111 425.
        </p>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <a href="tel:+9221111111425" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Phone className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">HBL Helpline / Contact Number (24 hours)</div>
            <div className="text-xl font-bold text-gray-900">111-111-425</div>
            <div className="text-sm text-gray-600">From abroad: +92 21 111 111 425</div>
          </a>
          <div className="rounded-xl border border-gray-200 p-5">
            <MapPin className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Head Office</div>
            <div className="font-medium text-gray-900">Habib Bank Plaza, I.I. Chundrigar Road, Karachi-75650</div>
          </div>
          <a href="https://www.hbl.com" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Globe className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Official Website</div>
            <div className="text-xl font-bold text-gray-900">hbl.com</div>
            <div className="text-sm text-gray-600">customer.care@hbl.com</div>
          </a>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">About HBL (Habib Bank Limited)</h2>
          <p className="mt-3 text-gray-700">
            HBL provides conventional and Islamic banking products for individuals, businesses and
            corporate clients, with its principal office at Habib Bank Plaza, I.I. Chundrigar Road,
            Karachi. Customers can email customer.care@hbl.com for inquiries and
            customer.complaints@hbl.com for complaints.
          </p>
          <p className="mt-3 text-gray-700">
            Customers can bank through HBL branches, ATMs, internet banking, the HBL Mobile app and
            Konnect branchless banking, or call 24 hours Phone Banking on 111-111-425. HBL states it
            never calls customers to ask for sensitive information such as PIN, password, CNIC, OTP
            or CVV — never share these details with anyone.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">HBL Services &amp; Products</h2>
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
          <h2 className="text-2xl font-bold text-gray-900">HBL Branches</h2>
          <p className="mt-3 text-gray-700">
            HBL serves customers through branches and ATMs across Pakistan, including Karachi,
            Lahore, Islamabad, Rawalpindi, Faisalabad and Multan. To find your nearest branch or ATM,
            use the branch and ATM locator on hbl.com or call the helpline 111-111-425.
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
          Contact details verified from the official HBL website (hbl.com) on 24 December 2026.
          ListPak is a business directory and is not affiliated with Habib Bank Limited. Always confirm numbers
          on the bank&apos;s official website before sharing personal information.
        </p>
      </main>
      <Footer />
    </div>
  )
}
