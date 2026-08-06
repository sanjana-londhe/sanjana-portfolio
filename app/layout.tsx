import type { Metadata } from 'next'
import { Geist, Geist_Mono, Caveat, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import SiteShell from '@/components/layout/SiteShell'

const geist = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-geist',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-geist-mono',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-caveat',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://sanjana.design'),
  title: 'Sanjana Londhe — Product Designer',
  description: 'Crafting interfaces that help people navigate with clarity, ease, and a little bit of delight. Product Designer II at FutureAGI, based in Bangalore.',
  openGraph: {
    title: 'Sanjana Londhe — Product Designer',
    description: 'Crafting interfaces with clarity, ease, and a little bit of delight.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Sanjana Londhe',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sanjana Londhe — Product Designer',
    description: 'Crafting interfaces with clarity, ease, and a little bit of delight.',
    images: ['/images/og-image.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontVars = [geist.variable, geistMono.variable, caveat.variable, playfair.variable].join(' ')
  return (
    <html lang="en" className={fontVars}>
      <body>
        <a href="#main" className="sr-only" style={{ position: 'absolute', left: -9999 }}>
          Skip to content
        </a>
        <SiteShell>{children}</SiteShell>
        <Analytics />
      </body>
    </html>
  )
}
