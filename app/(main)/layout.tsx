'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import StickerWall from './StickerWall'
import { useEffect, useState } from 'react'
import { books } from '@/content/books'

const BASE = ''

const REVIEW_YEARS = [...new Set(books.map(b => b.year).filter((y): y is number => y != null))]
  .sort((a, b) => b - a)

const SOCIALS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sanjanalondhe/',
    path: 'M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.22 8.02h4.55V24H.22V8.02Zm7.4 0h4.36v2.18h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V24h-4.55v-7.26c0-1.73-.03-3.96-2.41-3.96-2.42 0-2.79 1.89-2.79 3.84V24H7.62V8.02Z',
  },
  {
    label: 'X',
    href: 'https://x.com/Sanjana_Londhe',
    path: 'M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.82l4.71 6.23 5.46-6.23Zm-1.16 17.52h1.83L7.01 4.13H5.04l12.04 15.64Z',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/sanjana-londhe',
    path: 'M12 .3a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58v-2.2c-3.34.72-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.004 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3Z',
  },
]

const FOOT_COLS = [
  {
    head: 'Work',
    links: [
      { label: 'Workbench',  href: `${BASE}/work/workbench` },
      { label: 'Simulation', href: 'https://www.figma.com/deck/0ocjWH0gT9aSC1RBTqyRY7/Agent-simulation-casestudy?node-id=1-175&t=Wchn9lFRrCzyOj8m-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1' },
      { label: 'Orin',       href: 'https://orin-hazel.vercel.app' },
      { label: 'All work',   href: `${BASE}/work` },
    ],
  },
  {
    head: 'About',
    links: [
      { label: 'About',     href: `${BASE}/about` },
      { label: 'Process',   href: '/process' },
      { label: 'Interests', href: `${BASE}/interests` },
      { label: 'Résumé',    href: '/download/sanjana_londhe_resume.pdf' },
    ],
  },
  {
    head: 'Reviews',
    links: [
      { label: 'Book reviews', href: `${BASE}/reviews` },
      { label: 'Running log',  href: `${BASE}/interests` },
    ],
  },
  {
    head: 'Elsewhere',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sanjanalondhe/' },
      { label: 'X',        href: 'https://x.com/Sanjana_Londhe' },
      { label: 'GitHub',   href: 'https://github.com/sanjana-londhe' },
      { label: 'Email',    href: 'mailto:sanjanalondhe81@gmail.com' },
    ],
  },
]

const NAV = [
  { label: 'Work',      href: `${BASE}/work` },
  { label: 'About',     href: `${BASE}/about` },
  { label: 'Interests', href: `${BASE}/interests` },
  { label: 'Reviews',   href: `${BASE}/reviews` },
]

const TOCS: Record<string, { id: string; label: string }[]> = {
  [`${BASE}/work`]: [
    { id: 'overview', label: 'Overview' },
    { id: 'ai',       label: 'AI tooling & SaaS' },
    { id: 'consumer', label: 'Consumer products' },
    { id: 'old',      label: 'Earlier work' },
  ],
  [`${BASE}/work/workbench`]: [
    { id: 'overview',   label: 'Overview' },
    { id: 'context',    label: 'Context' },
    { id: 'discovery',  label: 'Discovery' },
    { id: 'goals',      label: 'Design goals' },
    { id: 'iterations', label: 'Iterations' },
    { id: 'platform',   label: 'Platform' },
    { id: 'impact',     label: 'Impact' },
    { id: 'reflection', label: 'Reflection' },
  ],
  [`${BASE}/work/agent-simulation`]: [
    { id: 'overview',   label: 'Overview' },
    { id: 'context',    label: 'The gap' },
    { id: 'discovery',  label: 'Discovery' },
    { id: 'model',      label: 'The mental model' },
    { id: 'iterations', label: 'Iterations' },
    { id: 'agent',      label: 'Agent definition' },
    { id: 'scenarios',  label: 'Scenarios' },
    { id: 'personas',   label: 'Personas' },
    { id: 'running',    label: 'Running a test' },
    { id: 'platform',   label: 'Platform' },
    { id: 'impact',     label: 'Impact' },
    { id: 'reflection', label: 'Reflection' },
  ],
  [`${BASE}/about`]: [
    { id: 'intro',      label: 'Overview' },
    { id: 'glance',     label: 'At a glance' },
    { id: 'toolkit',    label: 'Toolkit' },
    { id: 'principles', label: 'How I work' },
    { id: 'experience', label: 'Experience' },
    { id: 'words',      label: 'Off-screen hours' },
  ],
  [`${BASE}/interests`]: [
    { id: 'overview', label: 'Overview' },
    { id: 'log',      label: 'Running log' },
    { id: 'reviews',  label: 'Reviews' },
    { id: 'craft',    label: 'Stuff I love' },
  ],
  [`${BASE}/reviews`]: [
    { id: 'overview', label: 'Overview' },
    ...REVIEW_YEARS.map(y => ({ id: `y${y}`, label: String(y) })),
  ],
}

export default function IterationLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const toc = TOCS[pathname] ?? []
  const [active, setActive] = useState('')
  // Case studies are long reads — the contents move to the left rail.
  const isCase = /^\/work\/.+/.test(pathname)
  const isHome = pathname === '/'

  // Keyboard shortcuts shown as <kbd> hints next to the nav/hero buttons.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target as HTMLElement | null
      if (target && /^(input|textarea|select)$/i.test(target.tagName)) return
      if (target?.isContentEditable) return

      switch (e.key.toLowerCase()) {
        case 'w':
          e.preventDefault()
          router.push('/work')
          break
        case 'g':
          e.preventDefault()
          window.location.href = 'mailto:sanjanalondhe81@gmail.com'
          break
        case 'r':
          e.preventDefault()
          window.location.href = '/download/sanjana_londhe_resume.pdf'
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [router])

  useEffect(() => {
    if (!toc.length) return
    const obs = new IntersectionObserver(
      entries => {
        const hit = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    toc.forEach(t => {
      const el = document.getElementById(t.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [pathname, toc])

  return (
    <div className="lf">
      <header className="nav">
        <div className="nav-brand">
          <Link href="/" className="logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-sanjana.svg" alt="Sanjana" />
          </Link>
        </div>

        <nav className="nav-links">
          {NAV.map(n => (
            <Link key={n.href} href={n.href} className={pathname.startsWith(n.href) ? 'on' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="nav-cta">
          <a href="mailto:sanjanalondhe81@gmail.com" className="btn solid brk">Get in touch <kbd>G</kbd></a>
          <a href="/download/sanjana_londhe_resume.pdf" className="btn brk">Résumé <kbd>R</kbd></a>
        </div>
      </header>

      <div className={`frame ${isCase ? 'is-case' : ''}`}>
        {/* ── Left rail ─────────────────────────────── */}
        <aside className="rail">
          {isHome ? (
            <>
              <section className="rail-hello">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="rail-wave" src="/images/stickers/group.webp" alt="" aria-hidden="true" />
              </section>

              <section className="rail-figures rail-boxes">
                <div className="rail-box rail-social-icons">
                  {SOCIALS.map(s => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="brk">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                        <path d={s.path} />
                      </svg>
                    </a>
                  ))}
                </div>
                <a href="mailto:sanjanalondhe81@gmail.com" className="rail-box rail-mail brk htch">sanjanalondhe81@gmail.com</a>
              </section>
            </>
          ) : (
            toc.length > 0 && (
              <section className="rail-toc">
                <h4>On this page</h4>
                {toc.map(t => (
                  <a key={t.id} href={`#${t.id}`} className={`brk htch ${active === t.id ? 'on' : ''}`}>
                    {t.label}
                  </a>
                ))}
              </section>
            )
          )}
        </aside>

        {/* ── Main ───────────────────────────────────── */}
        <main className="main">
          {children}

          <footer className="foot">
            <i className="x tl" /><i className="x tr" /><i className="x bl" /><i className="x br" />

            <div className="foot-social">
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="brk">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
              <a href="mailto:sanjanalondhe81@gmail.com" className="foot-mail brk htch">sanjanalondhe81@gmail.com</a>
            </div>

            <div className="foot-cols">
              {FOOT_COLS.map(col => (
                <div key={col.head}>
                  <h5>{col.head}</h5>
                  {col.links.map(l => (
                    l.href.startsWith('/')
                      ? <Link key={l.label} href={l.href} className="brk htch">{l.label}</Link>
                      : <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="brk htch">{l.label}</a>
                  ))}
                </div>
              ))}
            </div>

            <div className="foot-legal">
              <span>Built with Coffee and PCRC</span>
            </div>

            <div className="foot-base mono">
              <span>© 2026 Sanjana Londhe</span>
              <span>Bangalore, India</span>
            </div>
          </footer>
        </main>

        {/* ── Right rail ─────────────────────────────── */}
        <aside className="toc">
          <StickerWall />
        </aside>
      </div>

      <style>{`
        .lf {
          --ink: #0d0d0e;
          --grey: #6b6b70;
          --faint: #9a9aa0;
          --line: #e4e4e4;
          --bg: #ffffff;
          --panel: #ffffff;
          --primary: #f55208;
          --primary-hi: #d94406;

          min-height: 100vh;
          background: var(--bg);
          color: var(--ink);
          font-family: var(--font-geist), 'Geist', system-ui, sans-serif;
          font-size: 15px;
          letter-spacing: -0.006em;
        }
        .lf a { color: inherit; text-decoration: none; }
        .lf h1, .lf h2, .lf h3, .lf h4 { font-weight: 600; letter-spacing: -0.032em; }
        .lf .mono { font-family: var(--font-geist-mono), ui-monospace, monospace; letter-spacing: 0; }
        .lf .dim { color: var(--grey); }

        /* highlighter retired — emphasis now comes from ink weight alone */
        .hl { color: var(--ink); }

        /* Registration ticks */
        .x {
          position: absolute; width: 7px; height: 7px; pointer-events: none; z-index: 2;
          border-color: var(--ink); border-style: solid; border-width: 0;
        }
        .x.tl { top: 0; left: 0;  border-top-width: 1px; border-left-width: 1px; }
        .x.tr { top: 0; right: 0; border-top-width: 1px; border-right-width: 1px; }
        .x.bl { bottom: 0; left: 0;  border-bottom-width: 1px; border-left-width: 1px; }
        .x.br { bottom: 0; right: 0; border-bottom-width: 1px; border-right-width: 1px; }

        /* Nav */
        .nav {
          position: sticky; top: 0; z-index: 30;
          display: flex; align-items: center; gap: 18px;
          padding: 12px 20px;
          background: var(--bg);
          border-bottom: 1px solid var(--line);
        }
        .nav-brand { display: flex; align-items: center; }
        .logo { display: flex; align-items: center; }
        .logo img { height: 20px; width: auto; display: block; }
        .nav-links { display: flex; gap: 20px; margin: 0 auto; font-size: 14.5px; color: var(--grey); }
        .nav-links a:hover, .nav-links a.on { color: var(--ink); }
        .nav-cta { display: flex; gap: 8px; }

        /* ── Interaction ──
           Langfuse's signature: on hover an element grows four registration
           brackets *outside* its box. Rows additionally fill with a diagonal
           hatch. Plain links only darken. Nothing moves, nothing scales. */
        .brk { position: relative; }
        .brk::after {
          content: "";
          position: absolute; inset: -5px;
          pointer-events: none; z-index: 1;
          opacity: 0;
          transition: opacity .13s ease;
          background-image:
            linear-gradient(var(--primary), var(--primary)), linear-gradient(var(--primary), var(--primary)),
            linear-gradient(var(--primary), var(--primary)), linear-gradient(var(--primary), var(--primary)),
            linear-gradient(var(--primary), var(--primary)), linear-gradient(var(--primary), var(--primary)),
            linear-gradient(var(--primary), var(--primary)), linear-gradient(var(--primary), var(--primary));
          background-size:
            7px 1px, 1px 7px, 7px 1px, 1px 7px,
            7px 1px, 1px 7px, 7px 1px, 1px 7px;
          background-position:
            left top, left top, right top, right top,
            left bottom, left bottom, right bottom, right bottom;
          background-repeat: no-repeat;
        }
        .brk:hover::after, .brk:focus-visible::after { opacity: 1; }

        /* Diagonal hatch that fills a row on hover */
        .htch { transition: background .13s ease; }
        .htch:hover {
          background-image: repeating-linear-gradient(
            45deg, rgba(245,82,8,.07) 0 1px, transparent 1px 5px
          );
        }

        @media (prefers-reduced-motion: reduce) {
          .brk::after, .htch { transition: none; }
        }

        .btn {
          position: relative;
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 13.5px; font-weight: 500;
          border: 1px solid var(--line);
          padding: 7px 11px; background: var(--panel);
          white-space: nowrap;
        }
        .btn.solid { background: var(--primary); color: #fff; border-color: var(--primary); }
        .btn kbd {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 10.5px; line-height: 1;
          border: 1px solid rgba(0,0,0,.16);
          padding: 3px 5px; background: rgba(0,0,0,.04);
        }
        .btn.solid kbd { border-color: rgba(255,255,255,.28); background: rgba(255,255,255,.12); }

        /* Three-pane doc frame */
        .frame {
          display: grid;
          grid-template-columns: 250px minmax(0, 1fr) 230px;
          align-items: start;
        }
        .rail, .toc {
          position: sticky; top: 58px; z-index: 5;
          overflow-y: auto;
          scrollbar-width: none;
        }
        .toc { max-height: calc(100vh - 58px); }
        /* full viewport height so the figures block can sit at the foot */
        .rail { height: calc(100vh - 58px); }
        .rail::-webkit-scrollbar, .toc::-webkit-scrollbar { display: none; }
        .rail {
          border-right: 1px solid var(--line);
          display: flex; flex-direction: column;
        }
        .rail section { padding: 16px 18px; border-bottom: 1px solid var(--line); }
        .rail-hello { padding-top: 26px !important; padding-bottom: 24px !important; }
        .rail-wave { width: 100%; height: auto; display: block; margin-bottom: 14px; }
        /* figures sit at the foot of the rail */
        .rail-figures { margin-top: auto; }
        .rail section.rail-boxes {
          display: flex; flex-direction: column; gap: 0;
          padding: 0; border-bottom: 0;
        }
        .rail-boxes .rail-box + .rail-box { border-top: 0; }
        .rail-box { border: 1px solid var(--line); padding: 10px 14px; }
        .rail-social-icons {
          display: flex; align-items: center; gap: 18px;
          color: var(--grey);
        }
        .rail-social-icons a { position: relative; display: inline-flex; }
        .rail-social-icons a:hover { color: var(--ink); }
        .rail-mail { display: block; font-size: 13.5px; color: var(--grey); }
        .rail-mail:hover { color: var(--ink); }
        .rail h4 {
          display: flex; justify-content: space-between; align-items: baseline;
          font-size: 14px; margin-bottom: 12px;
        }
        .mono-link {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 11px; color: var(--grey);
          text-decoration: underline; text-underline-offset: 3px;
        }
        .stat {
          display: flex; justify-content: space-between; gap: 12px;
          padding: 6px 0; font-size: 13.5px; color: var(--grey);
        }
        .stat .v { color: var(--ink); }
        .log { padding: 9px 0; }
        .log-t { font-size: 13.5px; line-height: 1.4; color: var(--grey); }
        .log-w {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 11px; color: var(--faint); margin-top: 4px;
        }
        .rail-link {
          position: relative; display: block;
          padding: 5px 6px; margin: 0 -6px;
          font-size: 13.5px; color: var(--grey);
        }
        .rail-link:hover { color: var(--ink); }

        /* Right rail */
        .toc {
          padding: 18px 18px 0 22px;
          display: flex; flex-direction: column;
          height: calc(100vh - 58px);
          overflow: hidden;
        }

        /* Physics sticker wall — foot of the right rail */
        /* the whole rail is the play area, so nothing clips on the way in */
        .stickers {
          position: relative; overflow: hidden;
          margin: 0 -18px 0 -22px;
          flex: 1; min-height: 0;
          touch-action: none;
        }
        .stickers.is-grabbing { cursor: grabbing; }
        .stickers .sticker {
          position: absolute; top: 0; left: 0;
          object-fit: contain;
          user-select: none; -webkit-user-drag: none;
          will-change: transform;
          pointer-events: auto;   /* …but each sticker is grabbable */
          cursor: grab;
        }
        .stickers.is-grabbing .sticker { cursor: grabbing; }
        .stickers.is-static .sticker { display: none; }
        .toc h4 { font-size: 14px; margin-bottom: 12px; }
        .toc a {
          display: block; padding: 5px 0 5px 12px;
          font-size: 13.5px; color: var(--grey);
          border-left: 2px solid transparent;
        }
        .toc a:hover { color: var(--ink); }
        .toc a { position: relative; }
        .toc a.on { color: var(--ink); border-left-color: var(--ink); }

        .main { border-right: 1px solid var(--line); min-width: 0; }
        .frame.is-case .toc { border-left: 1px solid var(--line); }

        .rail-toc h4 { font-size: 14px; margin-bottom: 12px; }
        .rail-toc a {
          position: relative; display: block;
          padding: 6px 8px; margin: 0 -8px;
          font-size: 13.5px; color: var(--grey);
        }
        .rail-toc a:hover { color: var(--primary); }
        .rail-toc a.on {
          color: var(--ink);
          background-image: repeating-linear-gradient(
            45deg, rgba(13,13,14,.08) 0 1px, transparent 1px 5px
          );
        }
        .rail-toc a.on::after {
          opacity: 1;
          background-image:
            linear-gradient(var(--ink), var(--ink)), linear-gradient(var(--ink), var(--ink)),
            linear-gradient(var(--ink), var(--ink)), linear-gradient(var(--ink), var(--ink)),
            linear-gradient(var(--ink), var(--ink)), linear-gradient(var(--ink), var(--ink)),
            linear-gradient(var(--ink), var(--ink)), linear-gradient(var(--ink), var(--ink));
        }

        /* ── Page furniture ── */
        /* z-index keeps a band's corner ticks painting above the next
           position:relative sibling (media, tst, qa, …), which otherwise
           paints on top of them since it's later in document order. */
        .band { position: relative; z-index: 1; border-bottom: 1px solid var(--line); }
        .band-pad { padding: 88px 30px; }
        .intro { border-bottom: 0; }

        .eyebrow-lf {
          font-size: 11.5px; letter-spacing: .12em;
          color: var(--faint); margin-bottom: 12px;
        }
        .eyebrow-lf.is-center { text-align: center; }

        /* Intro */
        .intro { padding: 58px 30px 48px; }
        .intro-wrap { max-width: 760px; }
        .intro-h1 {
          font-size: clamp(34px, 3.6vw, 48px); font-weight: 500;
          letter-spacing: -0.038em; line-height: 1.22;
          margin-bottom: 11px;
        }
        /* subtext under the intro heading — secondary to it, not a second
           heading, so it drops well below the h1's size and weight */
        .intro-body {
          max-width: 56ch;
          font-size: 22px; line-height: 1.55; font-weight: 400; color: var(--grey);
        }
        .intro-body + .intro-body { margin-top: 16px; }
        .ink-link {
          color: var(--ink); font-weight: 600;
          border-bottom: 1px solid var(--line-strong, #c9c9c9);
        }
        a.ink-link:hover { border-bottom-color: var(--ink); transition: border-color .15s ease; }
        .intro .cta { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 26px; }
        .intro-rule { height: 1px; background: var(--line); margin: 40px 0 30px; }
        .intro-label {
          font-size: 11.5px; letter-spacing: .12em;
          color: var(--faint); margin-bottom: 16px;
        }

        .leaders { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 13px; }
        .leaders li { display: flex; align-items: center; gap: 14px; font-size: 16.5px; }
        .ld-left { display: inline-flex; align-items: center; gap: 9px; white-space: nowrap; }
        .ld-left img {
          width: 24px; height: 24px;
          object-fit: contain; display: block; flex: none;
          background: #f5f5f5; padding: 3px;
        }
        .ld-left b { font-weight: 500; }
        .ld-left i { font-style: normal; color: var(--faint); }
        .ld-left span { color: var(--grey); }
        .ld-dots {
          flex: 1; min-width: 24px; height: 1px;
          background-image: linear-gradient(to right, var(--faint) 0 2px, transparent 2px 6px);
          background-size: 6px 1px; background-repeat: repeat-x; opacity: .7;
        }
        .ld-years { color: var(--ink); white-space: nowrap; font-variant-numeric: tabular-nums; }

        /* Media */
        .media { position: relative; border-bottom: 1px solid var(--line); }
        .media img, .media video {
          width: 100%; display: block;
          object-fit: cover; object-position: center;
        }
        .media img { aspect-ratio: 16 / 10; }
        .media video { aspect-ratio: 16 / 9; }
        .media .tagline {
          position: absolute; left: 50%; top: 18px; transform: translateX(-50%);
          background: rgba(13,13,14,.84); color: #fff;
          font-size: 12.5px; padding: 9px 15px; white-space: nowrap;
        }

        /* Logo bar */
        .logobar {
          display: flex; flex-wrap: wrap; align-items: center; gap: 12px 26px;
          padding: 20px 30px; border-bottom: 1px solid var(--line);
        }
        .logobar span { font-size: 14px; font-weight: 600; letter-spacing: -0.02em; color: #c2c2c6; }
        .logobar .trust {
          width: 100%; display: flex; align-items: center; gap: 12px;
          font-size: 13px; font-weight: 400; color: var(--grey);
        }
        .logobar .trust i { width: 26px; height: 1px; background: var(--line); display: block; }

        /* Statement */
        .statement { padding: 128px 30px; }
        .reveal {
          text-align: center;
          font-size: clamp(24px, 2.6vw, 34px);
          line-height: 1.35; letter-spacing: -0.03em; font-weight: 500;
          color: #d6d6d8;
        }
        .reveal span { transition: color .28s ease; }
        .reveal span.on { color: var(--ink); }
        .reveal .reveal-lead { color: var(--ink); }

        /* Secondary button */
        .btn.ghost {
          border-color: #c9c9c9; background: transparent;
          pointer-events: none;
        }

        /* Clickable feature card */
        a.feature.is-link { color: inherit; text-decoration: none; }
        a.feature.is-link:hover { background-color: #fbfbfd; }
        a.feature.is-link:hover .btn.ghost { border-color: var(--primary); color: var(--primary); }
        a.feature.is-link:hover .feature-media img { transform: scale(1.015); }
        .feature-media img { transition: transform .5s cubic-bezier(.2,.8,.2,1); }
        .feature-btn { margin-top: 14px; }

        /* Feature */
        .feature {
          display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
          gap: 30px; align-items: center; padding: 80px 30px;
        }
        .feature.is-flip { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); }
        .feature.is-flip .feature-copy { order: 2; }
        .feature.is-flip .feature-media { order: 1; }
        .feature h2 { font-size: clamp(20px, 2.2vw, 27px); line-height: 1.17; margin-bottom: 14px; }
        .feature p { font-size: 15.5px; line-height: 1.62; color: var(--grey); margin-bottom: 11px; }
        .learn {
          display: inline-block; margin-top: 8px;
          font-size: 14px; font-weight: 600;
          border-bottom: 1.5px solid var(--ink); padding-bottom: 2px;
        }
        .learn:hover { border-bottom-color: var(--ink); }
        .feature-media { border: 1px solid var(--line); background: #fafafa; }
        .feature-media img {
          width: 100%; display: block; aspect-ratio: 4 / 3;
          object-fit: cover; object-position: top center;
        }
        .feature-media.is-16x9 img { aspect-ratio: 16 / 9; }

        /* Stat pair */
        .statpair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .statcell {
          display: flex; align-items: center; gap: 18px;
          padding: 38px 30px; border-right: 1px solid var(--line);
        }
        .statcell:last-child { border-right: 0; }
        .statnum { font-size: clamp(32px, 3.4vw, 46px); font-weight: 600; letter-spacing: -0.05em; line-height: 1; }
        .statnote { font-size: 14px; line-height: 1.5; color: var(--grey); }

        /* Rows */
        .rows { display: flex; flex-direction: column; }
        .row {
          display: flex; flex-direction: column; align-items: flex-start;
          gap: 4px;
          padding: 14px 30px; border-bottom: 1px solid var(--line);
          font-size: 14.5px; text-align: left;
        }
        .row:last-child { border-bottom: 0; }
        .row { position: relative; }
        .row:not(.is-off):hover {
          background-image: repeating-linear-gradient(
            45deg, rgba(245,82,8,.07) 0 1px, transparent 1px 5px
          );
        }
        .r-title { font-weight: 600; }
        .r-kind { color: var(--grey); }
        .r-cat { display: none; }
        .r-year { font-size: 11.5px; color: var(--faint); text-align: left; }

        .band-head {
          display: flex; flex-direction: column; align-items: flex-start; gap: 6px;
          padding: 40px 30px; border-bottom: 1px solid var(--line);
          text-align: left;
        }
        .band-head h2 { font-size: 18px; }
        .band-head .count { font-size: 11.5px; color: var(--faint); }
        .band-head#craft, .band-head#words { border-bottom: 0; }
        .band-subtext { margin-top: 5px; font-size: 13.5px; color: var(--grey); }

        /* Bordered container — Craft / Kind words / FAQ each sit in their own box */
        .container-section { border: 1px solid var(--line); margin: 40px 30px; }
        .container-section:first-of-type { margin-top: 0; }
        .band-head-inner {
          display: flex; flex-direction: column; align-items: flex-start; gap: 6px;
          padding: 40px 30px; border-bottom: 1px solid var(--line);
          text-align: left;
        }
        .band-head-inner h2 { font-size: 18px; }
        .band-head-inner .count { font-size: 11.5px; color: var(--faint); }
        .container-section .qa:last-child { border-bottom: 0; }

        /* Pills */
        .pill {
          font-size: 12px; color: var(--grey);
          border: 1px solid var(--line); padding: 4px 9px;
        }
        .pill-row { border-bottom: 1px solid var(--line); padding: 15px 30px; }
        .pill-row:last-child { border-bottom: 0; }
        .pill-row-label { font-size: 13.5px; margin-bottom: 10px; }
        .pill-row-items { display: flex; flex-wrap: wrap; gap: 7px; }

        /* ── Case-study sections: flat, images bleed edge-to-edge,
           everything else keeps the 30px column padding ── */
        .cs-section {
          position: relative;
          border-bottom: 1px solid var(--line);
          margin-bottom: 48px;
        }
        .cs-section-head {
          display: flex; flex-direction: column; align-items: flex-start; gap: 6px;
          padding: 20px 30px;
          border-bottom: 1px solid var(--line);
          text-align: left;
        }
        .cs-section-head h2 { font-size: 27px; line-height: 1.2; }
        /* the hero shot for a decision — breaks out of the section's own
           30px padding so it spans the full content-column width */
        .cs-hero-img {
          margin: 0 -30px; width: calc(100% + 60px);
          border-top: 1px solid var(--line); border-bottom: 1px solid var(--line);
        }
        .cs-hero-img img {
          width: 100%; display: block; aspect-ratio: 16 / 10;
          object-fit: cover; object-position: top center;
        }
        .cs-section-head .eyebrow-lf {
          margin-bottom: 8px; color: var(--primary); font-weight: 600;
        }

        /* Metric table — one bordered container, centered, not edge-to-edge */
        .metric-table {
          display: flex; flex-direction: column;
          max-width: 640px; margin: 0 auto;
          border: 1px solid var(--line);
        }
        .metric-row {
          display: flex; flex-direction: column; align-items: flex-start;
          gap: 4px;
          padding: 16px 22px; border-top: 1px solid var(--line);
        }
        .metric-row:first-child { border-top: 0; }
        .metric-v { font-size: 24px; font-weight: 600; color: var(--ink); letter-spacing: -0.02em; }
        .metric-label { font-size: 14.5px; font-weight: 600; color: var(--ink); }
        .metric-note { font-size: 14px; color: var(--grey); }

        /* Snapshot table — reuses the container-section / band-head-inner
           pattern already used for FAQ, so it reads as native, not a one-off.
           Hairlines only, no fills — consistent with the rest of the system. */
        .snap-table { border: 1px solid var(--line); margin: 40px 30px; }
        .snap-row {
          display: grid; grid-template-columns: 190px minmax(0, 1fr);
          border-top: 1px solid var(--line);
        }
        .snap-row:first-of-type { border-top: 0; }
        .snap-row-label {
          padding: 18px 24px;
          border-right: 1px solid var(--line);
          font-size: 11.5px; letter-spacing: .12em; color: var(--faint);
        }
        .snap-row-value { padding: 18px 24px; font-size: 15px; line-height: 1.55; color: var(--grey); }
        @media (max-width: 700px) {
          .snap-row { grid-template-columns: 1fr; }
          .snap-row-label { border-right: 0; border-bottom: 1px solid var(--line); }
        }

        /* Case-study images — the only clickable/hoverable content on the page */
        img.zoomable { cursor: zoom-in; transition: opacity .13s ease; }
        img.zoomable:hover { opacity: .88; }
        .lightbox {
          position: fixed; inset: 0; z-index: 100;
          display: flex; align-items: center; justify-content: center;
          padding: 60px 40px;
          background: rgba(13,13,14,.92);
          cursor: zoom-out;
        }
        .lightbox img {
          max-width: 100%; max-height: 100%;
          object-fit: contain; cursor: default;
        }
        .lightbox-back {
          position: absolute; top: 20px; left: 20px;
          display: inline-flex; align-items: center; gap: 6px;
          font: inherit; font-size: 13.5px; color: #fff;
          background: rgba(255,255,255,.1); border: 0;
          padding: 8px 14px; cursor: pointer;
        }
        .lightbox-back:hover { background: rgba(255,255,255,.18); }
        .cs-section-body { padding: 24px 30px 30px; }
        .cs-section-body > * + * { margin-top: 20px; }
        .cs-section-body > p {
          font-size: 16.5px; line-height: 1.65; color: var(--grey); max-width: 68ch;
        }
        .cs-section-body > p b { color: var(--ink); font-weight: 600; }
        .cs-section-body > h3 {
          font-size: 17px; margin-top: 30px;
        }

        /* Boxes nested inside a section — static, no hover feedback */
        .cs-box {
          position: relative;
          border: 1px solid var(--line);
          padding: 16px 18px;
          background: var(--panel);
        }
        .cs-box > .n { display: block; font-size: 12px; font-weight: 600; color: var(--ink); margin-bottom: 10px; }
        .cs-box h4 { font-size: 15.5px; margin-bottom: 7px; }
        .cs-box p { font-size: 14px; line-height: 1.62; color: var(--grey); }
        .cs-box p + p { margin-top: 10px; }
        .cs-points { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 9px; }
        .cs-points li { position: relative; padding-left: 17px; font-size: 14px; line-height: 1.6; color: var(--grey); }
        .cs-points li::before { content: '●'; position: absolute; left: 0; top: 0.05em; color: var(--primary); font-size: 8px; }
        .cs-points.lg li { font-size: 16px; line-height: 1.6; }
        /* case-study detail pages: plain lines, no bullet marker */
        .cs-section-body .cs-points li, .cs-hero .cs-points li { padding-left: 0; }
        .cs-section-body .cs-points li::before, .cs-hero .cs-points li::before { content: none; }
        .cs-points + .cs-points { margin-top: 14px; }
        .cs-box.is-tint { background: #fafafa; }
        .cs-box.is-accent { background: #fafafa; border-color: var(--line); border-left: 3px solid var(--primary); }
        .cs-box.is-accent p { font-size: 15.5px; color: var(--grey); }
        .cs-box.is-accent b { color: var(--ink); font-weight: 600; }
        .cs-box-label {
          font-size: 11px; font-weight: 600; letter-spacing: .02em;
          color: var(--faint); margin-bottom: 5px;
        }
        .cs-box.is-accent .cs-box-label { color: var(--primary); }
        .cs-box.is-plain { border: 0; padding: 0; }

        .cs-round-label {
          font-size: 11px; font-weight: 600; letter-spacing: .02em;
          color: var(--faint);
        }
        .cs-box-round { padding: 0; }
        .cs-box-round > img {
          width: 100%; display: block; aspect-ratio: 16 / 10;
          object-fit: contain; background: #fafafa;
          border-bottom: 1px solid var(--line); padding: 16px;
        }
        .cs-round-body { padding: 14px 16px 16px; }
        .cs-round-body p { font-size: 13px; line-height: 1.6; color: var(--grey); }
        .cs-round-body p + p { margin-top: 9px; }
        .cs-round-body b { color: var(--ink); font-weight: 600; }

        .cs-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
        .cs-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }

        /* Media inside a box */
        .cs-box-media { padding: 0; overflow: hidden; }
        .cs-box-media img {
          width: 100%; display: block; aspect-ratio: 16 / 10;
          object-fit: cover; object-position: top center;
        }
        .cs-box-media figcaption { padding: 12px 16px 15px; border-top: 1px solid var(--line); }
        .cs-box-media figcaption b { display: block; font-size: 14px; font-weight: 600; }
        .cs-box-media figcaption span { display: block; margin-top: 3px; font-size: 13px; color: var(--grey); line-height: 1.5; }

        /* Competitor box: shot on top, split notes below */
        .cs-box-comp { padding: 0; }
        .cs-box-comp > img {
          width: 100%; display: block; aspect-ratio: 16 / 10;
          object-fit: cover; object-position: top center;
          border-bottom: 1px solid var(--line);
        }
        .cs-box-comp-body { padding: 16px 18px 18px; }
        .cs-box-comp-name { font-size: 12px; letter-spacing: .08em; }
        .cs-box-comp-focus { font-size: 11px; letter-spacing: .06em; color: var(--faint); margin: 3px 0 13px; }

        /* Masthead */
        .mast { padding: 104px 30px 84px; }
        .mast h2 { font-size: clamp(28px, 3.4vw, 42px); line-height: 1.13; letter-spacing: -0.046em; font-weight: 700; }
        .mast p { max-width: 56ch; margin-top: 20px; font-size: 18px; line-height: 1.55; color: var(--grey); }
        .mast .cta { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 26px; }
        .mast-profile { width: 192px; height: auto; display: block; margin-bottom: 24px; object-fit: contain; }

        /* Case study — article header, after the Langfuse changelog layout */
        .cs-back {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 26px 30px 0;
          font-size: 14.5px; color: var(--ink);
        }
        .cs-back:hover { color: var(--grey); }
        .cs-back .arrow { display: inline-flex; transition: transform .15s ease; }
        .cs-back:hover .arrow { transform: translateX(-3px); }
        .cs-date { padding: 22px 30px 0; font-size: 16px; color: var(--grey); }
        .cs-titlerow {
          display: flex; flex-direction: column; align-items: flex-start;
          gap: 10px; padding: 10px 30px 0;
        }
        .cs-titlerow h2 {
          flex: 1; font-size: clamp(28px, 3.4vw, 42px); line-height: 1.13;
          letter-spacing: -0.046em; font-weight: 700;
        }
        .cs-byline { flex: none; font-size: 15px; color: var(--grey); text-align: left; }
        .cs-byline b { display: block; color: var(--ink); font-weight: 500; }

        /* previous / next cards */
        .cs-prevnext {
          display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px; padding: 60px 30px;
          border-top: 1px solid var(--line);
        }
        .cs-pn {
          display: flex; align-items: center; gap: 14px;
          padding: 18px 20px; border: 1px solid var(--line);
        }
        .cs-pn.is-next { text-align: left; }
        .cs-pn .dir { font-size: 13px; color: var(--grey); display: block; margin-bottom: 4px; }
        .cs-pn b { font-size: 16px; font-weight: 500; line-height: 1.3; }
        .cs-pn .arrow { display: inline-flex; color: var(--grey); flex: none; }

        .cs-hero { padding: 40px 30px 88px; }
        .cs-tags { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 22px; }
        .cs-hero h2 {
          font-size: clamp(28px, 3.4vw, 42px);
          line-height: 1.11; letter-spacing: -0.046em; font-weight: 700; max-width: 20ch;
        }
        .cs-lede { margin-top: 20px; max-width: 56ch; font-size: 18px; line-height: 1.55; color: var(--grey); }
        .cs-hero .cs-points { margin-top: 18px; max-width: 60ch; }
        .cs-hero .cta { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 26px; }

        .cs-block { padding: 80px 30px; }
        .cs-block h2 { font-size: clamp(20px, 2.2vw, 27px); line-height: 1.18; margin-bottom: 16px; }
        .cs-block p { font-size: 16px; line-height: 1.66; color: var(--grey); max-width: 64ch; margin-bottom: 13px; }
        .cs-block p:last-child { margin-bottom: 0; }
        .cs-block b { color: var(--ink); font-weight: 600; }
        .cs-pull { font-size: 18px !important; color: var(--ink) !important; margin-top: 20px; }

        .cs-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .cs-card { padding: 20px 22px 24px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        .cs-card:nth-child(2n) { border-right: 0; }
        .cs-card .n { display: block; font-size: 11px; color: var(--faint); margin-bottom: 12px; }
        .cs-card h3 { font-size: 16.5px; margin-bottom: 8px; }
        .cs-card p { font-size: 14px; line-height: 1.6; color: var(--grey); }

        .cs-note { padding: 52px 30px; background: #fafafa; }
        .cs-sub { font-size: 20px; margin-bottom: 14px; }

        /* competitor teardown */
        .cs-comp { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .cs-comp-card { border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        .cs-comp-card:nth-child(2n) { border-right: 0; }
        .cs-comp-card > img {
          width: 100%; display: block; aspect-ratio: 16 / 10;
          object-fit: cover; object-position: top center;
          border-bottom: 1px solid var(--line);
        }
        .cs-comp-body { padding: 18px 22px 22px; }
        .cs-comp-name { font-size: 12px; letter-spacing: .08em; }
        .cs-comp-focus { font-size: 11px; letter-spacing: .06em; color: var(--faint); margin: 3px 0 14px; }
        .cs-comp-label { font-size: 10px; letter-spacing: .1em; color: var(--faint); margin-bottom: 4px; }
        .cs-comp-body p { font-size: 13.5px; line-height: 1.6; color: var(--grey); margin-bottom: 14px; }
        .cs-comp-body p:last-child { margin-bottom: 0; }

        /* "what we did differently" callout */
        .cs-diff { padding: 60px 30px; background: #fafafa; }
        .cs-diff-label { font-size: 11px; letter-spacing: .1em; color: var(--ink); margin-bottom: 12px; }
        .cs-diff p { font-size: 16px; line-height: 1.65; color: var(--grey); }
        .cs-diff b { color: var(--ink); font-weight: 600; }

        /* supporting detail shots under a decision */
        .cs-sub-grid {
          display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
          border-bottom: 1px solid var(--line);
        }
        .cs-sub-grid figure { margin: 0; border-right: 1px solid var(--line); }
        .cs-sub-grid figure:last-child { border-right: 0; }
        .cs-sub-grid img {
          width: 100%; display: block; aspect-ratio: 4 / 3;
          object-fit: cover; object-position: top center;
          border-bottom: 1px solid var(--line);
        }
        .cs-sub-grid figcaption { padding: 13px 16px 16px; }
        .cs-sub-grid figcaption b { display: block; font-size: 14px; font-weight: 600; }
        .cs-sub-grid figcaption span { display: block; margin-top: 3px; font-size: 13px; color: var(--grey); line-height: 1.5; }

        /* reflection list */
        .cs-lessons { border-bottom: 1px solid var(--line); }
        .cs-lessons p {
          padding: 20px 30px; border-bottom: 1px solid var(--line);
          font-size: 15px; line-height: 1.7; color: var(--grey);
        }
        .cs-lessons p:last-child { border-bottom: 0; }

        .cs-next {
          display: flex; justify-content: space-between; flex-wrap: wrap; gap: 16px;
          padding: 28px 30px;
        }
        .cs-note p { font-size: 15px; line-height: 1.62; color: var(--grey); }
        .cs-note b { color: var(--ink); font-weight: 600; }

        /* Off-screen hours — two counter-scrolling photo marquees */
        .photo-marquee { overflow: hidden; width: 100%; }
        .photo-marquee + .photo-marquee { margin-top: 12px; }
        .photo-marquee:last-child { border-bottom: 1px solid var(--line); padding-bottom: 30px; }
        .photo-marquee-track {
          display: flex; gap: 12px; width: max-content;
          padding: 0 30px;
          animation: lf-photo-marquee 45s linear infinite;
        }
        .photo-marquee-track.is-reverse { animation-direction: reverse; }
        .photo-marquee-track:hover { animation-play-state: paused; }
        .photo-marquee-track img { flex-shrink: 0; width: 200px; height: 260px; object-fit: cover; }
        @keyframes lf-photo-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .photo-marquee-track { animation: none; } }

        /* Stuff I love — craft/sketch marquee */
        .craft-marquee { overflow: hidden; width: 100%; border-bottom: 1px solid var(--line); padding-bottom: 30px; }
        .craft-marquee-track {
          display: flex; gap: 20px; width: max-content;
          padding: 0 30px;
          animation: lf-craft-marquee 34s linear infinite;
        }
        .craft-marquee-track:hover { animation-play-state: paused; }
        .craft-card {
          width: 320px; aspect-ratio: 7 / 9; flex-shrink: 0;
          border: 1px dashed var(--line); overflow: hidden;
        }
        .craft-card img { width: 100%; height: 100%; object-fit: cover; display: block; }
        @keyframes lf-craft-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .craft-marquee-track { animation: none; } }
        @media (max-width: 900px) { .craft-card { width: 240px; } }

        /* Books */
        .book {
          display: grid; grid-template-columns: 52px minmax(0, 1fr);
          gap: 16px; align-items: start;
          padding: 16px 30px; border-bottom: 1px solid var(--line);
        }
        .book:last-child { border-bottom: 0; }
        .book img, .book-blank {
          width: 52px; aspect-ratio: 2/3; display: block;
          border: 1px solid var(--line); background: #fafafa;
        }
        .book img { object-fit: cover; }
        .book h3 { font-size: 14.5px; display: inline; }
        .book-title-row { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
        .book-status {
          font-size: 10.5px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase;
          color: var(--primary); border: 1px solid var(--primary); padding: 2px 7px;
          white-space: nowrap;
        }
        .book .rate { display: block; margin-top: 4px; font-size: 13px; color: var(--primary); }
        .book .by { font-size: 12.5px; color: var(--faint); margin-top: 4px; }
        .book p { font-size: 13.5px; line-height: 1.6; color: var(--grey); margin-top: 7px; }

        /* Reviews — one bordered card per year */
        .year-card { border: 1px solid var(--line); margin: 0 30px 30px; }
        .year-card:last-child { margin-bottom: 0; }
        .year-card-head { padding: 24px 30px; border-bottom: 1px solid var(--line); }
        .year-card-head h2 { font-size: 22px; }
        .year-card-head .count { display: block; margin-top: 4px; font-size: 12.5px; color: var(--faint); }
        .year-card .book { padding-left: 30px; padding-right: 30px; }

        /* Testimonials — one card at a time, registration-tick corners */
        .tst-single { padding: 60px 30px; }
        .tst-card {
          position: relative;
          max-width: 640px; margin: 0 auto;
          padding: 44px 40px;
          border: 1px solid var(--line);
          background: var(--panel);
        }

        .tst-face {
          width: 56px; aspect-ratio: 1 / 1; margin-bottom: 22px;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid var(--line); background: #fafafa;
        }
        .tst-face span {
          font-size: 18px; font-weight: 600;
          letter-spacing: -0.04em; color: var(--ink);
        }

        .tst-quote {
          font-size: 18px; line-height: 1.55; color: var(--grey);
        }
        .tst-rule {
          height: 1px; margin: 24px 0 20px;
          background-image: linear-gradient(to right, var(--line) 0 5px, transparent 5px 10px);
          background-size: 10px 1px; background-repeat: repeat-x;
        }
        .tst-who { display: flex; flex-direction: column; gap: 5px; font-size: 15px; }
        .tst-who b { font-weight: 600; font-size: 16px; }
        .tst-who span { color: var(--grey); }
        .tst-count { margin-top: 20px; font-size: 11.5px; color: var(--faint); }

        .tst-nav-row { display: flex; justify-content: center; gap: 10px; margin-top: 20px; }
        .tst-nav {
          width: 38px; height: 38px;
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--ink); color: #fff;
          border: 0; cursor: pointer;
          font: inherit; font-size: 19px; line-height: 1;
          padding-bottom: 2px;
        }
        .tst-nav:hover { background: #33333a; }

        /* FAQ */
        .qa { border-bottom: 1px solid var(--line); }
        .qa:last-child { border-bottom: 0; }
        .qa button {
          display: flex; justify-content: space-between; align-items: center; gap: 16px;
          width: 100%; padding: 18px 30px;
          background: none; border: 0; cursor: pointer;
          font: inherit; font-size: 15.5px; font-weight: 500; color: var(--ink); text-align: left;
        }
        .qa button { position: relative; transition: background .13s ease; }
        .qa button:hover {
          background-image: repeating-linear-gradient(
            45deg, rgba(245,82,8,.06) 0 1px, transparent 1px 5px
          );
        }
        .qa .sign { color: var(--faint); font-size: 18px; }
        .qa p { padding: 0 30px 20px; font-size: 14.5px; line-height: 1.65; color: var(--grey); max-width: 66ch; }

        /* ── Footer ── */
        .foot {
          position: relative;
          margin: 120px 30px 80px;
          border: 1px solid var(--line);
        }
        .foot-social {
          display: flex; align-items: center; gap: 18px;
          padding: 16px 22px;
          border-bottom: 1px solid var(--line);
          color: var(--grey);
        }
        .foot-social a { position: relative; display: inline-flex; }
        .foot-social a:hover { color: var(--ink); }
        .foot-mail {
          margin-left: auto; font-size: 13.5px;
          padding: 2px 6px;
        }

        .foot-cols {
          display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px 18px;
          padding: 26px 22px 30px;
          border-bottom: 1px solid var(--line);
        }
        .foot-cols h5 {
          font-size: 13px; font-weight: 500; color: var(--faint);
          margin-bottom: 14px;
        }
        .foot-cols a {
          position: relative; display: block;
          padding: 5px 6px; margin: 0 -6px;
          font-size: 13.5px; color: var(--grey);
        }
        .foot-cols a:hover { color: var(--ink); }

        .foot-legal {
          display: flex; flex-wrap: wrap; gap: 22px;
          padding: 13px 22px;
          border-bottom: 1px solid var(--line);
          font-size: 12.5px; color: var(--grey);
        }
        .foot-base {
          display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px;
          padding: 13px 22px;
          font-size: 11.5px; color: var(--faint);
        }

        @media (max-width: 1180px) {
          .frame { grid-template-columns: 230px minmax(0, 1fr); }
          .toc { display: none; }
        }
        @media (max-width: 900px) {
          .nav { flex-wrap: wrap; gap: 12px; }
          .nav-links { margin: 0; order: 3; width: 100%; }
          .nav-cta { margin-left: auto; }
          .frame { grid-template-columns: 1fr; }
          .rail { position: static; height: auto; max-height: none; border-right: 0; border-bottom: 1px solid var(--line); }
          .rail:has(.rail-toc) { display: none; }
          .main { border-right: 0; }
          .band-pad, .intro, .statement, .feature, .mast,
          .cs-hero, .cs-block, .cs-note { padding-left: 18px; padding-right: 18px; }
          .row, .band-head, .pill-row, .book, .qa button, .qa p,
          .logobar, .statcell,
          .cs-section-head, .cs-section-body, .metric-row { padding-left: 18px; padding-right: 18px; }
          .foot { margin: 40px 18px 32px; }
          .foot-cols { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .feature, .statpair, .cs-cards,
          .cs-comp, .cs-sub-grid, .cs-grid-2, .cs-grid-3 { grid-template-columns: 1fr; }
          .cs-comp-card, .cs-sub-grid figure { border-right: 0; }
          .cs-diff, .cs-lessons p, .cs-next { padding-left: 18px; padding-right: 18px; }
          .tst-single { padding: 40px 18px; }
          .tst-card { padding: 32px 22px; }
          .feature.is-flip .feature-copy { order: 1; }
          .feature.is-flip .feature-media { order: 2; }
          .statcell, .cs-card { border-right: 0; border-bottom: 1px solid var(--line); }
          .leaders li { flex-wrap: wrap; gap: 6px 12px; font-size: 15px; }
          .ld-dots { display: none; }
          .ld-years { margin-left: auto; }
        }
      `}</style>
    </div>
  )
}
