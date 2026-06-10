import Link from 'next/link'

const SOCIAL = [
  { label: 'LinkedIn',    href: 'https://www.linkedin.com/in/sanjanalondhe/' },
  { label: 'Twitter / X', href: 'https://x.com/Sanjana_Londhe' },
  { label: 'GitHub',      href: 'https://github.com/sanjana-londhe' },
]

const BITS = [
  { label: 'Work',         href: '/#work' },
  { label: 'Now',          href: '/now' },
  { label: 'Résumé.pdf',   href: '/resume.pdf' },
]

export default function Footer() {
  return (
    <footer
      id="contact"
      style={{
        background: 'var(--slate)',
        color: '#E8E2D0',
        padding: '120px 32px 36px',
        marginTop: 60,
        position: 'relative',
      }}
    >
      <div style={{
        maxWidth: 1180,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr 1fr',
        gap: 60,
        alignItems: 'start',
      }}
      className="foot-grid">
        <div>
          <h3 className="serif" style={{
            fontSize: 'clamp(36px, 4.4vw, 56px)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            color: '#F4EDDB',
            marginTop: 0, marginBottom: 22,
            maxWidth: '22ch',
            fontWeight: 400,
          }}>
            If you&rsquo;ve made it this far, we should <em style={{ fontStyle: 'normal', color: 'var(--paint-r)' }}>talk.</em>
          </h3>
          <p style={{
            fontSize: 15, lineHeight: 1.75,
            color: 'rgba(255,255,255,.65)',
            maxWidth: '40ch',
          }}>
            Tell me about your project or the challenge keeping you up at night. Say hello — I&rsquo;ll be in touch soon.
          </p>
          <a href="mailto:sanjanalondhe81@gmail.com" className="cta-pill" style={{ marginTop: 28, background: '#F4EDDB', color: 'var(--ink)', borderColor: '#F4EDDB' }}>
            Contact me
          </a>
        </div>

        <FootCol title="Elsewhere" items={SOCIAL} />
        <FootCol title="The bits"  items={BITS} />
      </div>

      <div style={{
        marginTop: 80,
        paddingTop: 24,
        borderTop: '1px solid rgba(255,255,255,.1)',
        maxWidth: 1180,
        marginLeft: 'auto',
        marginRight: 'auto',
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 14,
        fontFamily: 'var(--font-jetbrains-mono), monospace',
        fontSize: 10.5,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: 'rgba(255,255,255,.35)',
      }}>
        <div>Made with coffee and music. Bangalore, India.</div>
        <div>© MMXXVI Sanjana Londhe</div>
      </div>

      <style>{`
        @media (max-width: 880px) {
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
        color: 'rgba(255,255,255,.45)',
        marginBottom: 18,
        paddingBottom: 12,
        borderBottom: '1px solid rgba(255,255,255,.12)',
      }}>
        {title}
      </h4>
      {items.map(it => (
        <Link key={it.label} href={it.href} style={{
          display: 'block',
          fontSize: 14.5,
          color: 'rgba(255,255,255,.78)',
          padding: '8px 0',
          transition: 'color .15s ease, padding .15s ease',
        }}>
          {it.label}
        </Link>
      ))}
    </div>
  )
}
