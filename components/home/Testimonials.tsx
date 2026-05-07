import { testimonials } from '@/content/testimonials'
import AnimateIn from '@/components/ui/AnimateIn'

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      style={{
        padding:      '88px 48px',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 14 }}>
          Testimonials
        </p>
        <h2 style={{ fontSize: 28, fontWeight: 400, letterSpacing: '-0.02em', marginBottom: 56 }}>
          What people say
        </h2>

        <div>
          {testimonials.map((t, i) => (
            <AnimateIn key={t.name} delay={i * 0.07}>
              <div
                style={{
                  padding:     '24px 0',
                  borderTop:   '1px solid var(--border)',
                }}
              >
                <p
                  style={{
                    fontSize:     14,
                    fontStyle:    'italic',
                    color:        'var(--text-secondary)',
                    lineHeight:   1.75,
                    marginBottom: 12,
                  }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{t.name}</strong>
                  {' · '}{t.title}, {t.company}
                </p>
              </div>
            </AnimateIn>
          ))}
          <div style={{ borderTop: '1px solid var(--border)' }} />
        </div>
      </div>
    </section>
  )
}
