import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Phone, MapPin, Globe, Landmark, CreditCard, Wallet, Home, Car, Briefcase, HelpCircle, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: "UBL Contact Number 111-825-888 | Helpline & Branches | ListPak",
  description: "UBL contact number 111-825-888 — United Bank Limited 24/7 helpline (021), head office at I.I. Chundrigar Road, Karachi, accounts, cards, UBL Digital app, UBL Omni, UBL Ameen and branch information.",
  keywords: "UBL contact number, UBL helpline, United Bank Limited phone number, UBL customer care, UBL head office, UBL branches, UBL Karachi",
  alternates: { canonical: 'https://www.listpak.com/banks/ubl/' },
  openGraph: {
    title: "UBL Contact Number 111-825-888 | Helpline & Branches | ListPak",
    description: "UBL contact number 111-825-888 — United Bank Limited 24/7 helpline (021), head office at I.I. Chundrigar Road, Karachi, accounts, cards, UBL Digital app, UBL Omni, UBL Ameen and branch information.",
    url: 'https://www.listpak.com/banks/ubl/',
    siteName: 'ListPak',
    locale: 'en_PK',
    type: 'website',
    images: [{ url: '/logo.png', width: 503, height: 271, alt: 'ListPak' }],
  },
  twitter: { card: 'summary_large_image', title: "UBL Contact Number 111-825-888 | Helpline & Branches | ListPak", description: "UBL contact number 111-825-888 — United Bank Limited 24/7 helpline (021), head office at I.I. Chundrigar Road, Karachi, accounts, cards, UBL Digital app, UBL Omni, UBL Ameen and branch information." , images: ['/logo.png'] },
}

const FAQS = [
  { q: 'What is the UBL contact number?', a: 'The UBL contact number is (021) 111-825-888 — the United Bank Limited 24/7 call centre (UAN), as listed on the official UBL website (ubldigital.com). For Azad Kashmir dial 021-32446949, international callers can dial +92-21-32446949, Signature Priority Banking customers can call 0800-99825, and the UBL Omni helpline is (021) 111-825-777.' },
  { q: 'Where is the UBL head office?', a: 'United Bank Limited head office is at I.I. Chundrigar Road, Karachi-74000, Pakistan. The registered office is on the 13th Floor, UBL Building, Jinnah Avenue, Blue Area, Islamabad. For feedback or complaints email customer.services@ubl.com.pk.' },
  { q: 'How can I contact UBL for complaints or card issues?', a: 'Call the UBL 24/7 helpline on (021) 111-825-888, email customer.services@ubl.com.pk, or lodge a complaint through the UBL Digital mobile app (top-left menu, Complaints). Written complaints can be sent to Manager Complaint Management Unit, United Bank Limited, 3rd Floor, Plot No. 4-C, Phase-5, Stadium Lane No. 1, Khayaban-e-Shamsheer, D.H.A., Karachi. Never share your OTP, PIN or password with anyone.' },
  { q: 'What services does UBL offer?', a: 'UBL offers retail and corporate banking, deposit accounts including Roshan Digital Account for overseas Pakistanis, debit and credit cards, the UBL Digital app and internet banking, UBL Omni branchless banking, home remittance services, consumer financing, and Shariah-compliant Islamic banking through UBL Ameen.' },
  { q: 'How do I find a UBL branch near me?', a: 'Use the branch and ATM locator on the official UBL website (ubldigital.com) or call the helpline on (021) 111-825-888 to ask for your nearest UBL branch or ATM. UBL operates one of the largest branch networks in Pakistan.' },
]

const SERVICES = [
  { icon: Wallet, title: 'Accounts', text: 'Current and savings deposit accounts, including UBL Roshan Digital Account for overseas Pakistanis.' },
  { icon: CreditCard, title: 'Debit & Credit Cards', text: 'Debit cards and credit cards for everyday spending, online payments and ATM access.' },
  { icon: Landmark, title: 'UBL Digital Banking', text: 'UBL Digital mobile app and internet banking for transfers, bill payments and account management.' },
  { icon: Home, title: 'UBL Omni', text: 'UBL Omni branchless banking for money transfer and bill payment through agents across Pakistan.' },
  { icon: Car, title: 'UBL Ameen Islamic Banking', text: 'Shariah-compliant Islamic banking products and services through UBL Ameen branches and Islamic banking windows.' },
  { icon: Briefcase, title: 'Corporate & SME Banking', text: 'Corporate, investment and SME banking, plus home remittance services for the Pakistani diaspora.' },
]

export default function UBLPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BankOrCreditUnion',
        name: 'United Bank Limited',
        url: 'https://www.ubldigital.com',
        telephone: '+92-21-111-825-888',
        email: 'customer.services@ubl.com.pk',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'UBL Head Office, I.I. Chundrigar Road',
          addressLocality: 'Karachi',
          postalCode: '74000',
          addressRegion: 'Sindh',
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
          { '@type': 'ListItem', position: 3, name: 'UBL', item: 'https://www.listpak.com/banks/ubl/' },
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
          <span className="font-medium text-gray-900">UBL</span>
        </nav>

        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">UBL — Contact Number, Helpline &amp; Branches</h1>
        <p className="mt-4 text-gray-700">
          United Bank Limited (UBL), founded in 1959, is one of Pakistan&apos;s leading banks, offering
          retail, corporate and digital banking services across the country. For any query or
          complaint, the official <strong>UBL contact number is (021) 111-825-888</strong> — the UBL
          24/7 call centre (UAN), as listed on ubldigital.com. International callers can dial
          +92-21-32446949 and the UBL Omni helpline is (021) 111-825-777.
        </p>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <a href="tel:+9221111825888" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Phone className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">UBL Helpline / Contact Number (24/7)</div>
            <div className="text-xl font-bold text-gray-900">111-825-888</div>
            <div className="text-sm text-gray-600">(021) 111-825-888</div>
          </a>
          <div className="rounded-xl border border-gray-200 p-5">
            <MapPin className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Head Office</div>
            <div className="font-medium text-gray-900">UBL Head Office, I.I. Chundrigar Road, Karachi-74000</div>
          </div>
          <a href="https://www.ubldigital.com" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Globe className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Official Website</div>
            <div className="text-xl font-bold text-gray-900">ubldigital.com</div>
            <div className="text-sm text-gray-600">customer.services@ubl.com.pk</div>
          </a>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">About United Bank Limited (UBL)</h2>
          <p className="mt-3 text-gray-700">
            Founded in 1959, United Bank Limited operates one of the largest branch networks in
            Pakistan, supported by ATMs, UBL Omni branchless banking and award-winning digital
            banking services. Its head office is at I.I. Chundrigar Road, Karachi-74000, and its
            registered office is on the 13th Floor, UBL Building, Jinnah Avenue, Blue Area,
            Islamabad. UBL is a key partner in the State Bank of Pakistan&apos;s Roshan Digital
            initiative and a preferred bank for home remittances from the Pakistani diaspora.
          </p>
          <p className="mt-3 text-gray-700">
            Customers can bank through UBL branches, ATMs, internet banking and the UBL Digital app,
            or call the 24/7 helpline on (021) 111-825-888. Shariah-compliant banking is offered
            through UBL Ameen, with dedicated Islamic branches and Islamic banking windows in
            conventional branches. Never share your OTP, PIN or password with anyone.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">UBL Services &amp; Products</h2>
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
          <h2 className="text-2xl font-bold text-gray-900">UBL Branches</h2>
          <p className="mt-3 text-gray-700">
            UBL serves customers through branches and ATMs across Pakistan, including Karachi,
            Lahore, Islamabad, Rawalpindi, Faisalabad and Multan. To find your nearest branch or
            ATM, use the branch and ATM locator on ubldigital.com or call the helpline
            (021) 111-825-888. Explore more <Link href="/category/finance/" className="font-medium text-emerald-700 underline">Finance &amp; Banking businesses</Link> and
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
          Contact details verified from the official UBL website (ubldigital.com) on 26 December 2026.
          ListPak is a business directory and is not affiliated with United Bank Limited. Always confirm numbers
          on the bank&apos;s official website before sharing personal information.
        </p>
      </main>
      <Footer />
    </div>
  )
}
