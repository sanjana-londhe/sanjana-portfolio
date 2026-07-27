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

  useEffect(() => {
    const footer = document.querySelector('footer.site-footer')
    if (!footer) return
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: 0 })
    io.observe(footer)
    return () => io.disconnect()
  }, [pathname])

  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href))

  return (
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
      </nav>
      <div style={{ borderTop: '1px solid var(--line-2)' }} />

      <style>{`
        .nav-col { display: flex; flex-direction: column; gap: 4px; font-size: 15.5px; }
        .nav-col a:hover { color: var(--ink) !important; }
        @media (max-width: 760px) {
          .nav-row { flex-direction: column; align-items: flex-start; gap: 10px; padding: 18px 24px; }
          .nav-col:nth-child(2), .nav-col:nth-child(3) { flex-direction: row; flex-wrap: wrap; gap: 18px; }
        }
      `}</style>
    </header>
  )
}
