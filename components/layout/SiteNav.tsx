'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

function useClock() {
  const [time, setTime] = useState('--:--:--')
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour12: false }))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function SiteNav() {
  const pathname = usePathname()
  const time = useClock()
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const footer = document.querySelector('footer.site-footer')
    if (!footer) return
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: 0 })
    io.observe(footer)
    return () => io.disconnect()
  }, [pathname])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href))

  return (
    <>
      <header className="site-nav" style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'var(--paper)',
        transform: hidden ? 'translateY(-100%)' : 'translateY(0)',
        transition: 'transform .3s ease',
      }}>
        <nav className="nav-row" style={{
          maxWidth: 1180,
          margin: '0 auto',
          padding: '14px 32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <Link href="/" className="serif" style={{ fontSize: 32, lineHeight: 1, fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--ink)' }}>
            Sanjana
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>

          <div className="nav-links">
            <div className="nav-col">
              <Link href="/work" style={{ color: isActive('/work') ? 'var(--ink)' : 'var(--mute)' }}>Work</Link>
              <Link href="/about" style={{ color: isActive('/about') ? 'var(--ink)' : 'var(--mute)' }}>About</Link>
            </div>

            <div className="nav-col">
              <Link href="/now" style={{ color: isActive('/now') ? 'var(--ink)' : 'var(--mute)' }}>Interests</Link>
              <a href="/download/sanjana_londhe_resume.pdf" style={{ color: 'var(--mute)' }}>Résumé</a>
            </div>

            <div className="nav-col">
              <span style={{ color: 'var(--ink)' }}>Bangalore, IN</span>
              <span style={{ color: 'var(--mute)', fontVariantNumeric: 'tabular-nums' }}>{time}</span>
            </div>
          </div>
        </nav>
        <div style={{ borderTop: '1px solid var(--line-2)' }} />
      </header>

      {menuOpen && (
        <div className="mobile-menu-overlay" role="dialog" aria-modal="true">
          <div className="mobile-menu-topbar">
            <Link href="/" className="serif" style={{ fontSize: 32, lineHeight: 1, fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--ink)' }}>
              Sanjana
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-label="Close menu"
              aria-expanded={true}
              onClick={() => setMenuOpen(false)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
          <div style={{ borderTop: '1px solid var(--line-2)' }} />

          <div className="mobile-menu-links">
            <div className="nav-col">
              <Link href="/work" style={{ color: isActive('/work') ? 'var(--ink)' : 'var(--mute)' }}>Work</Link>
              <Link href="/about" style={{ color: isActive('/about') ? 'var(--ink)' : 'var(--mute)' }}>About</Link>
            </div>

            <div className="nav-col">
              <Link href="/now" style={{ color: isActive('/now') ? 'var(--ink)' : 'var(--mute)' }}>Interests</Link>
              <a href="/download/sanjana_londhe_resume.pdf" style={{ color: 'var(--mute)' }}>Résumé</a>
            </div>

            <div className="nav-col">
              <span style={{ color: 'var(--ink)' }}>Bangalore, IN</span>
              <span style={{ color: 'var(--mute)', fontVariantNumeric: 'tabular-nums' }}>{time}</span>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .nav-col { display: flex; flex-direction: column; gap: 4px; font-size: 15.5px; }
        .nav-col a:hover { color: var(--ink) !important; }
        .nav-links { display: contents; }

        .nav-toggle {
          display: none;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
          width: 28px;
          height: 22px;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
        }
        .nav-toggle span {
          display: block;
          width: 100%;
          height: 1.5px;
          background: var(--ink);
          transition: transform .25s ease, opacity .25s ease;
        }
        .nav-toggle[aria-expanded="true"] span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
        .nav-toggle[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
        .nav-toggle[aria-expanded="true"] span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

        .mobile-menu-overlay {
          display: none;
        }

        @media (max-width: 760px) {
          .nav-row { padding: 16px 24px; }
          .nav-toggle { display: flex; }
          .nav-links { display: none; }

          .mobile-menu-overlay {
            display: flex;
            flex-direction: column;
            position: fixed;
            inset: 0;
            height: 100vh;
            height: 100dvh;
            z-index: 100;
            background: var(--paper);
            overflow-y: auto;
          }
          .mobile-menu-topbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px 24px;
            flex-shrink: 0;
          }
          .mobile-menu-links {
            display: flex;
            flex-direction: column;
            gap: 28px;
            padding: 24px;
          }
          .mobile-menu-links .nav-col { flex-direction: column; gap: 12px; font-size: 17px; }
        }
      `}</style>
    </>
  )
}
