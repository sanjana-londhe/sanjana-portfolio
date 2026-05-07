const links = [
  { label: 'Work',      href: '/#work' },
  { label: 'About Me',  href: '/about' },
  { label: 'Interests', href: '/interests' },
  { label: 'Contact',   href: '/#contact' },
]

const socials = [
  { label: 'LinkedIn', href: '#' },
  { label: 'Dribbble', href: '#' },
  { label: 'Read.cv',  href: '#' },
]

export default function Footer() {
  return (
    <footer
      style={{
        borderTop:      '1px solid var(--border)',
        padding:        '32px 48px',
        display:        'flex',
        justifyContent: 'space-between',
        alignItems:     'center',
        flexWrap:       'wrap',
        gap:            16,
      }}
    >
      <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.02em' }}>
        Sanjana Londhe
      </span>

      <nav aria-label="Footer navigation">
        <ul style={{ display: 'flex', gap: 24, listStyle: 'none', padding: 0 }}>
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'none' }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ul style={{ display: 'flex', gap: 20, listStyle: 'none', padding: 0 }}>
        {socials.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'none' }}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <p style={{ fontSize: 12, color: 'var(--text-muted)', width: '100%', textAlign: 'center' }}>
        © 2026 Sanjana Londhe. Designed &amp; built with care.
      </p>
    </footer>
  )
}
