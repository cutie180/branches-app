import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Phone, MapPin, Globe, Landmark, CreditCard, Wallet, Home, Car, Briefcase, HelpCircle, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: "Bank of Punjab (BOP) Contact Number 111-267-200 | Helpline & Branches | ListPak",
  description: "Bank of Punjab (BOP) contact number 111-267-200 — 24/7 helpline, head office address in Gulberg III Lahore, accounts, cards, loans and branch information.",
  keywords: "Bank of Punjab contact number, BOP helpline, Bank of Punjab phone number, BOP customer care, Bank of Punjab head office, BOP branches, Bank of Punjab Lahore",
  alternates: { canonical: 'https://www.listpak.com/banks/bank-of-punjab/' },
  openGraph: {
    title: "Bank of Punjab (BOP) Contact Number 111-267-200 | Helpline & Branches | ListPak",
    description: "Bank of Punjab (BOP) contact number 111-267-200 — 24/7 helpline, head office address in Gulberg III Lahore, accounts, cards, loans and branch information.",
    url: 'https://www.listpak.com/banks/bank-of-punjab/',
    siteName: 'ListPak',
    locale: 'en_PK',
    type: 'website',
    images: ['/logo.png'],
  },
  twitter: { card: 'summary_large_image', title: "Bank of Punjab (BOP) Contact Number 111-267-200 | Helpline & Branches | ListPak", description: "Bank of Punjab (BOP) contact number 111-267-200 — 24/7 helpline, head office address in Gulberg III Lahore, accounts, cards, loans and branch information." , images: ['/logo.png'] },
}

const FAQS = [
  { q: 'What is the Bank of Punjab (BOP) contact number?', a: 'The Bank of Punjab helpline / UAN is 111-267-200. You can call this number for any query or complaint, as listed on the official BOP website (bop.com.pk).' },
  { q: 'Where is the Bank of Punjab head office?', a: 'The Bank of Punjab head office is at BOP Tower, 10-B, Block E-II, Main Boulevard, Gulberg III, Lahore, Pakistan.' },
  { q: 'How can I lodge a complaint with Bank of Punjab?', a: 'Call the BOP UAN 111-267-200, visit any BOP branch, or write to the Service Quality Department, 1st Floor Work Place Tower, 12-A Street 1, Block-E-II, Main Boulevard, Gulberg III, Lahore. You can also use the e-complaint form on bop.com.pk.' },
  { q: 'What services does Bank of Punjab offer?', a: 'BOP offers current and savings accounts, debit and credit cards, home and auto financing, personal loans, SME and agriculture financing, Islamic banking through its Taqwa Islamic Banking division, and digital banking services.' },
  { q: 'How do I find a Bank of Punjab branch near me?', a: 'Use the branch locator on the official BOP website (bop.com.pk) or call 111-267-200 to ask for your nearest branch. BOP branches operate across Punjab and major cities of Pakistan.' },
]

const SERVICES = [
  { icon: Wallet, title: 'Accounts', text: 'Current, savings and Asaan accounts for individuals and businesses, including Roshan Digital Account for overseas Pakistanis.' },
  { icon: CreditCard, title: 'Cards', text: 'Debit cards and credit cards with nationwide ATM access and online transaction facilities.' },
  { icon: Home, title: 'Home Financing', text: 'Home loan and mortgage financing options for buying or constructing a house.' },
  { icon: Car, title: 'Auto Financing', text: 'Car financing for new and used vehicles with flexible repayment plans.' },
  { icon: Briefcase, title: 'SME & Agriculture', text: 'Working capital and term financing for small businesses, plus agriculture credit for farmers.' },
  { icon: Landmark, title: 'Islamic Banking', text: 'Shariah-compliant banking through BOP Taqwa Islamic Banking branches and windows.' },
]

export default function BankOfPunjabPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BankOrCreditUnion',
        name: 'The Bank of Punjab (BOP)',
        url: 'https://www.bop.com.pk',
        telephone: '111-267-200',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'BOP Tower, 10-B, Block E-II, Main Boulevard, Gulberg III',
          addressLocality: 'Lahore',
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
          { '@type': 'ListItem', position: 3, name: 'Bank of Punjab (BOP)', item: 'https://www.listpak.com/banks/bank-of-punjab/' },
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
          <span className="font-medium text-gray-900">Bank of Punjab (BOP)</span>
        </nav>

        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">Bank of Punjab (BOP) — Contact Number, Helpline &amp; Branches</h1>
        <p className="mt-4 text-gray-700">
          The Bank of Punjab (BOP) is a public-sector commercial bank headquartered in Lahore, serving
          individuals, businesses and farmers across Punjab and major cities of Pakistan. For any query
          or complaint, the official <strong>BOP contact number is 111-267-200</strong> (UAN), as listed
          on the bank&apos;s official website bop.com.pk.
        </p>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <a href="tel:111267200" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Phone className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">BOP Helpline / Contact Number</div>
            <div className="text-xl font-bold text-gray-900">111-267-200</div>
          </a>
          <div className="rounded-xl border border-gray-200 p-5">
            <MapPin className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Head Office</div>
            <div className="font-medium text-gray-900">BOP Tower, 10-B, Block E-II, Main Boulevard, Gulberg III, Lahore</div>
          </div>
          <a href="https://www.bop.com.pk" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-gray-200 p-5 hover:border-gray-400">
            <Globe className="mb-2 h-6 w-6 text-emerald-600" />
            <div className="text-sm text-gray-500">Official Website</div>
            <div className="text-xl font-bold text-gray-900">bop.com.pk</div>
          </a>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">About Bank of Punjab</h2>
          <p className="mt-3 text-gray-700">
            Established under The Bank of Punjab Act, 1989 and given scheduled bank status by the State
            Bank of Pakistan in 1994, BOP provides retail, corporate, SME, agriculture and Islamic banking
            services. Its registered head office is BOP Tower on Main Boulevard, Gulberg III, Lahore.
            Customers can also reach the head office on (042) 35783700-10, while the general UAN for
            queries and complaints is 111-267-200.
          </p>
          <p className="mt-3 text-gray-700">
            For complaints, BOP accepts calls on 111-267-200, branch visits, the e-complaint form on its
            website, or written complaints to the Service Quality Department, 1st Floor Work Place Tower,
            12-A Street 1, Block-E-II, Main Boulevard, Gulberg III, Lahore (Fax: 042-35693881).
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">BOP Services &amp; Products</h2>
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
          <h2 className="text-2xl font-bold text-gray-900">Bank of Punjab Branches</h2>
          <p className="mt-3 text-gray-700">
            BOP operates a wide branch network across Punjab — including Lahore, Rawalpindi, Faisalabad,
            Multan, Gujranwala and Sialkot — and in other major cities of Pakistan. To find your nearest
            branch or ATM, use the branch locator on bop.com.pk or call the helpline 111-267-200.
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
          Contact details verified from the official Bank of Punjab website (bop.com.pk) on 21 December 2026.
          ListPak is a business directory and is not affiliated with The Bank of Punjab. Always confirm numbers
          on the bank&apos;s official website before sharing personal information.
        </p>
      </main>
      <Footer />
    </div>
  )
}
