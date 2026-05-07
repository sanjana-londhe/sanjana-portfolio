import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import CustomCursor from '@/components/cursor/CustomCursor'

const inter = Inter({
  subsets:  ['latin'],
  weight:   ['300', '400', '500', '600'],
  variable: '--font-inter',
  display:  'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://sanjanalondhe.com'),
  title:       'Sanjana Londhe — Product Designer',
  description: 'Product designer crafting clear, intentional experiences. Five years of shipping at scale across SaaS, mobile, and design systems.',
  openGraph: {
    title:       'Sanjana Londhe — Product Designer',
    description: 'Product designer crafting clear, intentional experiences.',
    images:      [{ url: '/og-home.png', width: 1200, height: 630 }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <CustomCursor />
        <Nav />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
