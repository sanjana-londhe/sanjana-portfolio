import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Caveat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import SiteNav from '@/components/layout/SiteNav'
import Footer from '@/components/layout/Footer'
import DesktopPrompt from '@/components/layout/DesktopPrompt'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-caveat',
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
  const fontVars = [inter.variable, jetbrainsMono.variable, caveat.variable].join(' ')
  return (
    <html lang="en" className={fontVars}>
      <body>
        <a href="#main" className="sr-only" style={{ position: 'absolute', left: -9999 }}>
          Skip to content
        </a>
        <DesktopPrompt />
        <SiteNav />
        <main id="main" style={{ paddingTop: 108 }}>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
