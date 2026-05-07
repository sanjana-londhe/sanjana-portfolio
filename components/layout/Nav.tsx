'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const navLinks = [
  { label: 'Work',      href: '/#work' },
  { label: 'About Me',  href: '/about' },
  { label: 'Interests', href: '/interests' },
  { label: 'Contact',   href: '/#contact' },
]

export default function Nav() {
  const pathname            = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]     = useState(false)
  const drawerRef           = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close drawer on route change
  useEffect(() => { setOpen(false) }, [pathname])

  // Trap focus / close on Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (href: string) =>
    href.startsWith('/#')
      ? pathname === '/'
      : pathname.startsWith(href)

  return (
    <>
      {/* Skip link */}
      <a
        href="#main-content"
        style={{
          position:   'absolute',
          left:       '-9999px',
          top:        8,
          zIndex:     200,
          background: 'var(--black)',
          color:      '#fff',
          padding:    '8px 16px',
          borderRadius: 6,
          fontSize:   13,
          fontWeight: 500,
        }}
        onFocus={e => { (e.target as HTMLElement).style.left = '16px' }}
        onBlur={e  => { (e.target as HTMLElement).style.left = '-9999px' }}
      >
        Skip to content
      </a>

      <header
        style={{
          position:   'sticky',
          top:        0,
          zIndex:     50,
          height:     'var(--nav-h)',
          background: scrolled ? 'rgba(255,255,255,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
          transition: 'background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease',
        }}
      >
        <div
          style={{
            maxWidth:       1400,
            margin:         '0 auto',
            height:         '100%',
            padding:        '0 24px',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'space-between',
            gap:            16,
          }}
        >
          {/* Left: logo + divider + section label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Link
              href="/"
              style={{
                fontSize:       15,
                fontWeight:     600,
                letterSpacing:  '-0.02em',
                textDecoration: 'none',
                color:          'var(--black)',
              }}
            >
              Sanjana Londhe
            </Link>
            <div style={{ width: 1, height: 18, background: 'var(--border)' }} />
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Portfolio</span>
          </div>

          {/* Right: links + search — desktop */}
          <nav
            aria-label="Primary navigation"
            style={{ display: 'flex', alignItems: 'center', gap: 4 }}
            className="nav-desktop"
          >
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                aria-current={isActive(href) ? 'page' : undefined}
                style={{
                  fontSize:       13,
                  color:          isActive(href) ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontWeight:     isActive(href) ? 500 : 400,
                  textDecoration: 'none',
                  padding:        '5px 10px',
                  borderRadius:   6,
                  background:     isActive(href) ? 'var(--active-bg)' : 'transparent',
                  transition:     'background 0.15s, color 0.15s',
                }}
              >
                {label}
              </Link>
            ))}

            {/* Search bar */}
            <div
              role="button"
              aria-label="Search (⌘K)"
              style={{
                display:     'flex',
                alignItems:  'center',
                gap:         6,
                border:      '1px solid var(--border)',
                borderRadius: 7,
                padding:     '5px 10px',
                fontSize:    12,
                color:       'var(--text-muted)',
                marginLeft:  8,
                background:  'var(--bg-secondary)',
                minWidth:    160,
              }}
            >
              <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden>
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              Search...
              <span
                style={{
                  marginLeft:   'auto',
                  fontSize:     11,
                  background:   '#eee',
                  borderRadius: 4,
                  padding:      '1px 5px',
                }}
              >
                ⌘K
              </span>
            </div>
          </nav>

          {/* Hamburger — mobile */}
          <button
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(o => !o)}
            className="nav-mobile-btn"
            style={{
              display:         'none',
              background:      'none',
              border:          'none',
              padding:         8,
              color:           'var(--text-primary)',
              flexDirection:   'column',
              gap:             5,
              alignItems:      'center',
              justifyContent:  'center',
            }}
          >
            <span style={{ display: 'block', width: 20, height: 1.5, background: 'currentColor', transition: 'transform 0.2s', transform: open ? 'translateY(3.5px) rotate(45deg)' : 'none' }} />
            <span style={{ display: 'block', width: 20, height: 1.5, background: 'currentColor', opacity: open ? 0 : 1, transition: 'opacity 0.2s' }} />
            <span style={{ display: 'block', width: 20, height: 1.5, background: 'currentColor', transition: 'transform 0.2s', transform: open ? 'translateY(-3.5px) rotate(-45deg)' : 'none' }} />
          </button>
        </div>
      </header>

      {/* Mobile slide-in drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              style={{
                position:   'fixed',
                inset:      0,
                background: 'rgba(0,0,0,0.2)',
                zIndex:     40,
              }}
              aria-hidden
            />
            {/* Drawer */}
            <motion.div
              ref={drawerRef}
              role="dialog"
              aria-modal
              aria-label="Navigation menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              style={{
                position:   'fixed',
                top:        0,
                right:      0,
                bottom:     0,
                width:      280,
                background: 'var(--bg)',
                borderLeft: '1px solid var(--border)',
                zIndex:     50,
                padding:    '80px 24px 32px',
                display:    'flex',
                flexDirection: 'column',
                gap:        4,
              }}
            >
              {navLinks.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  aria-current={isActive(href) ? 'page' : undefined}
                  style={{
                    fontSize:       16,
                    color:          isActive(href) ? 'var(--text-primary)' : 'var(--text-secondary)',
                    fontWeight:     isActive(href) ? 500 : 400,
                    textDecoration: 'none',
                    padding:        '10px 12px',
                    borderRadius:   8,
                    background:     isActive(href) ? 'var(--active-bg)' : 'transparent',
                  }}
                >
                  {label}
                </Link>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}
