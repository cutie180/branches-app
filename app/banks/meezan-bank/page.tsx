import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Phone, MapPin, Globe, Landmark, CreditCard, Wallet, Home, Car, Briefcase, HelpCircle, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: "Meezan Bank Helpline Number 111-331-331 (24/7) | ListPak",
  description: "Meezan Bank helpline & contact number 111-331-331 / 111-331-332 — 24 hours customer care and complaint number for all cities in Pakistan, head office at Meezan House SITE Karachi.",
  keywords: "Meezan Bank helpline number, Meezan Bank contact number, Meezan Bank customer care, Meezan Bank customer service, Meezan Bank complaint number, Meezan Bank phone number Pakistan, Meezan Bank head office",
  alternates: { canonical: 'https://www.listpak.com/banks/meezan-bank/' },
  openGraph: {
    title: "Meezan Bank Helpline Number 111-331-331 (24/7) | ListPak",
    description: "Meezan Bank helpline & contact number 111-331-331 / 111-331-332 — 24 hours customer care and complaint number for all cities in Pakistan, head office at Meezan House SITE Karachi.",
    url: 'https://www.listpak.com/banks/meezan-bank/',
    siteName: 'ListPak',
    locale: 'en_PK',
    type: 'website',
    images: ['/logo.png'],
  },
  twitter: { card: 'summary_large_image', title: "Meezan Bank Helpline Number 111-331-331 (24/7) | ListPak", description: "Meezan Bank helpline & contact number 111-331-331 / 111-331-332 — 24 hours customer care and complaint number for all cities in Pakistan, head office at Meezan House SITE Karachi." , images: ['/logo.png'] },
}

const FAQS = [
  { q: 'What is the Meezan Bank helpline number?', a: 'The Meezan Bank helpline numbers are 111-331-331 and 111-331-332. The customer care call centre is available 24 hours a day, 7 days a week, as listed on the official Meezan Bank website (meezanbank.com).' },
  { q: 'How do I call the Meezan Bank helpline?', a: 'Dial 111-331-331 or 111-331-332 from any phone in Pakistan. From outside Pakistan, dial +92 21 111-331-331 or +92 21 111-331-332. Keep your account or card details ready, but never share your PIN or one-time password (OTP) with anyone.' },
  { q: 'Is there a separate Meezan Bank helpline number for Lahore, Karachi or other cities?', a: 'No separate city helpline is listed by the bank — the same nationwide customer care numbers 111-331-331 and 111-331-332 serve customers in Karachi, Lahore, Islamabad and every other city in Pakistan.' },
  { q: 'What is the Meezan Bank contact number?', a: 'The Meezan Bank 24/7 call centre numbers are 111-331-331 and 111-331-332 (from outside Pakistan: +92 21 111-331-331 / +92 21 111-331-332), as listed on the official Meezan Bank website (meezanbank.com).' },
  { q: 'Where is the Meezan Bank head office?', a: 'The Meezan Bank head office is at Meezan House, C-25 Estate Avenue, SITE, Karachi, Sindh 75730, Pakistan.' },
  { q: 'How can I lodge a complaint with Meezan Bank?', a: 'Contact the 24/7 call centre on 111-331-331 or 111-331-332 for any type of complaints and queries, or visit any Meezan Bank branch. Complaint channels are also listed on meezanbank.com.' },
  { q: 'What services does Meezan Bank offer?', a: 'Meezan Bank offers Shariah-compliant Islamic banking products and services, including accounts, debit cards, Car Ijarah and Bike Ijarah financing, Easy Home Islamic house finance, mobile and internet banking, and branch and ATM banking across Pakistan.' },
  { q: 'How do I find a Meezan Bank branch near me?', a: 'Use the branch information on the official Meezan Bank website (meezanbank.com) or call the 24/7 call centre on 111-331-331 to ask for your nearest branch or ATM.' },
]

const SERVICES = [
  { icon: Wallet, title: 'Islamic Accounts', text: 'Shariah-compliant accounts for individuals and businesses, including accounts for freelancers.' },
  { icon: CreditCard, title: 'Debit Cards', text: 'Debit cards with nationwide ATM access, including PayPak and Visa debit card options.' },
  { icon: Home, title: 'Easy Home Finance', text: 'Riba-free Islamic house finance through Diminishing Musharakah joint ownership.' },
  { icon: Car, title: 'Car & Bike Ijarah', text: 'Interest-free car and motorcycle financing based on the Islamic financing mode of Ijarah (leasing).' },
  { icon: Briefcase, title: 'Business Banking', text: 'Shariah-compliant banking products and services for businesses and MSMEs.' },
  { icon: Landmark, title: 'Digital Banking', text: 'Mobile banking app and internet banking, plus 24/7 call centre and ATM services.' },
]

export default function MeezanBankPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BankOrCreditUnion',
        name: 'Meezan Bank Limited',
        url: 'https://www.meezanbank.com',
        telephone: '+92-21-111-331-331',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Meezan House, C-25 Estate Avenue, SITE',
          addressLocality: 'Karachi',
          addressRegion: 'Sindh',
          postalCode: '75730',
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
          { '@type': 'ListItem', position: 3, name: 'Meezan Bank', item: 'https://www.listpak.com/banks/meezan-bank/' },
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
          <span className="font-medium text-gray-900">Meezan Bank</span>
        </nav>

        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">Meezan Bank Helpline &amp; Contact Number — 24/7 Customer Care</h1>
        <p className="mt-4 text-gray-700">
          Meezan Bank Limited is Pakistan&apos;s first and largest Islamic bank, offering a range of
          Shariah-compliant products and services through an extensive network across the country. For
          any query or complaint, the official <strong>Meezan Bank contact numbers are 111-331-331 and
          111-331-332</strong> — the bank&apos;s 24/7 call centre, as listed on meezanbank.com.
        </p>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <a href="tel:+9221111331331" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Phone className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Meezan Bank Helpline / Contact Number (24/7)</div>
            <div className="text-xl font-bold text-gray-900">111-331-331</div>
            <div className="text-sm text-gray-600">or 111-331-332</div>
          </a>
          <div className="rounded-xl border border-gray-200 p-5">
            <MapPin className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Head Office</div>
            <div className="font-medium text-gray-900">Meezan House, C-25 Estate Avenue, SITE, Karachi, Sindh 75730</div>
          </div>
          <a href="https://www.meezanbank.com" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Globe className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Official Website</div>
            <div className="text-xl font-bold text-gray-900">meezanbank.com</div>
          </a>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">About Meezan Bank</h2>
          <p className="mt-3 text-gray-700">
            Meezan Bank operates strictly under the principles of Islamic Shariah and is recognised for
            its product development capability, Islamic banking research and advisory services. Its head
            office is Meezan House, C-25 Estate Avenue, SITE, Karachi. From outside Pakistan, the call
            centre can be reached on +92 21 111-331-331 and +92 21 111-331-332.
          </p>
          <p className="mt-3 text-gray-700">
            Customers can bank through Meezan branches, ATMs, internet banking and the Meezan mobile
            banking app, or call the 24/7 call centre on 111-331-331 / 111-331-332 for everyday banking
            needs, product information, card activation or to report a lost or stolen card.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">Meezan Bank Customer Care &amp; Complaint Number</h2>
          <p className="mt-3 text-gray-700">
            The Meezan Bank customer service and complaint number is the same 24/7 helpline:{' '}
            <strong>111-331-331</strong> or <strong>111-331-332</strong>. Customers in Karachi, Lahore,
            Islamabad, Rawalpindi, Faisalabad, Multan and other cities all use these nationwide numbers —
            there is no separate city helpline to search for. From outside Pakistan, dial
            +92 21 111-331-331 or +92 21 111-331-332.
          </p>
          <p className="mt-3 text-gray-700">
            Call the helpline for account and card queries, to activate a debit card, report a lost or
            stolen card, ask about a branch or ATM near you, or lodge a complaint. For your safety, the
            bank will never ask for your PIN or one-time password (OTP) — do not share them with any caller.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">Meezan Bank Services &amp; Products</h2>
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
          <h2 className="text-2xl font-bold text-gray-900">Meezan Bank Branches</h2>
          <p className="mt-3 text-gray-700">
            Meezan Bank provides Shariah-compliant banking through an extensive branch and ATM network
            across Pakistan, including Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad and Multan.
            To find your nearest branch or ATM, use the branch information on meezanbank.com or call the
            helpline 111-331-331. Explore more <Link href="/category/finance/" className="font-medium text-emerald-700 underline">Finance &amp; Banking businesses</Link> and
            businesses in <Link href="/city/karachi/" className="font-medium text-emerald-700 underline">Karachi</Link> on ListPak.
            Looking for another bank&apos;s helpline? See <Link href="/banks/hbl/" className="font-medium text-emerald-700 underline">HBL</Link>,{' '}
            <Link href="/banks/ubl/" className="font-medium text-emerald-700 underline">UBL</Link>,{' '}
            <Link href="/banks/mcb-bank/" className="font-medium text-emerald-700 underline">MCB Bank</Link>,{' '}
            <Link href="/banks/bank-alfalah/" className="font-medium text-emerald-700 underline">Bank Alfalah</Link>,{' '}
            <Link href="/banks/allied-bank/" className="font-medium text-emerald-700 underline">Allied Bank</Link> and{' '}
            <Link href="/banks/bank-of-punjab/" className="font-medium text-emerald-700 underline">Bank of Punjab</Link> contact pages.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-900"><HelpCircle className="h-6 w-6 text-emerald-600" /> Meezan Bank Helpline — Frequently Asked Questions</h2>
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
          Contact details verified from the official Meezan Bank website (meezanbank.com) on 22 December 2026.
          ListPak is a business directory and is not affiliated with Meezan Bank Limited. Always confirm numbers
          on the bank&apos;s official website before sharing personal information.
        </p>
      </main>
      <Footer />
    </div>
  )
}
