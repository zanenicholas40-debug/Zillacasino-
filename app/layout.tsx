import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Zilla Casino Hub — Play Smart. Win Big.',
  description: 'Your #1 Source for 100% Legal Sweepstakes Casinos. Real Reviews. Exclusive Bonuses. Massive Rewards.',
  keywords: 'sweepstakes casino, social casino, free casino, zilla casino hub, play for fun',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-background">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
