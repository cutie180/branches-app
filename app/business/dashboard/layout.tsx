import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Business Dashboard | ListPak',
  robots: { index: false, follow: false },
}

export default function BusinessDashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
