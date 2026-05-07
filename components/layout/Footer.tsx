import { BoxCorners, DividerWithCorners } from '@/components/ui/Corners'

const socials = [
  {
    label: 'LinkedIn', href: '#',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: 'Dribbble', href: '#',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>
      </svg>
    ),
  },
  {
    label: 'X', href: '#',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: 'Read.cv', href: '#',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer style={{ padding: '48px 32px 48px' }}>
      <div style={{ position: 'relative', border: '1px solid var(--border)' }}>
        <BoxCorners />

        {/* ── Let's work together ── */}
        <div style={{
          display:        'grid',
          gridTemplateColumns: '1fr auto',
          alignItems:     'center',
          gap:            40,
          padding:        '40px 32px',
        }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 10 }}>
              Let&rsquo;s work together.
            </h2>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 420 }}>
              Open to full-time roles and select freelance engagements. Drop me a line — I reply to everything within a day.
            </p>
          </div>
          <a
            href="mailto:sanjana@example.com"
            style={{
              display:        'inline-block',
              background:     'var(--black)',
              color:          '#fff',
              textDecoration: 'none',
              fontSize:       13,
              fontWeight:     500,
              padding:        '10px 24px',
              borderRadius:   7,
              whiteSpace:     'nowrap',
            }}
          >
            Say hello →
          </a>
        </div>

        <DividerWithCorners />

        {/* ── Social icons ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '20px 32px' }}>
          {socials.map(s => (
            <a key={s.label} href={s.href} aria-label={s.label}
              style={{ color: 'var(--text-secondary)', display: 'flex', transition: 'color 0.15s' }}>
              {s.icon}
            </a>
          ))}
        </div>

        <DividerWithCorners />

        {/* ── Legal ── */}
        <div style={{ display: 'flex', gap: 24, padding: '14px 32px' }}>
          {['Available for hire', 'Mumbai, India', 'Open to remote'].map(t => (
            <span key={t} style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text-muted)' }}>
              {t}
            </span>
          ))}
        </div>

        <DividerWithCorners />

        {/* ── Copyright ── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 32px' }}>
          <span style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text-muted)' }}>
            © 2026 Sanjana Londhe
          </span>
          <span style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text-muted)' }}>
            Designed &amp; built with care
          </span>
        </div>

      </div>
    </footer>
  )
}
