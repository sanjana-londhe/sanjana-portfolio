import { testimonials } from '@/content/testimonials'
import AnimateIn from '@/components/ui/AnimateIn'

const CARD_ACCENTS = ['var(--paint-r)', 'var(--paint-g)', 'var(--paint-b)']

export default function Testimonials() {
  return (
    <section id="testimonials" style={{ padding: '60px 0 120px' }}>
      <div style={{
        padding: '0 32px',
        maxWidth: 1180,
        margin: '0 auto 48px',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 32,
          marginBottom: 32,
          flexWrap: 'wrap',
        }}>
          <h2 className="serif" style={{
            fontWeight: 400,
            fontSize: 'clamp(40px, 5vw, 68px)',
            lineHeight: 1.02,
            letterSpacing: '-0.025em',
          }}>
            Some <em style={{ fontStyle: 'normal', color: 'var(--paint-r)' }}>kind words.</em>
          </h2>
          <p style={{
            fontSize: 14,
            lineHeight: 1.55,
            color: 'var(--mute)',
            maxWidth: '32ch',
            textAlign: 'right',
          }}>
            From people I&rsquo;ve shipped with: engineers, product folks, and founders.
          </p>
        </div>
        <div className="divider" />
      </div>

      <div style={{
        padding: '0 32px',
        maxWidth: 1180,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 24,
      }} className="t-grid">
        {testimonials.map((t, i) => (
          <AnimateIn key={i} delay={i * 0.07} className="t-card-wrap">
          <div
            className="t-card"
            style={{
              '--accent': CARD_ACCENTS[i],
              position: 'relative',
              overflow: 'hidden',
              height: '100%',
              background: 'linear-gradient(180deg, var(--porcelain) 0%, #EFE9DC 100%)',
              border: '1px solid var(--line-2)',
              borderTop: `3px solid ${CARD_ACCENTS[i]}`,
              borderRadius: 4,
              padding: '36px 32px 28px',
              boxSizing: 'border-box',
              boxShadow: '0 1px 0 rgba(255,255,255,.9) inset, 0 18px 40px -28px rgba(20,20,15,.18)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 28,
            } as React.CSSProperties}
          >
            {/* oversized decorative quote mark — animates in on hover */}
            <span className="t-bigquote" aria-hidden>&#8220;</span>

            <p style={{
              fontFamily: 'var(--font-inter), sans-serif',
              fontStyle: 'italic',
              fontSize: 16,
              lineHeight: 1.6,
              color: 'var(--ink)',
              position: 'relative',
              zIndex: 1,
            }}>
              &ldquo;{t.quote}&rdquo;
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3, position: 'relative', zIndex: 1 }}>
              <span className="mono t-name" style={{
                fontSize: 11,
                letterSpacing: '0.13em',
                textTransform: 'uppercase',
                color: 'var(--ink)',
                fontWeight: 500,
                transition: 'color .25s ease',
              }}>
                {t.name}
              </span>
              <span className="mono" style={{
                fontSize: 10,
                letterSpacing: '0.11em',
                textTransform: 'uppercase',
                color: 'var(--mute)',
              }}>
                {t.title} &middot; {t.company}
              </span>
            </div>
          </div>
          </AnimateIn>
        ))}
      </div>

      <style>{`
        .t-card-wrap {
          height: 100%;
        }
        .t-card {
          transition: transform .3s ease, box-shadow .3s ease;
        }
        .t-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 32px 52px -24px rgba(20,20,15,.26);
        }
        .t-bigquote {
          position: absolute;
          top: -24px;
          right: 18px;
          font-size: 150px;
          line-height: 1;
          font-family: var(--font-boldonse), 'Boldonse', sans-serif;
          color: var(--accent);
          opacity: 0;
          transform: translateY(12px) scale(.88);
          transition: opacity .4s ease, transform .4s ease;
          pointer-events: none;
          user-select: none;
          z-index: 0;
        }
        .t-card:hover .t-bigquote {
          opacity: .13;
          transform: translateY(0) scale(1);
        }
        .t-card:hover .t-name {
          color: var(--accent) !important;
        }
        @media (max-width: 900px) {
          .t-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
