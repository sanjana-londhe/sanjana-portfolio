import AnimateIn from '@/components/ui/AnimateIn'

const PRINCIPLES = [
  {
    n: '01',
    title: 'Ask better questions.',
    body: 'Good design starts with understanding the problem.',
  },
  {
    n: '02',
    title: 'Learn by shipping.',
    body: 'I prefer real feedback over assumptions.',
  },
  {
    n: '03',
    title: 'Make it easy to explain.',
    body: 'If it\'s confusing to describe, it\'s probably confusing to use.',
  },
  {
    n: '04',
    title: 'Notice the small things.',
    body: 'The details are often what people remember.',
  },
]

export default function Philosophy() {
  return (
    <section id="philosophy" style={{
      padding: '40px 32px 80px',
      maxWidth: 1180,
      margin: '0 auto',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 32,
        marginBottom: 32,
        flexWrap: 'wrap',
      }}>
        <div style={{ maxWidth: '32ch' }}>
          <h2 className="serif" style={{
            fontWeight: 400,
            fontSize: 'clamp(36px, 4.4vw, 56px)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
          }}>
            How I like to <em style={{ fontStyle: 'normal', color: 'var(--paint-g)' }}>work.</em>
          </h2>
        </div>
        <p style={{
          fontSize: 14,
          lineHeight: 1.55,
          color: 'var(--mute)',
          maxWidth: '32ch',
          textAlign: 'right',
        }}>
          A few small things I&rsquo;ve picked up along the way. Less philosophy, more habits.
        </p>
      </div>

      <div className="divider" style={{ marginBottom: 40 }} />

      <div className="principles-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 24,
      }}>
        {PRINCIPLES.map((p, i) => (
          <AnimateIn key={p.n} delay={i * 0.07}>
          <div
            className="prin-card"
            style={{
              position: 'relative',
              background: '#FDFAF2',
              border: '1px solid var(--line-2)',
              padding: '32px 32px 32px 56px',
              overflow: 'hidden',
              boxShadow: '0 1px 0 rgba(255,255,255,.7) inset, 0 12px 28px -20px rgba(20,20,15,.14)',
              transition: 'transform .3s ease, box-shadow .3s ease',
            }}
          >
            {/* ruled lines */}
            <span aria-hidden style={{
              position: 'absolute', inset: 0,
              backgroundImage: 'linear-gradient(180deg, transparent 31px, rgba(43,121,194,.14) 32px, rgba(43,121,194,.14) 33px, transparent 33px)',
              backgroundSize: '100% 32px',
              pointerEvents: 'none',
            }} />
            {/* red margin line */}
            <span aria-hidden style={{
              position: 'absolute', top: 0, bottom: 0, left: 40,
              width: 1, background: 'rgba(225,76,76,.3)',
              pointerEvents: 'none',
            }} />

            {/* number */}
            <div className="mono" style={{
              fontSize: 10,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--paint-r)',
              marginBottom: 16,
              fontWeight: 600,
              position: 'relative',
            }}>
              ◆ {p.n}
            </div>

            {/* title */}
            <h3 className="serif" style={{
              fontWeight: 400,
              fontSize: 26,
              lineHeight: 1.15,
              letterSpacing: '-0.015em',
              color: 'var(--ink)',
              marginBottom: 10,
              position: 'relative',
            }}>
              {p.title}
            </h3>

            {/* body */}
            <p style={{
              fontSize: 14.5,
              lineHeight: 1.65,
              color: 'var(--mute)',
              position: 'relative',
            }}>
              {p.body}
            </p>
          </div>
          </AnimateIn>
        ))}
      </div>

      <style>{`
        .prin-card:hover { transform: translateY(-4px); box-shadow: 0 1px 0 rgba(255,255,255,.7) inset, 0 24px 40px -20px rgba(20,20,15,.22) !important; }
        @media (max-width: 880px) {
          .principles-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
