import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nigerian Pricing & Profit Calculator',
  description: 'Calculate your minimum safe price, recommended price, and real profit for Nigerian freelancers and business owners',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
