'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const LINKS = [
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
        position: 'sticky',
        top: 0,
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
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: 'var(--paint-r)',
              display: 'inline-block',
              flexShrink: 0,
            }} />
            <span>Sanjana</span>
            <span className="mono nav-badge" style={{
              fontSize: 9,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              background: 'var(--paint-g)',
              color: '#FFFFFF',
              padding: '4px 8px',
              borderRadius: 2,
              fontWeight: 600,
              lineHeight: 1,
              flexShrink: 0,
            }}>
              Open to work
            </span>
          </Link>

          <div className="nav-links" style={{ display: 'flex', alignItems: 'stretch' }}>
            {LINKS.map(l => {
              const active = pathname === l.href || (l.href !== '/' && pathname.startsWith(l.href))
              return (
                <Link key={l.href} href={l.href} className="mono" style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: 60,
                  padding: '0 24px',
                  borderRight: '1px solid var(--line)',
                  fontSize: 11.5,
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: active ? 'var(--ink)' : 'var(--mute)',
                  background: active ? 'var(--canvas)' : 'transparent',
                  transition: 'color .2s ease, background .2s ease',
                }}>
                  {l.label}
                </Link>
              )
            })}
          </div>

          <div style={{ flex: 1 }} />

          <a href="/resume.pdf" className="mono nav-cta" style={{
            display: 'flex',
            alignItems: 'center',
            height: 60,
            padding: '0 28px',
            borderLeft: '1px solid var(--line)',
            fontSize: 11.5,
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            flexShrink: 0,
          }}>View resume</a>

          <a href="mailto:sanjanalondhe81@gmail.com" className="mono nav-cta" style={{
            display: 'flex',
            alignItems: 'center',
            height: 60,
            padding: '0 28px',
            borderLeft: '1px solid var(--line)',
            fontSize: 11.5,
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            background: 'var(--ink)',
            color: 'var(--paper)',
            flexShrink: 0,
          }}>Get in touch</a>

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
          <a href="/resume.pdf" className="cta-pill secondary">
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
          .nav-badge { display: none !important; }
        }
      `}</style>
    </>
  )
}
