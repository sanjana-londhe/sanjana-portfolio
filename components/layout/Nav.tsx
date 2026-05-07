'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { label: 'Work',      href: '/#work' },
  { label: 'About Me',  href: '/about' },
  { label: 'Interests', href: '/interests' },
  { label: 'Contact',   href: '/#contact' },
]

export default function Nav() {
  const pathname = usePathname()

  const isActive = (href: string) =>
    href.startsWith('/#') ? pathname === '/' : pathname.startsWith(href)

  return (
    <>
      {/* Skip link */}
      <a
        href="#main-content"
        className="skip-link"
        style={{
          position: 'absolute', left: '-9999px', top: 8, zIndex: 200,
          background: 'var(--black)', color: '#fff',
          padding: '8px 16px', borderRadius: 6, fontSize: 13, fontWeight: 500,
        }}
        onFocus={e => { (e.target as HTMLElement).style.left = '16px' }}
        onBlur={e  => { (e.target as HTMLElement).style.left = '-9999px' }}
      >
        Skip to content
      </a>

      <header style={{
        position:       'sticky',
        top:            0,
        zIndex:         50,
        height:         'var(--nav-h)',
        background:     '#fafaf8',
        borderBottom:   '1px solid var(--border)',
      }}>
        <div style={{
          maxWidth: 1400, margin: '0 auto', height: '100%',
          padding: '0 24px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 16,
        }}>
          {/* Left */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
              {/* Logo mark */}
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <rect width="28" height="28" rx="7" fill="#111"/>
                <text x="14" y="19" textAnchor="middle" fill="white" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif" letterSpacing="-0.5">SL</text>
              </svg>
              <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--black)' }}>
                Sanjana Londhe
              </span>
            </Link>
            <div style={{ width: 1, height: 18, background: 'var(--border)' }} />
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Portfolio</span>
          </div>

          {/* Right */}
          <nav aria-label="Primary navigation" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* Search bar */}
            <div
              role="button"
              aria-label="Search (⌘K)"
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                border: '1px solid var(--border)', borderRadius: 7,
                padding: '5px 10px', fontSize: 12, color: 'var(--text-muted)',
                background: 'var(--bg-secondary)', minWidth: 160,
              }}
            >
              <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden>
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              Search...
              <span style={{ marginLeft: 'auto', fontSize: 11, background: '#eee', borderRadius: 4, padding: '1px 5px' }}>⌘K</span>
            </div>

            {/* Contact Me CTA */}
            <Link
              href="/#contact"
              style={{
                fontSize: 13, fontWeight: 500, textDecoration: 'none',
                background: 'var(--black)', color: '#fff',
                padding: '6px 16px', borderRadius: 7,
                transition: 'background 0.15s',
              }}
            >
              Contact Me
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}
