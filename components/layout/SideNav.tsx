'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const NAV_ITEMS = [
  { href: '/',          slash: 'work' },
  { href: '/about',     slash: 'about' },
  { href: '/interests', slash: 'interests' },
] as const

export default function SideNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <>
      {/* Mobile top bar */}
      <header className="mob-top">
        <Link href="/" className="mob-brand">
          <span className="mob-mark" aria-hidden /> sanjana.londhe
        </Link>
        <button
          type="button"
          className="mob-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(v => !v)}
        >
          {open ? '×' : '≡'}
        </button>
      </header>

      <aside className={`side ${open ? 'side-open' : ''}`} aria-label="Primary">
        <div className="side-inner">

          <Link href="/" className="brand">
            <span className="mark" aria-hidden />
            <span className="brand-text">
              sanjana<span className="brand-dot">.</span>londhe
              <small>/design</small>
            </span>
          </Link>

          <span className="status">
            <span className="led" aria-hidden /> available · Q3 2026
          </span>

          <nav className="nav">
            {NAV_ITEMS.map(item => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-item ${active ? 'on' : ''}`}
                  aria-current={active ? 'page' : undefined}
                >
                  <span className="slash">/</span>{item.slash}
                </Link>
              )
            })}
          </nav>

          <div className="nav-sep" aria-hidden />

          <a href="mailto:sanjanalondhe81@gmail.com" className="nav-item subtle">
            <span className="slash">/</span>contact
          </a>
          <a href="/download/sanjana_londhe_resume.pdf" className="nav-item subtle" target="_blank" rel="noopener noreferrer">
            <span className="slash">/</span>resume
          </a>

          <div className="spacer" />

          <div className="socials">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3 9.5h4v11H3v-11zm6 0h3.8v1.6h.05c.53-1 1.83-2.06 3.77-2.06 4.04 0 4.78 2.66 4.78 6.12V20.5h-4v-5.16c0-1.23-.02-2.82-1.72-2.82-1.72 0-1.98 1.34-1.98 2.73V20.5H9v-11z"/></svg>
            </a>
            <a href="https://read.cv" target="_blank" rel="noopener noreferrer" aria-label="Read.cv">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h12l4 4v12H4z"/><path d="M16 4v4h4"/><path d="M8 12h8M8 16h6"/></svg>
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>

          <small className="copy">© 2026</small>
        </div>
      </aside>

      {open && <div className="backdrop" onClick={() => setOpen(false)} aria-hidden />}

      <style>{`
        .side {
          position: sticky;
          top: 0;
          align-self: start;
          height: 100vh;
          border-right: 1px solid var(--line);
          background: linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%);
          z-index: 20;
        }
        .side-inner {
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 22px 18px 18px;
          gap: 4px;
          overflow-y: auto;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--ink);
          font-weight: 600;
          letter-spacing: 0.02em;
          font-size: 14px;
          text-decoration: none;
          padding: 4px 6px;
        }
        .mark {
          width: 16px; height: 16px;
          border: 1.5px solid var(--accent);
          transform: rotate(45deg);
          flex-shrink: 0;
          position: relative;
          display: inline-block;
        }
        .mark::before {
          content: '';
          position: absolute;
          inset: 2.5px;
          background: var(--accent);
        }
        .brand-text { display: flex; flex-direction: column; line-height: 1.15 }
        .brand-text small { color: var(--mute); font-size: 11px; font-weight: 400; letter-spacing: 0.04em }
        .brand-dot { color: var(--accent) }

        .status {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 10px;
          font-size: 11.5px;
          color: var(--ink-2);
          margin: 18px 6px 6px;
          letter-spacing: 0.02em;
        }
        .led {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 8px var(--accent);
        }

        .nav { display: flex; flex-direction: column; gap: 2px; margin-top: 18px }
        .nav-item {
          display: block;
          padding: 7px 10px;
          font-size: 13.5px;
          color: var(--ink-2);
          text-decoration: none;
          border-radius: 4px;
          letter-spacing: 0.01em;
          transition: color 0.15s, background 0.15s;
        }
        .nav-item .slash { color: var(--mute-2); margin-right: 1px }
        .nav-item:hover { color: var(--accent); background: var(--accent-soft) }
        .nav-item:hover .slash { color: var(--accent) }
        .nav-item.on { color: var(--accent); background: var(--accent-soft) }
        .nav-item.on .slash { color: var(--accent) }
        .nav-item.subtle { color: var(--mute) }

        .nav-sep {
          height: 1px;
          background: var(--line);
          margin: 14px 6px;
        }
        .spacer { flex: 1; min-height: 24px }

        .socials {
          display: flex;
          gap: 6px;
          padding: 0 6px;
          margin-bottom: 10px;
        }
        .socials a {
          width: 28px; height: 28px;
          display: inline-grid; place-items: center;
          color: var(--mute);
          border: 1px solid var(--line-2);
          border-radius: 50%;
          transition: color 0.15s, border-color 0.15s;
        }
        .socials a:hover { color: var(--accent); border-color: var(--accent) }
        .copy { color: var(--mute-2); font-size: 11px; padding: 0 6px; letter-spacing: 0.04em }

        .mob-top {
          display: none;
          align-items: center;
          justify-content: space-between;
          padding: 14px 20px;
          border-bottom: 1px solid var(--line);
          background: rgba(250, 248, 244, 0.88);
          backdrop-filter: blur(10px);
          position: sticky;
          top: 0;
          z-index: 30;
        }
        .mob-brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--ink);
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
        }
        .mob-mark {
          width: 14px; height: 14px;
          border: 1.5px solid var(--accent);
          transform: rotate(45deg);
          position: relative;
        }
        .mob-mark::before {
          content: '';
          position: absolute;
          inset: 2px;
          background: var(--accent);
        }
        .mob-toggle {
          background: transparent;
          color: var(--ink);
          border: 1px solid var(--line-2);
          width: 36px; height: 36px;
          font-size: 22px;
          line-height: 1;
          border-radius: 6px;
          cursor: pointer;
        }
        .backdrop {
          position: fixed; inset: 0;
          background: rgba(10, 8, 6, 0.5);
          backdrop-filter: blur(4px);
          z-index: 19;
        }

        @media (max-width: 880px) {
          .mob-top { display: flex }
          .side {
            position: fixed;
            top: 0; left: 0;
            height: 100vh;
            width: 260px;
            transform: translateX(-100%);
            transition: transform 0.25s ease;
          }
          .side-open { transform: translateX(0) }
        }
      `}</style>
    </>
  )
}
