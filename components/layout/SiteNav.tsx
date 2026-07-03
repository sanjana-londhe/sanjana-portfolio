'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/',       label: 'Home' },
  { href: '/work',   label: 'Work' },
  { href: '/about',  label: 'About' },
  { href: '/now',    label: 'Now' },
]

export default function SiteNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        background: 'rgba(255,255,255,.85)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--line)',
      }}>
        <div style={{
          maxWidth: 1180,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'stretch',
        }}>
          <Link href="/" style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            height: 60,
            padding: '0 28px',
            borderRight: '1px solid var(--line)',
            fontFamily: 'var(--font-serif), sans-serif',
            fontSize: 20,
            letterSpacing: '-0.01em',
            flexShrink: 0,
          }}>
            <svg width="36" height="36" viewBox="0 0 128 128" aria-hidden focusable="false">
              <path fill="#64b5f6" d="M112.53 62.38a20.29 20.29 0 0 0 .3-3.45 21.5 21.5 0 0 0-29.29-19.67A35.32 35.32 0 0 0 54.5 24c-19 0-34.57 15-34.93 33.68a21.19 21.19 0 0 0 2 42.32h87.12a19 19 0 0 0 3.85-37.62Z" />
              <circle cx="62" cy="58" r="4" fill="#1E3A8A" />
              <circle cx="86" cy="58" r="4" fill="#1E3A8A" />
              <path d="M58 72c5 7 21 7 26 0" stroke="#1E3A8A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            </svg>
            <span className="sr-only" style={{ position: 'absolute', left: -9999 }}>Sanjana</span>
          </Link>

          <div className="nav-links" style={{ display: 'flex', alignItems: 'stretch' }}>
            {LINKS.map(l => {
              const active = pathname === l.href || (l.href !== '/' && pathname.startsWith(l.href))
              return (
                <Link key={l.href} href={l.href} style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: 60,
                  padding: '0 24px',
                  borderRight: '1px solid var(--line)',
                  fontFamily: 'var(--font-inter), "Inter", sans-serif',
                  fontSize: 14,
                  fontWeight: 500,
                  letterSpacing: 0,
                  textTransform: 'none',
                  color: active ? 'var(--ink)' : 'var(--mute)',
                  background: active ? 'var(--canvas)' : 'transparent',
                  transition: 'color .2s ease, background .2s ease',
                }}>
                  {l.label}
                </Link>
              )
            })}
            <a href="/download/sanjana_londhe_resume.pdf" style={{
              display: 'flex',
              alignItems: 'center',
              height: 60,
              padding: '0 24px',
              borderRight: '1px solid var(--line)',
              fontFamily: 'var(--font-inter), "Inter", sans-serif',
              fontSize: 14,
              fontWeight: 500,
              letterSpacing: 0,
              textTransform: 'none',
              color: 'var(--mute)',
              background: 'transparent',
              transition: 'color .2s ease, background .2s ease',
            }}>
              View resume
            </a>
          </div>

          <div style={{ flex: 1 }} />

          <div className="nav-cta" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 28px' }}>
            <a href="mailto:sanjanalondhe81@gmail.com" className="cta-pill">
              Get in touch
            </a>
          </div>

          <button
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(o => !o)}
            className="nav-burger"
            style={{
              background: 'transparent',
              border: 'none',
              borderLeft: '1px solid var(--line)',
              width: 60, height: 60,
              display: 'none',
              alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              padding: 0,
              flexShrink: 0,
            }}
          >
            <span style={{
              display: 'block',
              width: 16, height: 1.5,
              background: 'var(--ink)',
              boxShadow: open ? 'none' : '0 4px 0 var(--ink), 0 8px 0 var(--ink)',
              transform: open ? 'rotate(45deg) translateY(0)' : 'translateY(-4px)',
              position: 'relative',
            }}>
              {open && <span style={{
                display: 'block', width: 16, height: 1.5, background: 'var(--ink)',
                transform: 'rotate(-90deg)',
                position: 'absolute', inset: 0,
              }} />}
            </span>
          </button>
        </div>
      </nav>

      <div style={{
        position: 'fixed',
        inset: 0, zIndex: 49,
        background: 'var(--paper)',
        display: open ? 'flex' : 'none',
        flexDirection: 'column',
        padding: '96px 32px 32px',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {LINKS.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="serif" style={{
              fontSize: 48,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              padding: '18px 0',
              borderBottom: '1px solid var(--line-2)',
            }}>
              {l.label}
            </Link>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 40 }}>
          <a href="mailto:sanjanalondhe81@gmail.com" className="cta-pill">
            Get in touch
          </a>
          <a href="/download/sanjana_londhe_resume.pdf" className="cta-pill secondary">
            View resume
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-links, .nav-cta { display: none !important; }
          .nav-burger { display: flex !important; }
        }
        @media (max-width: 480px) {
        }
      `}</style>
    </>
  )
}
