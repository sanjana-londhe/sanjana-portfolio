import Image from 'next/image'
import Highlight from '@/components/ui/Mark'
import { RulerTicks } from '@/components/ui/Stationery'

function Pill({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span className="mono" style={{
      display: 'inline-flex',
      alignItems: 'center',
      background: color,
      color: 'var(--paper)',
      padding: '4px 14px',
      borderRadius: 999,
      fontSize: '0.62em',
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      verticalAlign: 'middle',
      transform: 'translateY(-0.1em)',
    }}>
      {children}
    </span>
  )
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="mono" style={{
      display: 'inline-block',
      background: '#EDE7FF',
      border: '1px solid #D9CCFF',
      color: '#6E3FF3',
      padding: '1px 8px',
      borderRadius: 4,
      fontSize: '0.8em',
      fontWeight: 600,
      verticalAlign: 'middle',
    }}>
      {children}
    </span>
  )
}

export default function IntroStatement() {
  return (
    <section style={{
      padding: '60px 32px 50px',
      maxWidth: 1180,
      margin: '0 auto',
    }}>
      <div className="intro-grid" style={{
        display: 'grid',
        gridTemplateColumns: '1.15fr 0.85fr',
        gap: 64,
        alignItems: 'center',
      }}>
        <div>
          <h1 style={{
            fontWeight: 400,
            fontSize: 'clamp(32px, 4.2vw, 58px)',
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
            color: 'var(--ink)',
            marginBottom: 28,
          }}>
            Hi, I&rsquo;m{' '}
            <Highlight color="var(--paint-r)" rotate={-1.5}>
              <span style={{ color: 'var(--paper)' }}>Sanjana</span>
            </Highlight>
          </h1>

          <p style={{
            fontWeight: 500,
            fontSize: 'clamp(16px, 1.6vw, 18px)',
            lineHeight: 1.6,
            letterSpacing: '-0.01em',
            color: 'var(--ink-2)',
            marginBottom: 22,
          }}>
            <Pill color="var(--paint-b)">Product Designer II</Pill> at FutureAGI, with{' '}
            <Tag>4+ years</Tag> of experience designing{' '}
            <Highlight color="var(--note-y)" rotate={-1}>AI, fintech, and consumer products</Highlight>.
            Previously at FlyFin AI, Rigi, and The Good Glamm Group.
          </p>

          <p style={{
            fontWeight: 500,
            fontSize: 'clamp(16px, 1.6vw, 18px)',
            lineHeight: 1.6,
            letterSpacing: '-0.01em',
            color: 'var(--ink-2)',
            marginBottom: 36,
          }}>
            I&rsquo;m excited by teams building AI-first products, developer platforms, and systems where design can
            influence both product direction and business outcomes.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <a href="#work" className="cta-pill">
              See my work
            </a>
            <a href="/download/sanjana_londhe_resume.pdf" className="cta-pill secondary">
              View resume
            </a>
          </div>
        </div>

        <div className="intro-board" style={{
          position: 'relative',
          background: 'linear-gradient(180deg, var(--canvas) 0%, var(--canvas-2) 100%)',
          border: '1px solid var(--line-2)',
          borderRadius: 2,
          padding: '36px 32px 28px',
          boxShadow: '0 1px 0 rgba(255,255,255,.9) inset, 0 0 0 1px rgba(255,255,255,.6) inset, 0 2px 4px rgba(20,20,30,.04), 0 32px 64px -28px rgba(20,20,30,.28)',
        }}>
          <RulerTicks />
          {/* pushpin */}
          <span aria-hidden style={{
            position: 'absolute', top: -8, left: 28,
            width: 14, height: 14, borderRadius: '50%',
            background: 'var(--paint-r)',
            boxShadow: '0 2px 4px rgba(0,0,0,.25)',
          }} />
          <Image
            src="/images/open-peeps-bust.png"
            alt="Sanjana — illustrated bust"
            width={480}
            height={580}
            priority
            style={{ width: '85%', height: 'auto', display: 'block', margin: '0 auto', transform: 'scaleX(-1)' }}
          />
          <span className="mono" style={{
            position: 'absolute',
            left: 32, bottom: 12,
            fontSize: 10,
            letterSpacing: '0.18em',
            color: 'var(--mute-2)',
          }}>S.L.</span>
          <span aria-hidden style={{
            position: 'absolute',
            bottom: 12, right: 18,
            width: 10, height: 10,
            borderRight: '1px solid var(--mute-2)',
            borderBottom: '1px solid var(--mute-2)',
          }} />
        </div>
      </div>

      <style>{`
        @media (max-width: 880px) {
          .intro-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .intro-board { max-width: 360px; margin: 0 auto; }
        }
      `}</style>
    </section>
  )
}
