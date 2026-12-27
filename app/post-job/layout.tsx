import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Post a Job in Pakistan | Free Employer Listing | ListPak',
  description: 'Post a job opening in Pakistan free and reach relevant candidates in Karachi, Lahore, Islamabad and beyond through ListPak’s employer network.',
  alternates: { canonical: 'https://www.listpak.com/post-job/' },
  openGraph: {
    title: 'Post a Job in Pakistan | Free Employer Listing | ListPak',
    description: 'Post a job opening in Pakistan free and reach relevant candidates in Karachi, Lahore, Islamabad and beyond through ListPak’s employer network.',
    url: 'https://www.listpak.com/post-job/',
    type: 'website',
    images: [{ url: '/logo.png', width: 503, height: 271, alt: 'ListPak' }],
  },
}

export default function PostJobLayout({ children }: { children: React.ReactNode }) {
  return children
}
