'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const SERVICES = ['Product Design', 'User Experience', 'Design Systems', 'Frontend']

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

const ARCHIVE = '/landedalotofinterviews/sanjana'

const NAV = [
  { label: 'Home',     href: ARCHIVE },
  { label: 'Info',     href: `${ARCHIVE}/about` },
  { label: 'Work',     href: `${ARCHIVE}/work` },
  { label: 'Interests', href: `${ARCHIVE}/now` },
]

function useClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const d = now.toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short' })
      const t = now
        .toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true })
        .toLowerCase()
      setTime(`${d},${t}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const time = useClock()

  // Case studies are long-form reading with their own side rail — they keep the
  // top bar and the palette but drop the three-column frame, which would leave
  // them a 663px trough to read in.
  const wide = /^\/landedalotofinterviews\/sanjana\/work\/.+/.test(pathname)

  // The current site brings its own chrome — the shell only wraps the archived version.
  const bare = !pathname.startsWith(ARCHIVE)

  // The frame is a fixed full-viewport layer, so the document behind it must not
  // scroll — otherwise the wheel drifts the page under the rails.
  useEffect(() => {
    if (wide || bare) return
    const mq = window.matchMedia('(min-width: 1001px)')
    const apply = () => { document.body.style.overflow = mq.matches ? 'hidden' : '' }
    apply()
    mq.addEventListener('change', apply)
    return () => {
      mq.removeEventListener('change', apply)
      document.body.style.overflow = ''
    }
  }, [wide, bare, pathname])

  if (bare) return <>{children}</>

  const bar = (
    <header className="bar">
      <Link href={ARCHIVE} className="brand">
        <span className="dia">◆</span> Sanjana
      </Link>

      <nav className="barnav">
        {NAV.map((n, i) => (
          <span key={n.href}>
            <Link href={n.href} className={pathname === n.href ? 'on' : undefined}>{n.label}</Link>
            {i < NAV.length - 1 ? ', ' : ''}
          </span>
        ))}
      </nav>

      <div className="barend">
        <span className="clock" suppressHydrationWarning>{time}</span>
        <a href="mailto:sanjanalondhe81@gmail.com" className="book">Book a Call</a>
      </div>
    </header>
  )

  const tail = (
    <>
      <div className="talk">
        <div className="talk-track">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i}>Let&rsquo;s Talk <i className="dia">◆</i> </span>
          ))}
        </div>
      </div>

      <div className="feet">
        <span>Designed &amp; built by <b>Sanjana</b></span>
        <span>© 2026 All rights reserved</span>
      </div>
    </>
  )

  if (wide) {
    return (
      <div className="mae mae-wide">
        {bar}
        <div className="wide-scroll">
          <main id="main">{children}</main>
          <div className="wide-tail">{tail}</div>
        </div>
        <ShellStyles />
      </div>
    )
  }

  return (
    <div className="mae">
      {bar}

      <div className="cols">
          <aside className="rail left">
            <h1 className="hi">Hello! I&rsquo;m<br />Sanjana.</h1>

            <ul className="socials">
              {SOCIALS.map(s => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                      <path d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>

            <ul className="svc">
              {SERVICES.map(s => <li key={s}>{s}</li>)}
            </ul>
          </aside>

        <main className="feed" id="main">
          {children}
          {tail}
        </main>

          <aside className="rail right">
            <div className="avail">
              <span className="tag"><i className="dia">◆</i> Available for work</span>
              <div className="me">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/about-hero.jpg" alt="Sanjana Londhe" />
              </div>
            </div>

            <div className="who">
              <div>Product Designer</div>
              <div>Based in Bangalore</div>
              <div className="dim">Since 2022</div>
            </div>

            <div className="reach">
              <a href="mailto:sanjanalondhe81@gmail.com">sanjanalondhe81@gmail.com</a>
              <div className="reach-row">
                <a href="/download/sanjana_londhe_resume.pdf">Résumé</a>
                <span className="dim">© 2026</span>
              </div>
            </div>
          </aside>
      </div>

      <ShellStyles />
    </div>
  )
}

function ShellStyles() {
  return (
    <style>{`
      .mae {
        position: fixed;
        inset: 0;
        z-index: 10;
        display: flex;
        flex-direction: column;
        background: var(--paper);
        color: var(--ink);
        font-size: 15px;
        letter-spacing: -0.01em;
      }
      .mae a { color: inherit; text-decoration: none; }
      .mae .dim { color: var(--mute); }
      .mae .dia { font-size: .62em; vertical-align: 1.5px; font-style: normal; }

      /* Bar columns line up with the three content columns below */
      .bar {
        flex: none;
        height: 45px;
        display: grid;
        grid-template-columns: minmax(240px, 1fr) minmax(0, 663px) minmax(240px, 1fr);
        align-items: center;
        border-bottom: 1px solid var(--line-2);
        font-size: 14.5px;
      }
      .brand { padding-left: 22px; }
      .barnav { padding-left: 16px; color: var(--mute); }
      .barnav .on { color: var(--ink); }
      .barnav a:hover { color: var(--ink); }
      .barend {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 16px;
        padding: 0 20px 0 32px;
      }
      .clock { color: var(--mute); font-variant-numeric: tabular-nums; }
      .book:hover { opacity: .6; }

      /* Column frame */
      .cols {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-template-columns: minmax(240px, 1fr) minmax(0, 663px) minmax(240px, 1fr);
      }
      .rail {
        display: flex;
        flex-direction: column;
        padding: 0 22px 22px;
        overflow: hidden;
      }
      .rail.left { border-right: 1px solid var(--line-2); }
      .rail.right { border-left: 1px solid var(--line-2); align-items: stretch; }

      .hi {
        margin-top: 105px;
        font-size: 47px;
        line-height: 1.22;
        letter-spacing: -0.038em;
        font-weight: 600;
      }
      .socials {
        list-style: none; margin: 118px 0 0; padding: 0;
        display: flex; flex-direction: column; gap: 10px;
      }
      .socials a { display: inline-flex; color: var(--ink); }
      .socials a:hover { opacity: .5; }
      .svc { list-style: none; margin: auto 0 0; padding: 0; }
      .svc li { padding: 6px 0; border-bottom: 1px solid var(--line-2); font-size: 16.5px; }

      /* Centre — the only scrolling column */
      .feed {
        overflow-y: auto;
        overflow-x: hidden;
        padding: 110px 16px 0;
        scrollbar-width: none;
      }
      .feed::-webkit-scrollbar { display: none; }

      /* Page bodies were written for a 1180px canvas with their own gutters and
         a 190px label column — neutralise both inside the centre column. */
      .feed > section,
      .wide-scroll > main > section { max-width: none !important; }
      .feed > section { padding-left: 0 !important; padding-right: 0 !important; }
      .feed .split { grid-template-columns: 1fr !important; gap: 18px !important; }
      .feed .split .label { color: var(--mute); }
      /* Old hero copy was sized for a 1180px canvas */
      .feed .hero-copy,
      .feed .contact-sub { font-size: 23.5px !important; line-height: 1.22 !important; letter-spacing: -0.025em; }
      .feed .contact-h2 { font-size: 34px !important; }
      /* Sticky page rails assume a full-width canvas; the centre column is the
         narrow case those pages already hide them for. */
      .feed .rr, .feed .cr { display: none !important; }
      .feed .rv-body { max-width: none !important; padding: 0 !important; }
      /* Page headings were sized in vw against a full-width canvas, which is far
         too large inside a 663px column — some are inline styles, hence the
         !important. Flattening them to one scale is also what the reference does. */
      .feed h1 { font-size: 47px !important; line-height: 1.15 !important; letter-spacing: -0.038em; }
      .feed h2 { font-size: 30px !important; line-height: 1.2 !important; letter-spacing: -0.03em; }
      .feed h3 { font-size: 20px !important; }
      .feed img, .feed svg, .feed video { max-width: 100%; }

      /* Shared page furniture for the centre column */
      .bio {
        font-size: 23.5px;
        line-height: 1.22;
        letter-spacing: -0.025em;
        margin: 0 0 34px;
      }
      .page-title {
        font-size: 47px;
        line-height: 1.15;
        letter-spacing: -0.038em;
        font-weight: 600;
        margin: 0 0 34px;
      }
      .feed-head {
        display: flex; justify-content: space-between; align-items: baseline;
        margin: 250px 0 12px;
        font-size: 16.5px;
      }
      .feed-head .count { font-size: 13px; color: var(--mute); }
      .page-title + .feed-head,
      .filters + .feed-head { margin-top: 0; }

      .filters {
        display: flex; flex-wrap: wrap; gap: 8px;
        margin-bottom: 26px;
      }
      .filters a {
        font-size: 14px;
        padding: 5px 13px;
        border: 1px solid var(--line-2);
        border-radius: 999px;
        color: var(--mute);
      }
      .filters a:hover { color: var(--ink); }
      .filters a.on { background: var(--ink); border-color: var(--ink); color: var(--paper); }

      .item { display: block; margin-bottom: 30px; }
      .shot { overflow: hidden; background: #efefef; aspect-ratio: 1 / 1; }
      .shot img {
        width: 100%; height: 100%;
        object-fit: cover; object-position: top center;
        display: block;
        transition: transform .7s cubic-bezier(.2,.8,.2,1);
      }
      a.item:hover .shot img { transform: scale(1.03); }
      .cap {
        display: flex; justify-content: space-between; align-items: baseline;
        gap: 16px; margin-top: 9px;
        font-size: 15px;
      }
      .cap b { font-weight: 600; }

      /* Let's Talk marquee */
      .talk {
        margin-top: 130px;
        padding: 22px 0;
        border-top: 1px solid var(--line-2);
        border-bottom: 1px solid var(--line-2);
        overflow: hidden;
      }
      .talk-track {
        display: flex;
        white-space: nowrap;
        font-size: 62px;
        font-weight: 600;
        letter-spacing: -0.04em;
        animation: mae-marquee 18s linear infinite;
      }
      .talk-track span { padding-right: 26px; }
      .talk-track .dia { font-size: .26em; color: var(--mute); vertical-align: 18px; }
      @keyframes mae-marquee {
        from { transform: translateX(0); }
        to   { transform: translateX(-50%); }
      }
      @media (prefers-reduced-motion: reduce) { .talk-track { animation: none; } }

      .feet {
        display: flex; justify-content: space-between; gap: 16px;
        padding: 26px 0 22px;
        font-size: 13px;
        color: var(--mute);
      }
      .feet b { color: var(--ink); font-weight: 600; }

      /* Right rail */
      .avail {
        display: flex; justify-content: space-between; align-items: flex-start;
        gap: 16px; margin-top: 100px;
      }
      .tag { font-size: 13.5px; white-space: nowrap; }
      .tag .dia { color: var(--mute); }
      .me { width: 180px; flex: none; aspect-ratio: 3 / 4; overflow: hidden; }
      .me img {
        width: 100%; height: 100%;
        object-fit: cover; object-position: center top;
        display: block; filter: grayscale(1);
      }
      .who { margin-top: 43px; text-align: right; font-size: 15px; line-height: 1.48; }
      .reach { margin: auto 0 0; font-size: 16.5px; }
      .reach > a:hover { opacity: .6; }
      .reach-row {
        display: flex; justify-content: space-between; align-items: baseline;
        gap: 16px; margin-top: 2px;
      }
      .reach-row .dim { font-size: 13px; }

      /* Wide variant — case studies keep the bar, lose the rails */
      .mae-wide { position: static; min-height: 100vh; }
      .mae-wide .bar { position: sticky; top: 0; z-index: 20; background: var(--paper); }
      .wide-tail { max-width: 1180px; margin: 0 auto; padding: 0 32px; }

      /* Narrow screens: unpin the rails and let the page scroll normally */
      @media (max-width: 1000px) {
        .mae { position: static; min-height: 100vh; }
        .cols { grid-template-columns: 1fr; }
        .rail.left, .rail.right { border: 0; }
        .rail.left { border-bottom: 1px solid var(--line-2); padding-bottom: 32px; }
        .rail.right { border-top: 1px solid var(--line-2); padding-top: 32px; }
        .hi { margin-top: 48px; font-size: 40px; }
        .socials { margin-top: 40px; }
        .svc { margin-top: 40px; }
        .feed { overflow: visible; padding: 48px 22px 0; }
        .talk { margin-top: 64px; }
        .talk-track { font-size: 40px; }
        .avail { margin-top: 0; }
        .who { margin-top: 28px; }
        .reach { margin-top: 40px; }
        .bar { grid-template-columns: 1fr; height: auto; padding: 12px 22px; gap: 6px; }
        .brand, .barnav { padding-left: 0; }
        .barend { padding: 0; }
      }
    `}</style>
  )
}
