'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/#work',  label: 'Work' },
  { href: '/about',  label: 'About' },
  { href: '/now',    label: 'Now' },
]

export default function SiteNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => { setOpen(false) }, [pathname])

  function handleWorkClick(e: React.MouseEvent) {
    if (pathname === '/') {
      e.preventDefault()
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
      window.history.replaceState(null, '', '/#work')
    }
  }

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
        background: 'rgba(239,233,220,.88)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--line)',
      }}>
        <div style={{
          maxWidth: 1180,
          margin: '0 auto',
          padding: '18px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
        }}>
          <Link href="/" style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontFamily: 'var(--font-instrument-serif), serif',
            fontSize: 20,
            letterSpacing: '-0.01em',
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: 'var(--paint-r)',
              display: 'inline-block',
              flexShrink: 0,
            }} />
            <span>Sanjana</span>
            <span className="mono" style={{
              fontSize: 9,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              background: 'var(--paint-g)',
              color: '#FCFAF3',
              padding: '4px 8px',
              borderRadius: 2,
              fontWeight: 600,
              lineHeight: 1,
              flexShrink: 0,
            }}>
              Open to work
            </span>
          </Link>

          <div className="nav-links" style={{ display: 'flex', gap: 32 }}>
            {LINKS.map(l => {
              const active = pathname === l.href || (l.href !== '/' && pathname.startsWith(l.href.split('#')[0]) && l.href.split('#')[0] !== '/')
              return (
                <Link key={l.href} href={l.href} onClick={l.href === '/#work' ? handleWorkClick : undefined} className="mono" style={{
                  fontSize: 11.5,
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: active ? 'var(--ink)' : 'var(--mute)',
                  padding: '6px 0',
                  borderBottom: active ? '1px solid var(--ink)' : '1px solid transparent',
                  transition: 'color .2s ease, border-color .2s ease',
                }}>
                  {l.label}
                </Link>
              )
            })}
          </div>

          <a href="mailto:sanjanalondhe81@gmail.com" className="cta-pill nav-cta" style={{ background: 'var(--ink)', color: 'var(--paper)' }}>Get in touch</a>

          <button
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(o => !o)}
            className="nav-burger"
            style={{
              background: 'transparent',
              border: '1px solid var(--ink)',
              width: 36, height: 36,
              display: 'none',
              alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              padding: 0,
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
            <Link key={l.href} href={l.href} onClick={l.href === '/#work' ? (e) => { handleWorkClick(e); setOpen(false) } : () => setOpen(false)} className="serif" style={{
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
        <a href="mailto:sanjanalondhe81@gmail.com" className="cta-pill" style={{ alignSelf: 'flex-start', marginTop: 40, background: 'var(--ink)', color: 'var(--paper)' }}>
          Get in touch
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-links, .nav-cta { display: none !important; }
          .nav-burger { display: flex !important; }
        }
      `}</style>
    </>
  )
}
