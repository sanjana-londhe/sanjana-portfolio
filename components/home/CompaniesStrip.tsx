import { companies } from '@/content/companies'

export default function CompaniesStrip() {
  return (
    <section
      style={{
        padding:      '48px',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p
          style={{
            fontSize:      11,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color:         'var(--text-muted)',
            marginBottom:  28,
          }}
        >
          Companies I&rsquo;ve worked with
        </p>
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 0 }}>
          {companies.map(({ name }, i) => (
            <span
              key={name}
              style={{
                fontSize:    14,
                fontWeight:  500,
                color:       'var(--border)',
                letterSpacing: '0.05em',
                padding:     '8px 28px',
                borderRight: i < companies.length - 1 ? '1px solid var(--border)' : 'none',
              }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
