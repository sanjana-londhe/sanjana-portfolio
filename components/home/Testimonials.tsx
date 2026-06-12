import { testimonials } from '@/content/testimonials'
import AnimateIn from '@/components/ui/AnimateIn'
import Mark from '@/components/ui/Mark'

const TESTIMONIAL_BG = ['var(--note-y)', 'var(--note-b)', 'var(--note-g)']
const TESTIMONIAL_ACCENT = ['var(--paint-r)', 'var(--paint-b)', 'var(--paint-g)']

export default function Testimonials() {
  return (
    <section id="testimonials" style={{ padding: '60px 0 0' }}>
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
          marginBottom: 0,
          flexWrap: 'wrap',
        }}>
          <h2 className="serif" style={{
            fontWeight: 400,
            fontSize: 'clamp(32px, 4.2vw, 58px)',
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
          }}>
            Some <Mark color="var(--paint-r)" rotate={1.5}><span style={{ color: 'var(--paper)' }}>kind words.</span></Mark>
          </h2>
          <p className="section-subtext" style={{
            fontSize: 14,
            lineHeight: 1.55,
            color: 'var(--mute)',
            maxWidth: '32ch',
            textAlign: 'right',
          }}>
            From people I&rsquo;ve shipped with: engineers, product folks, and founders.
          </p>
        </div>
      </div>

      <div style={{ padding: '0 32px', maxWidth: 1180, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28, paddingBottom: 60 }}>
        {testimonials.map((t, i) => (
          <AnimateIn key={i} delay={i * 0.08}>
            <div style={{
              position: 'relative',
              background: TESTIMONIAL_BG[i % TESTIMONIAL_BG.length],
              borderRadius: 4,
              padding: 'clamp(40px, 6vw, 64px)',
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(24px, 5vw, 56px)',
              boxShadow: '0 1px 0 rgba(255,255,255,.4) inset, 0 16px 32px -22px rgba(20,20,30,.2)',
            }}
            className="t-row"
            >
              <span aria-hidden className="serif" style={{
                fontSize: 'clamp(70px, 9vw, 120px)',
                lineHeight: 1,
                fontWeight: 700,
                color: TESTIMONIAL_ACCENT[i % TESTIMONIAL_ACCENT.length],
                flexShrink: 0,
                opacity: 0.9,
              }}>
                &#8220;
              </span>

              <div style={{ flex: 1, minWidth: 0 }}>
                <p className="serif" style={{
                  fontSize: 'clamp(18px, 2vw, 23px)',
                  lineHeight: 1.55,
                  letterSpacing: '-0.005em',
                  color: 'var(--ink)',
                  marginBottom: 24,
                }}>
                  {t.quote}
                </p>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                  <span style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: 'var(--ink)',
                  }}>
                    {t.name}
                  </span>
                  <span className="mono" style={{
                    fontSize: 10.5,
                    letterSpacing: '0.13em',
                    textTransform: 'uppercase',
                    color: 'rgba(22,22,27,.55)',
                  }}>
                    {t.title} &middot; {t.company}
                  </span>
                </div>
              </div>
            </div>
          </AnimateIn>
        ))}
      </div>

      <style>{`
        @media (max-width: 720px) {
          .t-row { flex-direction: column !important; align-items: flex-start !important; gap: 16px !important; }
          .section-subtext { text-align: left !important; }
        }
      `}</style>
    </section>
  )
}
