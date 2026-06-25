import Link from 'next/link'

const PAGES = [
  { label: 'Home',  href: '/' },
  { label: 'Work',  href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Now',   href: '/now' },
]

const CONNECT = [
  { label: 'LinkedIn',    href: 'https://www.linkedin.com/in/sanjanalondhe/' },
  { label: 'X (Twitter)', href: 'https://x.com/Sanjana_Londhe' },
  { label: 'GitHub',      href: 'https://github.com/sanjana-londhe' },
]

const RESOURCES = [
  { label: 'Résumé.pdf', href: '/download/sanjana_londhe_resume.pdf' },
  { label: 'Email me',   href: 'mailto:sanjanalondhe81@gmail.com' },
]

export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="footer-inner">
        <div className="footer-logo mono">Sanjana</div>

        <h2 className="serif" style={{
          fontWeight: 700,
          fontSize: 'clamp(32px, 4.5vw, 56px)',
          lineHeight: 1.15,
          letterSpacing: '-0.025em',
          color: '#fff',
          marginBottom: 24,
        }}>
          Let&rsquo;s build something<br /><em style={{ fontStyle: 'italic', fontWeight: 500 }}>worth using.</em>
        </h2>

        <p style={{
          fontSize: 16,
          lineHeight: 1.6,
          color: 'rgba(214,224,255,.75)',
          maxWidth: '46ch',
          margin: '0 auto 32px',
        }}>
          Share what you&rsquo;re building, and I&rsquo;ll help shape the design direction with clarity and care.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 64 }}>
          <a href="mailto:sanjanalondhe81@gmail.com" className="footer-btn footer-btn-primary">
            Let&rsquo;s talk
          </a>
          <a href="/download/sanjana_londhe_resume.pdf" className="footer-btn footer-btn-secondary">
            View resume
          </a>
        </div>

        <div className="footer-cols">
          <FootCol title="Navigation" items={PAGES} />
          <FootCol title="Connect" items={CONNECT} />
          <FootCol title="Resources" items={RESOURCES} />
        </div>
      </div>

      <div className="footer-bottom">
        <div>© MMXXVI Sanjana Londhe. All rights reserved.</div>
        <div>Built with Claude Code, shipped with Vercel</div>
      </div>

      <style>{`
        .site-footer {
          background-color: var(--ink);
          background-image: linear-gradient(rgba(4, 10, 30, .55), rgba(4, 10, 30, .55)), url('/images/cta-primary-bg.jpg');
          background-size: cover;
          background-position: center;
          color: #fff;
          padding: 80px 32px 0;
          text-align: center;
        }
        .footer-inner {
          max-width: 720px;
          margin: 0 auto;
        }
        .footer-logo {
          font-size: 13px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(186,206,255,.65);
          margin-bottom: 32px;
        }
        .footer-btn {
          display: inline-flex;
          align-items: center;
          height: 44px;
          padding: 0 22px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 500;
        }
        .footer-btn-primary {
          background: #1E3A8A;
          color: #fff;
          box-shadow: inset 0 1px 1px rgba(255,255,255,.18), inset 0 -3px 6px rgba(0,0,0,.35);
        }
        .footer-btn-secondary {
          background: var(--canvas-2);
          color: var(--ink);
          box-shadow: inset 0 1px 1px rgba(255,255,255,.7), inset 0 -3px 6px rgba(0,0,0,.1);
        }
        .footer-cols {
          display: flex;
          justify-content: center;
          gap: 64px;
          flex-wrap: wrap;
          padding-bottom: 72px;
        }
        .foot-col-title {
          font-size: 10.5px;
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(186,206,255,.55);
          margin-bottom: 16px;
        }
        .foot-col-link {
          display: block;
          font-size: 14px;
          color: rgba(225,232,255,.82);
          text-decoration: underline;
          text-decoration-style: dashed;
          text-decoration-color: rgba(186,206,255,.35);
          text-underline-offset: 3px;
          padding: 5px 0;
          transition: color .15s ease;
        }
        .foot-col-link:hover { color: #fff; }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
          max-width: 1180px;
          margin: 0 auto;
          padding: 22px 0;
          border-top: 1px solid rgba(186,206,255,.18);
          font-family: var(--font-jetbrains-mono), monospace;
          font-size: 10.5px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(186,206,255,.5);
        }
        @media (max-width: 600px) {
          .footer-cols { gap: 36px; }
        }
      `}</style>
    </footer>
  )
}

function FootCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <div className="foot-col-title">{title}</div>
      {items.map(it => (
        <Link key={it.label} href={it.href} className="foot-col-link">
          {it.label}
        </Link>
      ))}
    </div>
  )
}
