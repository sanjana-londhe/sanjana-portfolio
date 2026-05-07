import AnimateIn from '@/components/ui/AnimateIn'

const principles = [
  {
    num:     '01',
    heading: 'Start with the problem, not the solution.',
    body:    "Before sketching anything, understand what people are actually trying to do — not what they say they want, but what's genuinely in their way.",
  },
  {
    num:     '02',
    heading: 'If in doubt, cut it out.',
    body:    "Every element on a screen costs the user attention. A design is finished not when there's nothing left to add, but when there's nothing left to remove.",
  },
  {
    num:     '03',
    heading: 'The best feedback comes from real use.',
    body:    'No amount of internal review replaces watching someone actually use the thing you built. Ship fast, learn faster.',
  },
  {
    num:     '04',
    heading: 'Design is a conversation, not a deliverable.',
    body:    'The Figma file is never the point. The point is shared understanding — between designers, engineers, and the people using the product.',
  },
]

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      style={{
        padding:      '88px 48px',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 14 }}>
          Work Philosophy
        </p>
        <h2 style={{ fontSize: 28, fontWeight: 400, letterSpacing: '-0.02em', marginBottom: 56 }}>
          How I work
        </h2>

        <div>
          {principles.map((p, i) => (
            <AnimateIn key={p.num} delay={i * 0.07}>
              <div
                style={{
                  display:             'grid',
                  gridTemplateColumns: '28px 1fr',
                  gap:                 '0 16px',
                  padding:             '20px 0',
                  borderTop:           '1px solid var(--border)',
                }}
              >
                <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-muted)', paddingTop: 3 }}>
                  {p.num}
                </span>
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.01em', marginBottom: 8 }}>
                    {p.heading}
                  </h3>
                  <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                    {p.body}
                  </p>
                </div>
              </div>
            </AnimateIn>
          ))}
          <div style={{ borderTop: '1px solid var(--border)' }} />
        </div>
      </div>
    </section>
  )
}
