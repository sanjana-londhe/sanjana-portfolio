import Link from 'next/link'

const NAVIGATE = [
  { label: 'Work',  href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Now',   href: '/now' },
]

const SOCIAL = [
  { label: 'LinkedIn',    href: 'https://www.linkedin.com/in/sanjanalondhe/' },
  { label: 'Twitter / X', href: 'https://x.com/Sanjana_Londhe' },
  { label: 'GitHub',      href: 'https://github.com/sanjana-londhe' },
]

const RESOURCES = [
  { label: 'Résumé.pdf', href: '/resume.pdf' },
  { label: 'Email me',   href: 'mailto:sanjanalondhe81@gmail.com' },
]

export default function Footer() {
  return (
    <footer
      id="contact"
      style={{
        background: 'var(--canvas-2)',
        borderTop: '1px solid var(--line-2)',
        padding: '64px 56px 32px',
      }}
    >
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
        gap: 48,
        alignItems: 'start',
      }}
      className="foot-grid">
        <div>
          <Link href="/" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            fontFamily: 'var(--font-serif), sans-serif',
            fontSize: 28,
            letterSpacing: '-0.01em',
            marginBottom: 16,
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%',
              background: 'var(--paint-r)',
              display: 'inline-block',
              flexShrink: 0,
            }} />
            Sanjana
          </Link>
          <a href="mailto:sanjanalondhe81@gmail.com" className="cta-pill" style={{ background: 'var(--ink)', color: 'var(--paper)', borderColor: 'var(--ink)' }}>
            Contact me
          </a>
        </div>

        <FootCol title="Navigate"  items={NAVIGATE} />
        <FootCol title="Elsewhere" items={SOCIAL} />
        <FootCol title="Resources" items={RESOURCES} />
      </div>

      <div style={{
        marginTop: 56,
        paddingTop: 22,
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 14,
        fontFamily: 'var(--font-jetbrains-mono), monospace',
        fontSize: 10.5,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: 'var(--mute-2)',
      }}>
        <div>Built with Claude Code, shipped with Vercel</div>
        <div>© MMXXVI Sanjana Londhe</div>
      </div>

      <style>{`
        @media (max-width: 880px) {
          .foot-grid { grid-template-columns: 1fr 1fr !important; gap: 36px !important; }
          .foot-grid > div:first-child { grid-column: 1 / -1; }
        }
        @media (max-width: 540px) {
          .foot-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}

function FootCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="mono" style={{
        fontSize: 10.5,
        fontWeight: 500,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: 'var(--mute-2)',
        marginBottom: 18,
      }}>
        {title}
      </h4>
      {items.map(it => (
        <Link key={it.label} href={it.href} style={{
          display: 'block',
          fontSize: 14.5,
          color: 'var(--ink-2)',
          padding: '8px 0',
          transition: 'color .15s ease, padding .15s ease',
        }}>
          {it.label}
        </Link>
      ))}
    </div>
  )
}
