import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Process — Sanjana Londhe',
  description: 'How a typical engagement runs, week-by-week.',
}

const WEEKS = [
  { week: 'Week 1',     job: 'Shadow the daily loop',          accent: 'var(--paint-r)' },
  { week: 'Week 2',     job: 'Flow diagram + cut-list',        accent: 'var(--paint-b)' },
  { week: 'Week 3',     job: 'Three directions, workshopped',  accent: 'var(--paint-g)' },
  { week: 'Week 4–5',   job: 'Prototype the first-open',       accent: 'var(--paint-r)' },
  { week: 'Week 6–7',   job: 'Iterate · test · refine',        accent: 'var(--paint-b)' },
  { week: 'Week 8–9',   job: 'Sequenced rollout',              accent: 'var(--paint-g)' },
  { week: 'Week 10',    job: 'Hand-off + follow-up loop',      accent: 'var(--paint-r)' },
  { week: 'Week 12',    job: 'Come back. Read the diff.',      accent: 'var(--paint-b)' },
]

const TAPE_SECTIONS = [
  {
    tape:  'RESEARCH',
    title: 'Sit with the people doing the work.',
    body:  'Most of the work is finding the question that lets the surface stay narrow. I sit with three or four people, watch them open the tools they actually open, and write up the loop as a single diagram. The diagram becomes the cut-list.',
  },
  {
    tape:  'IDEATION',
    title: 'Three directions, the thinnest version of each.',
    body:  'Sketched fast and shown loud. I bring all three to engineering. Cheaper to learn a direction is wrong over coffee than after a sprint. We converge on the one most honest about the constraints.',
  },
  {
    tape:  'ITERATION',
    title: 'Prototype the highest-traffic moment first.',
    body:  'The daily-home, the trace view, whatever a person opens first in the morning. I iterate on just that surface for a full week before touching the rest of the product. The patterns we learn there sequence everything else.',
  },
  {
    tape:  'SHIPPING',
    title: 'Sequenced rollout with the old surface alive.',
    body:  'Ship the home, then the drill-downs from it, in the order the team actually uses them. Keep the old surfaces alive until each new one absorbs its job. No big-bang launches.',
  },
  {
    tape:  'FOLLOW-UP',
    title: 'Come back at week twelve. Read the diff.',
    body:  'Two weeks after the engagement officially ends, I come back and sit with the team again. Read the diff between what we designed for and what people are actually doing. Update accordingly.',
  },
]

export default function ProcessPage() {
  return (
    <article>
      {/* ── HERO: spiral-bound notebook ── */}
      <section style={{
        padding: '60px 32px 40px',
        maxWidth: 1180, margin: '0 auto',
      }}>
        <SpiralNotebook>
          <h1 className="serif" style={{
            fontWeight: 400,
            fontSize: 'clamp(48px, 6.4vw, 84px)',
            lineHeight: 1.02,
            letterSpacing: '-0.025em',
            color: 'var(--ink)',
            maxWidth: '24ch',
          }}>
            How an engagement <em style={{ fontStyle: 'normal', color: 'var(--paint-r)' }}>actually runs.</em>
          </h1>
          <p style={{
            marginTop: 28,
            fontSize: 17, lineHeight: 1.65,
            color: 'var(--ink-2)',
            maxWidth: '54ch',
          }}>
            A typical engagement is twelve weeks, split into four jobs (research, ideation, iteration, shipping)
            with a two-week follow-up loop on the back end. The notebook below is what each week tends to look like.
          </p>
        </SpiralNotebook>
      </section>

      {/* ── 12-WEEK WALL CALENDAR ── */}
      <section style={{
        padding: '40px 32px 60px',
        maxWidth: 1180, margin: '0 auto',
      }}>
        <div className="wall-calendar" style={{
          background: '#FCFAF3',
          border: '1px solid var(--line-2)',
          padding: '36px 36px 32px',
          position: 'relative',
          boxShadow: '0 16px 30px -22px rgba(20,20,15,.22)',
        }}>
          {/* punch-hole + nail */}
          <span aria-hidden style={{
            position: 'absolute', top: -12, left: '50%',
            transform: 'translateX(-50%)',
            width: 18, height: 18, borderRadius: '50%',
            background: 'var(--paper)',
            border: '1px solid var(--line-2)',
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,.18)',
          }} />
          <span aria-hidden style={{
            position: 'absolute', top: -22, left: '50%',
            transform: 'translateX(-50%)',
            width: 8, height: 8, borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 30%, #C8C8C0, #5C5C50 80%)',
            boxShadow: '0 2px 3px rgba(0,0,0,.3)',
          }} />

          <div className="cal-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 0,
            border: '1px solid var(--line-2)',
          }}>
            {WEEKS.map((w, i) => (
              <div key={i} style={{
                padding: '22px 18px',
                borderRight: (i + 1) % 4 !== 0 ? '1px solid var(--line-2)' : 'none',
                borderBottom: i < 4 ? '1px solid var(--line-2)' : 'none',
                minHeight: 96,
                position: 'relative',
              }}>
                <div className="mono" style={{
                  fontSize: 10, letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--mute)',
                  marginBottom: 8,
                }}>
                  {w.week}
                </div>
                <div className="serif" style={{
                  fontSize: 17, lineHeight: 1.2,
                  letterSpacing: '-0.005em',
                  color: 'var(--ink)',
                  fontStyle: 'normal',
                }}>
                  {w.job}
                </div>
                {/* hand-drawn X mark on completed weeks (decorative) */}
                {i < 3 && (
                  <span aria-hidden style={{
                    position: 'absolute', top: 14, right: 14,
                    fontFamily: 'var(--font-serif), sans-serif',
                    fontStyle: 'normal',
                    fontSize: 22,
                    color: w.accent,
                    opacity: 0.55,
                    transform: 'rotate(-12deg)',
                    lineHeight: 1,
                  }}>×</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TAPE-LABEL SECTIONS ── */}
      <section style={{
        padding: '60px 32px 60px',
        maxWidth: 1180, margin: '0 auto',
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 80,
        }}>
          {TAPE_SECTIONS.map((s, i) => (
            <div key={s.tape} style={{
              position: 'relative',
              display: 'grid',
              gridTemplateColumns: i % 2 === 0 ? '1fr 1.4fr' : '1.4fr 1fr',
              gap: 56,
              alignItems: 'start',
            }} className="tape-row">
              <MaskingTape label={s.tape} side={i % 2 === 0 ? 'left' : 'right'} index={i} />
              <div style={{
                gridColumn: i % 2 === 0 ? '2' : '1',
                gridRow: '1',
              }}>
                <h2 className="serif" style={{
                  fontWeight: 400,
                  fontSize: 'clamp(28px, 3.5vw, 44px)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  color: 'var(--ink)',
                  marginBottom: 18,
                  maxWidth: '20ch',
                }}>
                  {s.title}
                </h2>
                <p style={{
                  fontSize: 16, lineHeight: 1.65,
                  color: 'var(--ink-2)',
                  maxWidth: '60ch',
                }}>
                  {s.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TRACING-PAPER OVERLAY card ── */}
      <section style={{
        padding: '40px 32px 100px',
        maxWidth: 1180, margin: '0 auto',
      }}>
        <TracingPaperCard />
      </section>


      <style>{`
        @media (max-width: 880px) {
          .cal-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .cal-grid > div { border-right: 1px solid var(--line-2) !important; border-bottom: 1px solid var(--line-2) !important; }
          .cal-grid > div:nth-child(2n) { border-right: none !important; }
          .tape-row { grid-template-columns: 1fr !important; gap: 20px !important; }
          .tape-row > div:last-child { grid-column: 1 !important; }
        }
      `}</style>
    </article>
  )
}

/* ─── SPIRAL-BOUND NOTEBOOK ─── */
function SpiralNotebook({ children }: { children: React.ReactNode }) {
  // 20 spiral rings
  const rings = Array.from({ length: 20 })
  return (
    <div style={{
      position: 'relative',
      paddingLeft: 56,
    }}>
      {/* spiral binding strip */}
      <div aria-hidden style={{
        position: 'absolute',
        top: 0, left: 8, bottom: 0,
        width: 38,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-around',
        alignItems: 'center',
        zIndex: 3,
      }}>
        {rings.map((_, i) => (
          <span key={i} style={{
            width: 30, height: 12, borderRadius: '50%',
            background: 'radial-gradient(ellipse at 30% 30%, #E0DCCF, #8A8580 80%)',
            border: '1px solid rgba(20,20,15,.4)',
            boxShadow: '0 1px 2px rgba(0,0,0,.25)',
          }} />
        ))}
      </div>

      {/* the page */}
      <div style={{
        position: 'relative',
        background: 'linear-gradient(180deg, #FCFAF3 0%, #F7F2E5 100%)',
        border: '1px solid var(--line-2)',
        borderLeft: '1px dashed rgba(20,20,15,.25)',
        padding: '56px 56px 72px',
        boxShadow: '0 20px 40px -28px rgba(20,20,15,.22)',
        /* ruled lines */
        backgroundImage:
          'linear-gradient(180deg, transparent 31px, rgba(43,121,194,.18) 32px, rgba(43,121,194,.18) 33px, transparent 33px)',
        backgroundSize: '100% 32px',
      }}>
        {/* margin line */}
        <span aria-hidden style={{
          position: 'absolute', left: 78, top: 0, bottom: 0,
          width: 1,
          background: 'rgba(225,76,76,.4)',
        }} />
        {/* punch holes peeking from the left */}
        {[80, 180, 280, 380].map(top => (
          <span key={top} aria-hidden style={{
            position: 'absolute', left: 14, top,
            width: 12, height: 12, borderRadius: '50%',
            background: 'var(--paper)',
            border: '1px solid var(--line-2)',
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,.2)',
          }} />
        ))}
        <div style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  )
}

/* ─── MASKING TAPE LABEL ─── */
function MaskingTape({ label, side, index }: { label: string; side: 'left' | 'right'; index: number }) {
  const tilt = index % 2 === 0 ? -3 : 2
  return (
    <div style={{
      gridColumn: side === 'left' ? '1' : '2',
      gridRow: '1',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      alignItems: side === 'left' ? 'flex-start' : 'flex-end',
      paddingTop: 12,
    }}>
      <div style={{
        position: 'relative',
        padding: '14px 28px',
        background: 'rgba(244,236,216,.85)',
        border: '1px dashed rgba(20,20,15,.18)',
        transform: `rotate(${tilt}deg)`,
        boxShadow: '0 4px 8px -4px rgba(0,0,0,.18)',
        /* faux fiber texture */
        backgroundImage: 'repeating-linear-gradient(180deg, rgba(20,20,15,.05) 0 .5px, transparent .5px 4px)',
      }}>
        <span className="mono" style={{
          fontSize: 14,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'var(--ink)',
          fontWeight: 600,
        }}>
          {label}
        </span>
      </div>
      <div className="mono" style={{
        fontSize: 10.5,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: 'var(--mute)',
      }}>
        {String(index + 1).padStart(2, '0')} of {`05`}
      </div>
    </div>
  )
}

/* ─── TRACING-PAPER OVERLAY CARD ─── */
function TracingPaperCard() {
  return (
    <div style={{
      position: 'relative',
      maxWidth: 720,
      margin: '0 auto',
    }}>
      <div className="eyebrow" style={{ marginBottom: 18, justifyContent: 'center', display: 'flex' }}>◆ iterations · stacked vellum</div>
      {/* stack of 3 semi-transparent vellum sheets */}
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          position: i === 0 ? 'relative' : 'absolute',
          top: i === 0 ? 0 : 18 + i * 14,
          left: i === 0 ? 0 : 22 + i * 18,
          right: i === 0 ? 0 : 'auto',
          width: i === 0 ? '100%' : 'calc(100% - 80px)',
          background: i === 2
            ? 'rgba(252,250,243,.96)'
            : i === 1
            ? 'rgba(252,250,243,.82)'
            : 'rgba(252,250,243,.62)',
          backdropFilter: 'blur(.5px)',
          border: '1px solid rgba(20,20,15,.18)',
          padding: '36px 36px 32px',
          boxShadow: '0 8px 16px -10px rgba(20,20,15,.2)',
          transform: `rotate(${(i - 1) * 1.2}deg)`,
        }}>
          {i === 0 && (
            <>
              <div className="serif" style={{
                fontStyle: 'normal',
                fontSize: 22, lineHeight: 1.3,
                color: 'var(--ink)',
                marginBottom: 14,
              }}>
                Iteration 3: the trace timeline collapses by default and expands on hover.
              </div>
              <p style={{
                fontSize: 14, color: 'var(--mute)',
                lineHeight: 1.6,
              }}>
                You can see iterations 1 and 2 stacked underneath. Every iteration is a vellum sheet, the previous decisions still readable through the new one. Nothing gets thrown away.
              </p>
              <div className="mono" style={{
                marginTop: 18,
                fontSize: 10.5,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--paint-r)',
              }}>
                ◆ iteration 03 — current
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  )
}
