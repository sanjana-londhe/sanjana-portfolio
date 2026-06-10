import type { Metadata } from 'next'
import { Inter, Playfair_Display, Boldonse, Caveat, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import SiteNav from '@/components/layout/SiteNav'
import Footer from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
})

const boldonse = Boldonse({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-boldonse',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-caveat',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://sanjanalondhe.com'),
  title: 'Sanjana Londhe — Product Designer',
  description: 'Crafting interfaces that help people navigate with clarity, ease, and a little bit of delight. Product Designer II at FutureAGI, based in Bangalore.',
  openGraph: {
    title: 'Sanjana Londhe — Product Designer',
    description: 'Crafting interfaces with clarity, ease, and a little bit of delight.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontVars = [inter.variable, playfairDisplay.variable, boldonse.variable, caveat.variable, jetbrainsMono.variable].join(' ')
  return (
    <html lang="en" className={fontVars}>
      <body>
        <a href="#main" className="sr-only" style={{ position: 'absolute', left: -9999 }}>
          Skip to content
        </a>
        <SiteNav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
