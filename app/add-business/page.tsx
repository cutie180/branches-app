import { Metadata } from 'next'
import AddBusinessClient from './add-business-client'

export const metadata: Metadata = {
  title: "Add Your Business in Pakistan | ListPak Business Directory",
  description: "Add your business in Pakistan on ListPak: submit your shop or service with phone, WhatsApp, hours and city, choose a listing plan, and get reviewed for approval under 24 hours.",
  keywords: 'add your business in Pakistan, add my business online Pakistan, submit business listing Pakistan, register business online Pakistan, business directory Pakistan, ListPak',
  alternates: {
    canonical: 'https://www.listpak.com/add-business/',
  },
  openGraph: {
    title: "Add Your Business in Pakistan | ListPak",
    description: "Submit your business listing on ListPak with phone, WhatsApp, address, hours and services, and get found by customers across Pakistan.",
    url: 'https://www.listpak.com/add-business/',
    siteName: 'ListPak',
    locale: 'en_PK',
    type: 'website',
    images: [{ url: '/logo.png', width: 503, height: 271, alt: 'ListPak — add your business in Pakistan' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Add Your Business in Pakistan | ListPak',
    description: "Add your shop, company or service to ListPak and reach customers searching in your city.",
    images: ['/logo.png'],
  }
}


const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do I add my business in Pakistan on ListPak?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Create your account, enter your business name exactly as it appears on your signboard, choose your category and city, add your phone and WhatsApp number, opening hours and services, then choose a listing plan and upload your payment screenshot. Your listing is reviewed before it is published.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is listing my business on ListPak free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Browsing and searching ListPak is free for customers, but publishing a business listing is a paid plan. The plan options and prices are shown during the add-business flow before you pay.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does it take for my business to be approved?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every submission is reviewed before publishing. Approval limit time is under 24 hours, and the average approval time is about 1 hour for complete submissions with verified payment proof.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I add my business without a website?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. You do not need a website to submit a business listing in Pakistan — your ListPak profile itself becomes the public page customers find, with your phone, WhatsApp, city, category and opening hours.',
      },
    },
  ],
}

export default function AddBusinessPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <AddBusinessClient />
    </>
  )
}
