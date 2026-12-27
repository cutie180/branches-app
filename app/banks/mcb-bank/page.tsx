import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Phone, MapPin, Globe, Landmark, CreditCard, Wallet, Home, Car, Briefcase, HelpCircle, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: "MCB Bank Contact Number 111-000-622 | Helpline & Branches | ListPak",
  description: "MCB Bank contact number 111-000-622 — 24/7 helpline (021/042), head office at MCB House, 15 Main Gulberg, Jail Road, Lahore, accounts, cards, MCB Live, Roshan Digital Account and branch information.",
  keywords: "MCB Bank contact number, MCB helpline, MCB Bank Limited phone number, MCB customer care, MCB head office, MCB branches, MCB Lahore",
  alternates: { canonical: 'https://www.listpak.com/banks/mcb-bank/' },
  openGraph: {
    title: "MCB Bank Contact Number 111-000-622 | Helpline & Branches | ListPak",
    description: "MCB Bank contact number 111-000-622 — 24/7 helpline (021/042), head office at MCB House, 15 Main Gulberg, Jail Road, Lahore, accounts, cards, MCB Live, Roshan Digital Account and branch information.",
    url: 'https://www.listpak.com/banks/mcb-bank/',
    siteName: 'ListPak',
    locale: 'en_PK',
    type: 'website',
    images: [{ url: '/logo.png', width: 503, height: 271, alt: 'ListPak' }],
  },
  twitter: { card: 'summary_large_image', title: "MCB Bank Contact Number 111-000-622 | Helpline & Branches | ListPak", description: "MCB Bank contact number 111-000-622 — 24/7 helpline (021/042), head office at MCB House, 15 Main Gulberg, Jail Road, Lahore, accounts, cards, MCB Live, Roshan Digital Account and branch information." , images: ['/logo.png'] },
}

const FAQS = [
  { q: 'What is the MCB Bank contact number?', a: 'The MCB Bank contact number is 111-000-622 — the MCB 24/7 helpline, as listed on the official MCB website (mcb.com.pk). You can dial it with the Karachi code 021-111-000-622 or the Lahore code 042-111-000-622. From outside Pakistan, dial +92 21 111 000 622.' },
  { q: 'Where is the MCB Bank head office?', a: 'MCB Bank Limited registered and principal office is at MCB House, 15 Main Gulberg, Jail Road, Lahore, Pakistan. For general inquiries email info@mcb.com.pk.' },
  { q: 'How can I contact MCB Bank for complaints or card issues?', a: 'Call the MCB 24/7 helpline on 111-000-622 for queries, complaints and card-related help, or email info@mcb.com.pk. Written complaints can also be sent to the Complaint Management Unit, Service Quality Division, 7th Floor, MCB Tower, I.I. Chundrigar Road, Karachi-74000, or MCB Centre, 4th Floor, Airport Access Road, Lahore. Never share your OTP, PIN or password with anyone.' },
  { q: 'What services does MCB Bank offer?', a: 'MCB Bank offers deposit accounts (current and savings, including Roshan Digital Account for overseas Pakistanis), consumer loans, debit and credit cards, MCB Live digital banking, MCB Lite, corporate and investment banking, and Shariah-compliant banking through its subsidiary MCB Islamic Bank.' },
  { q: 'How do I find an MCB Bank branch near me?', a: 'Use the branch and ATM locator on the official MCB website (mcb.com.pk) or call the helpline on 111-000-622 to ask for your nearest MCB branch or ATM.' },
]

const SERVICES = [
  { icon: Wallet, title: 'Accounts', text: 'Current and savings deposit accounts for individuals, including MCB Roshan Digital Account for overseas Pakistanis.' },
  { icon: CreditCard, title: 'Debit & Credit Cards', text: 'Debit cards and credit cards for everyday spending, online payments and ATM access.' },
  { icon: Landmark, title: 'MCB Live Digital Banking', text: 'MCB Live app and internet banking for transfers, bill payments and account management.' },
  { icon: Home, title: 'Consumer Loans', text: 'Consumer financing including car and home loans for eligible customers.' },
  { icon: Car, title: 'MCB Islamic Bank', text: 'Shariah-compliant Islamic banking through MCB Islamic Bank, the wholly owned subsidiary of MCB Bank.' },
  { icon: Briefcase, title: 'Corporate Banking', text: 'Corporate, transaction and investment banking services for businesses operating in Pakistan and abroad.' },
]

export default function MCBBankPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BankOrCreditUnion',
        name: 'MCB Bank Limited',
        url: 'https://www.mcb.com.pk',
        telephone: '+92-42-111-000-622',
        email: 'info@mcb.com.pk',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'MCB House, 15 Main Gulberg, Jail Road',
          addressLocality: 'Lahore',
          addressRegion: 'Punjab',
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
          { '@type': 'ListItem', position: 3, name: 'MCB Bank', item: 'https://www.listpak.com/banks/mcb-bank/' },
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
          <span className="font-medium text-gray-900">MCB Bank</span>
        </nav>

        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">MCB Bank — Contact Number, Helpline &amp; Branches</h1>
        <p className="mt-4 text-gray-700">
          MCB Bank Limited is one of the oldest banks of Pakistan, incorporated in 1947, offering
          personal, business and corporate banking services across the country. For any query or
          complaint, the official <strong>MCB Bank contact number is 111-000-622</strong> — the MCB
          24/7 helpline, as listed on mcb.com.pk. Dial 021-111-000-622 or 042-111-000-622, and from
          outside Pakistan +92 21 111 000 622.
        </p>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <a href="tel:+9242111000622" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Phone className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">MCB Helpline / Contact Number (24/7)</div>
            <div className="text-xl font-bold text-gray-900">111-000-622</div>
            <div className="text-sm text-gray-600">021 / 042-111-000-622</div>
          </a>
          <div className="rounded-xl border border-gray-200 p-5">
            <MapPin className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Head Office</div>
            <div className="font-medium text-gray-900">MCB House, 15 Main Gulberg, Jail Road, Lahore</div>
          </div>
          <a href="https://www.mcb.com.pk" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Globe className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Official Website</div>
            <div className="text-xl font-bold text-gray-900">mcb.com.pk</div>
            <div className="text-sm text-gray-600">info@mcb.com.pk</div>
          </a>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">About MCB Bank Limited</h2>
          <p className="mt-3 text-gray-700">
            MCB Bank was incorporated in the private sector in 1947, nationalized in 1974 and
            privatized in 1991. Its registered and principal office is at MCB House, 15 Main
            Gulberg, Jail Road, Lahore. The bank operates an extensive domestic branch and ATM
            network supported by digital banking channels, and offers Shariah-compliant banking
            through its wholly owned subsidiary, MCB Islamic Bank.
          </p>
          <p className="mt-3 text-gray-700">
            Customers can bank through MCB branches, ATMs, internet banking and the MCB Live app, or
            call the 24/7 helpline on 111-000-622. For written complaints, MCB lists its Complaint
            Management Unit at 7th Floor, MCB Tower, I.I. Chundrigar Road, Karachi-74000 and at MCB
            Centre, 4th Floor, Airport Access Road, Lahore. Never share your OTP, PIN or password
            with anyone.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">MCB Bank Services &amp; Products</h2>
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
          <h2 className="text-2xl font-bold text-gray-900">MCB Bank Branches</h2>
          <p className="mt-3 text-gray-700">
            MCB Bank serves customers through branches and ATMs across Pakistan, including Lahore,
            Karachi, Islamabad, Rawalpindi, Faisalabad and Multan. To find your nearest branch or
            ATM, use the branch and ATM locator on mcb.com.pk or call the helpline 111-000-622.
            Explore more <Link href="/category/finance/" className="font-medium text-emerald-700 underline">Finance &amp; Banking businesses</Link> and
            businesses in <Link href="/city/lahore/" className="font-medium text-emerald-700 underline">Lahore</Link> on ListPak.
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
          Contact details verified from the official MCB Bank website (mcb.com.pk) on 25 December 2026.
          ListPak is a business directory and is not affiliated with MCB Bank Limited. Always confirm numbers
          on the bank&apos;s official website before sharing personal information.
        </p>
      </main>
      <Footer />
    </div>
  )
}
