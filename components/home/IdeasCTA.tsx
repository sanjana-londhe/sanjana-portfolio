import Mark from '@/components/ui/Mark'

const CONCEPTS = [
  { title: 'Summary',       year: '2026', video: '/videos/things/summary.mov' },
  { title: 'Concept one',   year: '2026', video: '/videos/things/thing-1.mp4' },
  { title: 'Concept two',   year: '2026', video: '/videos/things/thing-2.mp4' },
  { title: 'Concept three', year: '2025', video: '/videos/things/thing-3.mp4' },
  { title: 'Concept four',  year: '2025', video: '/videos/things/thing-4.mp4' },
  { title: 'Concept five',  year: '2025', video: '/videos/things/thing-5.mp4' },
  { title: 'Concept six',   year: '2025', video: '/videos/things/thing-6.mp4' },
  { title: 'Concept seven', year: '2025', video: '/videos/things/thing-7.mp4' },
]

export default function IdeasCTA() {
  return (
    <section style={{
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--canvas-2)',
      padding: '90px 0 80px',
    }}>
      <div style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: 1180,
        margin: '0 auto',
        padding: '0 32px',
      }}>
        <div style={{
          border: '1px solid var(--line)',
          background: 'var(--porcelain)',
          overflow: 'hidden',
        }}>
          <div style={{
            textAlign: 'center',
            padding: '56px 32px 40px',
          }}>
            <h2 className="serif" style={{
              fontWeight: 400,
              fontSize: 'clamp(32px, 4.2vw, 58px)',
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: 'var(--ink)',
              marginBottom: 18,
            }}>
              Your <Mark color="var(--paint-b)" rotate={1.5}><span style={{ color: 'var(--paper)' }}>ideas</span></Mark> deserve to be seen.
            </h2>
            <p style={{
              fontSize: 17,
              color: 'var(--mute)',
              maxWidth: '40ch',
              margin: '0 auto 36px',
            }}>
              Tell me about your project or ideas. Say hello and I&rsquo;ll be in touch soon.
            </p>
            <a href="mailto:sanjanalondhe81@gmail.com" className="cta-pill" style={{
              fontSize: 13,
              padding: '15px 32px',
            }}>
              Start creating
            </a>
          </div>

          {/* ── CONCEPTS CAROUSEL ── */}
          <div style={{
            overflow: 'hidden',
            borderTop: '1px solid var(--line)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 3%, black 97%, transparent)',
            maskImage: 'linear-gradient(to right, transparent, black 3%, black 97%, transparent)',
          }}>
            <div className="concepts-track" style={{ display: 'flex', gap: 20, width: 'max-content', padding: '24px 32px' }}>
              {[...CONCEPTS, ...CONCEPTS].map((c, i) => (
                <div key={i} className="concept-card" style={{ width: 'clamp(140px, 18vw, 200px)', flexShrink: 0, border: '1px solid var(--line)', background: 'var(--canvas-2)' }}>
                  <div style={{ width: '100%', overflow: 'hidden', background: 'var(--canvas)', padding: 12 }}>
                    <video
                      src={c.video}
                      muted
                      loop
                      autoPlay
                      playsInline
                      style={{ width: '100%', height: 'auto', display: 'block' }}
                    />
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderTop: '1px solid var(--line)',
                    padding: '10px 14px',
                  }}>
                    <span className="mono" style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink)' }}>
                      {c.title}
                    </span>
                    <span className="mono" style={{ fontSize: 10, letterSpacing: '0.1em', color: 'var(--mute)' }}>
                      {c.year}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scroll-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 10px)); }
        }
        .concepts-track { animation: scroll-left 48s linear infinite; }
        .concepts-track:hover { animation-play-state: paused; }
      `}</style>
    </section>
  )
}
