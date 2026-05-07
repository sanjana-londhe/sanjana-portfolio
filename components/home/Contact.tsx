const socials = ['LinkedIn', 'Dribbble', 'Read.cv']

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding:      '88px 48px',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          style={{
            background:   'var(--bg-secondary)',
            border:       '1px solid var(--border)',
            borderRadius: 10,
            padding:      '48px',
            maxWidth:     560,
          }}
        >
          <h2 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 12 }}>
            Let&rsquo;s work together.
          </h2>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 28 }}>
            Open to full-time roles, freelance projects, and good conversations. Drop me a line and I&rsquo;ll get back within a day.
          </p>
          <a
            href="mailto:sanjana@example.com"
            style={{
              display:        'inline-block',
              background:     'var(--black)',
              color:          '#fff',
              textDecoration: 'none',
              fontSize:       13,
              fontWeight:     500,
              padding:        '9px 20px',
              borderRadius:   7,
              marginBottom:   20,
            }}
          >
            Say hello →
          </a>
          <div style={{ display: 'flex', gap: 20 }}>
            {socials.map(s => (
              <a key={s} href="#" style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'none' }}>
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
