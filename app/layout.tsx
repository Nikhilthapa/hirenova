import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HireNova - Find Your Next Big Opportunity',
  description: 'Create your profile and find your next big opportunity',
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

