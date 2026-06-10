import Image from 'next/image'
import LetterReveal from '@/components/ui/LetterReveal'
import AnimateIn from '@/components/ui/AnimateIn'

export default function Hero() {
  return (
    <section style={{
      padding: '60px 32px 50px',
      maxWidth: 1180,
      margin: '0 auto',
    }}>
      <div className="canvas" style={{
        position: 'relative',
        background: 'linear-gradient(180deg, var(--canvas) 0%, var(--canvas-2) 100%)',
        border: '1px solid var(--line-2)',
        borderRadius: 2,
        padding: '80px 88px 90px',
        minHeight: 520,
        boxShadow:
          '0 1px 0 rgba(255,255,255,.7) inset, 0 0 0 1px rgba(255,255,255,.5) inset, 0 20px 50px -28px rgba(20,20,15,.18)',
      }}>
        <span aria-hidden style={{
          position: 'absolute',
          top: 22, left: 22,
          width: 6, height: 6,
          borderRadius: '50%',
          background: 'var(--paint-r)',
          boxShadow: '0 1px 2px rgba(0,0,0,.2)',
        }} />
        <span aria-hidden style={{
          position: 'absolute',
          bottom: 18, right: 18,
          width: 10, height: 10,
          borderRight: '1px solid var(--mute-2)',
          borderBottom: '1px solid var(--mute-2)',
        }} />

        <div className="canvas-grid" style={{
          display: 'grid',
          gridTemplateColumns: '240px 1fr',
          gap: 64,
          alignItems: 'start',
        }}>
          <div style={{ width: 240, position: 'relative' }} aria-label="Illustration of Sanjana">
            <Image
              src="/images/open-peeps-bust.png"
              alt="Sanjana — illustrated bust"
              width={480}
              height={580}
              priority
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
            <span className="mono" style={{
              position: 'absolute',
              left: 0, bottom: -26,
              fontSize: 10,
              letterSpacing: '0.18em',
              color: 'var(--mute-2)',
            }}>S.L.</span>
          </div>

          <div>
            <h1 className="serif" style={{
              fontWeight: 400,
              fontSize: 'clamp(48px, 6.4vw, 84px)',
              lineHeight: 1,
              letterSpacing: '-0.025em',
              maxWidth: '24ch',
            }}>
              <LetterReveal text="Hi, I’m Sanjana" highlight="Sanjana" />
            </h1>
            <AnimateIn delay={1}>
              <p style={{
                marginTop: 24,
                fontSize: 15.5,
                lineHeight: 1.7,
                color: 'var(--ink-2)',
                maxWidth: '50ch',
              }}>
                Product Designer II at <b style={{ color: 'var(--ink)', fontWeight: 500 }}>FutureAGI</b>, with 4+ years of experience designing AI, fintech, and consumer products. Previously at FlyFin AI, Rigi, and The Good Glamm Group.
              </p>
            </AnimateIn>
            <AnimateIn delay={1.15}>
              <p style={{
                marginTop: 16,
                fontSize: 15.5,
                lineHeight: 1.7,
                color: 'var(--ink-2)',
                maxWidth: '50ch',
              }}>
                I&rsquo;m excited by teams building AI-first products, developer platforms, and systems where design can influence both product direction and business outcomes.
              </p>
            </AnimateIn>
            <AnimateIn delay={1.4}>
              <div style={{
                marginTop: 36,
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                flexWrap: 'wrap',
              }}>
                <a href="/resume.pdf" className="cta-pill" style={{ background: 'var(--ink)', color: 'var(--paper)' }}>View my resume</a>
                <a href="#work" className="mono" style={{
                  fontSize: 11,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--mute)',
                }}>See the work</a>
              </div>
            </AnimateIn>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .canvas { padding: 56px 36px 70px !important; }
          .canvas-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .canvas-grid > div:first-child { width: 200px !important; margin: 0 auto !important; }
        }
      `}</style>
    </section>
  )
}
