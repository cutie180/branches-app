import { Metadata } from 'next'
import NotFoundClient from './not-found-client'

export const metadata: Metadata = {
  title: 'Page Not Found | ListPak',
  description: 'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return <NotFoundClient />
}
