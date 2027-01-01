import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Phone, MapPin, Globe, Landmark, CreditCard, Wallet, Home, Car, Briefcase, HelpCircle, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: "Allied Bank Helpline Number 111-225-225 (24/7) | ListPak",
  description: "Allied Bank contact number 111-225-225 — Allied Bank Limited (ABL) 24/7 helpline (042/021), head office at 3 Tipu Block, New Garden Town, Lahore, accounts, cards, myABL app, Islamic banking and branch information.",
  keywords: "Allied Bank helpline number, myABL helpline number, ABL helpline number 24/7, Allied Bank 24 hour helpline number, Allied Bank contact number, Allied Bank customer care, Allied Bank head office, Allied Bank branches, Allied Bank Lahore",
  alternates: { canonical: 'https://www.listpak.com/banks/allied-bank/' },
  openGraph: {
    title: "Allied Bank Helpline Number 111-225-225 (24/7) | ListPak",
    description: "Allied Bank contact number 111-225-225 — Allied Bank Limited (ABL) 24/7 helpline (042/021), head office at 3 Tipu Block, New Garden Town, Lahore, accounts, cards, myABL app, Islamic banking and branch information.",
    url: 'https://www.listpak.com/banks/allied-bank/',
    siteName: 'ListPak',
    locale: 'en_PK',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: "Allied Bank Helpline Number 111-225-225 (24/7) | ListPak", description: "Allied Bank contact number 111-225-225 — Allied Bank Limited (ABL) 24/7 helpline (042/021), head office at 3 Tipu Block, New Garden Town, Lahore, accounts, cards, myABL app, Islamic banking and branch information." },
}

const FAQS = [
  { q: 'What is the My Allied Bank (myABL) helpline number?', a: 'The myABL helpline number is the same Allied Bank 24 hour helpline number: (042) 111-225-225 or (021) 111-225-225. This ABL helpline number works 24/7 for myABL app, account, card and complaint queries, as listed on the official Allied Bank website (abl.com). International callers can dial +92-21-35301094.' },
  { q: 'What is the Allied Bank contact number?', a: 'The Allied Bank contact number is (042) 111-225-225 or (021) 111-225-225 — the Allied Bank Limited (ABL) 24/7 Allied Phone Banking helpline (UAN), as listed on the official Allied Bank website (abl.com). International callers can dial +92-21-35301094. If Allied Phone Banking calls you back, the official incoming number displays as 1222.' },
  { q: 'Where is the Allied Bank head office?', a: 'Allied Bank Limited head office is at 3 Tipu Block, Main Boulevard, New Garden Town, Lahore 54600, Pakistan. For general information email info@abl.com.' },
  { q: 'How can I contact Allied Bank for complaints or card issues?', a: 'Call the Allied Bank 24/7 helpline on (042) 111-225-225 or (021) 111-225-225, email complaints@abl.com, or lodge a complaint through the official website abl.com or any ABL branch. If your card is lost or stolen, call the helpline immediately to block it. Never share your OTP, PIN or password with anyone.' },
  { q: 'What services does Allied Bank offer?', a: 'Allied Bank offers retail and corporate banking, current and savings accounts, debit and credit cards, the myABL mobile app and internet banking, home remittance services, consumer financing, SME banking, and Shariah-compliant Islamic banking products.' },
  { q: 'How do I find an Allied Bank branch near me?', a: 'Use the branch and ATM locator on the official Allied Bank website (abl.com) or call the helpline on (042) 111-225-225 to ask for your nearest Allied Bank branch or ATM. Allied Bank operates a large branch network across Pakistan.' },
]

const SERVICES = [
  { icon: Wallet, title: 'Accounts', text: 'Current and savings deposit accounts for individuals and businesses, including digital account options.' },
  { icon: CreditCard, title: 'Debit & Credit Cards', text: 'Debit cards and credit cards for everyday spending, online payments and ATM access.' },
  { icon: Landmark, title: 'myABL Digital Banking', text: 'myABL mobile app and internet banking for transfers, bill payments and account management.' },
  { icon: Home, title: 'Home Remittance', text: 'Home remittance services for overseas Pakistanis sending money to family in Pakistan.' },
  { icon: Car, title: 'Islamic Banking', text: 'Shariah-compliant Islamic banking deposit and financing products.' },
  { icon: Briefcase, title: 'Corporate & SME Banking', text: 'Corporate, investment and SME banking services for businesses across Pakistan.' },
]

export default function AlliedBankPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BankOrCreditUnion',
        name: 'Allied Bank Limited',
        url: 'https://www.abl.com',
        telephone: '+92-42-111-225-225',
        email: 'info@abl.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '3 Tipu Block, Main Boulevard, New Garden Town',
          addressLocality: 'Lahore',
          postalCode: '54600',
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
          { '@type': 'ListItem', position: 3, name: 'Allied Bank', item: 'https://www.listpak.com/banks/allied-bank/' },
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
          <span className="font-medium text-gray-900">Allied Bank</span>
        </nav>

        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">Allied Bank — Contact Number, Helpline &amp; Branches</h1>
        <p className="mt-4 text-gray-700">
          Allied Bank Limited (ABL), established in 1942 and headquartered in Lahore, is one of
          Pakistan&apos;s leading commercial banks, offering retail, corporate and digital banking
          services across the country. For any query or complaint, the official{' '}
          <strong>Allied Bank contact number is (042) 111-225-225</strong> (also (021) 111-225-225)
          — the 24/7 Allied Phone Banking helpline, as listed on abl.com. International callers can
          dial +92-21-35301094.
        </p>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <a href="tel:+9242111225225" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Phone className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Allied Bank Helpline / Contact Number (24/7)</div>
            <div className="text-xl font-bold text-gray-900">111-225-225</div>
            <div className="text-sm text-gray-600">(042) / (021) 111-225-225</div>
          </a>
          <div className="rounded-xl border border-gray-200 p-5">
            <MapPin className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Head Office</div>
            <div className="font-medium text-gray-900">3 Tipu Block, Main Boulevard, New Garden Town, Lahore 54600</div>
          </div>
          <a href="https://www.abl.com" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Globe className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Official Website</div>
            <div className="text-xl font-bold text-gray-900">abl.com</div>
            <div className="text-sm text-gray-600">info@abl.com</div>
          </a>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">Allied Bank 24 Hour Helpline Number &amp; myABL Customer Care</h2>
          <p className="mt-3 text-gray-700">
            Whether you search for the myABL helpline number, the ABL helpline number 24/7 or the
            Allied Bank customer care number, it is the same line: <strong>(042) 111-225-225</strong>{' '}
            or <strong>(021) 111-225-225</strong>, available 24 hours a day. From outside Pakistan,
            dial +92-21-35301094, and for written queries email info@abl.com (complaints:
            complaints@abl.com). Comparing the top banks in Pakistan for 2026? See the verified
            helplines of other major banks on our{' '}
            <Link href="/banks/" className="font-medium text-emerald-700 underline">Banks in Pakistan</Link>{' '}
            page before you decide.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">About Allied Bank Limited (ABL)</h2>
          <p className="mt-3 text-gray-700">
            Established in 1942, Allied Bank Limited is headquartered at 3 Tipu Block, Main
            Boulevard, New Garden Town, Lahore, and serves customers through a large branch and
            ATM network across Pakistan. The bank offers retail, corporate, SME and digital
            banking, along with Shariah-compliant Islamic banking products and home remittance
            services for the Pakistani diaspora.
          </p>
          <p className="mt-3 text-gray-700">
            Customers can bank through ABL branches, ATMs, internet banking and the myABL mobile
            app, or call the 24/7 helpline on (042) 111-225-225. If Allied Phone Banking calls you
            back, the official incoming number displays as 1222. Never share your OTP, PIN or
            password with anyone.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">Allied Bank Services &amp; Products</h2>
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
          <h2 className="text-2xl font-bold text-gray-900">Allied Bank Branches</h2>
          <p className="mt-3 text-gray-700">
            Allied Bank serves customers through branches and ATMs across Pakistan, including
            Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad and Multan. To find your nearest
            branch or ATM, use the branch and ATM locator on abl.com or call the helpline
            (042) 111-225-225. Explore more <Link href="/category/finance/" className="font-medium text-emerald-700 underline">Finance &amp; Banking businesses</Link> and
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
          Contact details verified from the official Allied Bank website (abl.com) on 27 December 2026.
          ListPak is a business directory and is not affiliated with Allied Bank Limited. Always confirm numbers
          on the bank&apos;s official website before sharing personal information.
        </p>
      </main>
      <Footer />
    </div>
  )
}
