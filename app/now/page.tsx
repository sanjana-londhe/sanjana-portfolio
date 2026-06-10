import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Now — Sanjana Londhe',
  description: 'What I’m doing this month.',
}

const NOW = new Date()
const MONTH = NOW.toLocaleString('en-US', { month: 'long' }).toUpperCase()
const YEAR = NOW.getFullYear()

const TODOS = [
  { text: 'Creating and iterating on my website',          done: true,  accent: 'var(--paint-g)' },
  { text: 'Reading my next book',                          done: true,  accent: 'var(--paint-g)' },
  { text: 'Mixing bowls, finding healthy recipes on reels', done: true,  accent: 'var(--paint-g)' },
  { text: 'Reading about AI, and design in general',       done: false, accent: 'var(--paint-r)' },
  { text: 'Writing up the prompt-management process',      done: false, accent: 'var(--paint-r)' },
]

const READING_NOW = [
  'Blue Sister by Coco Mellors',
  'Whatever the algorithm decides to recommend next',
  'Substack sometimes',
]

const LISTENING = [
  'Satinder Sartaj',
  'PCRC',
  'Random songs',
]

const WORKING_ON = [
  'Prompt workbench case study',
  'Open canvas journaling app',
  'Keeping space lively',
]

export default function NowPage() {
  return (
    <article>
      {/* ── HEADER ── */}
      <section style={{
        padding: '60px 32px 24px',
        maxWidth: 1180, margin: '0 auto',
      }}>
        <h1 className="serif" style={{
          fontWeight: 400,
          fontSize: 'clamp(48px, 6.4vw, 84px)',
          lineHeight: 1.02,
          letterSpacing: '-0.025em',
          maxWidth: '22ch',
        }}>
          Here&rsquo;s what I&rsquo;m <em style={{ fontStyle: 'normal', color: 'var(--paint-r)' }}>up to</em> now.
        </h1>
        <p style={{
          marginTop: 24,
          fontSize: 17, lineHeight: 1.6,
          color: 'var(--mute)',
          maxWidth: '52ch',
        }}>
          A little page I update every now and then — a quick snapshot of what I&rsquo;m working on, reading, and listening to.
        </p>
      </section>

      {/* ── PLANNER SPREAD ── */}
      <section style={{
        padding: '40px 32px 60px',
        maxWidth: 1180, margin: '0 auto',
      }}>
        <DayPlannerSpread leftTitle={`${MONTH} · TASKS`} rightTitle={`${MONTH} · NOTES`}>
          {/* left page — to-do list */}
          <div>
            <div className="serif" style={{
              fontStyle: 'normal',
              fontSize: 30,
              lineHeight: 1.05,
              color: 'var(--ink)',
              marginBottom: 26,
              maxWidth: '14ch',
            }}>
              The list, as of <em style={{ fontStyle: 'normal', color: 'var(--paint-r)' }}>this June.</em>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {TODOS.map((t, i) => (
                <li key={i} className="handwriting" style={{
                  display: 'flex',
                  gap: 14,
                  alignItems: 'baseline',
                  fontSize: 22,
                  lineHeight: 1.4,
                  color: t.done ? 'var(--mute-2)' : 'var(--ink)',
                  position: 'relative',
                }}>
                  <span aria-hidden style={{
                    width: 16, height: 16,
                    border: '1.5px solid var(--ink)',
                    flexShrink: 0,
                    transform: 'translateY(2px)',
                    background: t.done ? 'transparent' : 'transparent',
                    display: 'grid',
                    placeItems: 'center',
                  }}>
                    {t.done && (
                      <svg viewBox="0 0 16 16" width="22" height="22" style={{
                        position: 'absolute',
                        marginLeft: -3, marginTop: -4,
                        overflow: 'visible',
                      }}>
                        <path d="M -2 9 Q 4 14 8 9 Q 12 3 18 -2" stroke={t.accent} strokeWidth="2.2" fill="none" strokeLinecap="round" />
                      </svg>
                    )}
                  </span>
                  <span style={{
                    textDecoration: t.done ? 'line-through' : 'none',
                    textDecorationColor: t.accent,
                    textDecorationThickness: t.done ? 1.5 : 0,
                  }}>
                    {t.text}
                  </span>
                </li>
              ))}
            </ul>
            {/* coffee ring stain */}
            <CoffeeRing style={{ position: 'absolute', bottom: 40, left: 32, transform: 'rotate(-12deg)' }} />
          </div>

          {/* right page — short notes */}
          <div>
            <NotesBlock title="◆ Working on" items={WORKING_ON} />
            <NotesBlock title="◆ Reading" items={READING_NOW} />
            <NotesBlock title="◆ Listening" items={LISTENING} />
          </div>
        </DayPlannerSpread>
      </section>

      {/* ── WINDOW WITH WEATHER ── */}
      <section style={{
        padding: '40px 32px 80px',
        maxWidth: 1180, margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 32,
        alignItems: 'start',
      }}
      className="now-bottom">
        <WindowView />

        <div style={{
          padding: '48px 36px',
          background: '#FDFAF2',
          border: '1px solid var(--line-2)',
          position: 'relative',
          overflow: 'hidden',
          backgroundImage: 'linear-gradient(180deg, transparent 31px, rgba(43,121,194,.15) 32px, rgba(43,121,194,.15) 33px, transparent 33px)',
          backgroundSize: '100% 32px',
        }}>
          {/* red margin line */}
          <span aria-hidden style={{
            position: 'absolute', top: 0, bottom: 0, left: 52,
            width: 1, background: 'rgba(225,76,76,.3)',
            pointerEvents: 'none',
          }} />
          <h2 className="serif" style={{
            fontWeight: 400,
            fontSize: 'clamp(26px, 3vw, 40px)',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            color: 'var(--ink)',
            maxWidth: '20ch',
            position: 'relative',
          }}>
            Usually working from a café, my desk, or somewhere <em style={{ fontStyle: 'normal', color: 'var(--paint-b)' }}>in between.</em>
          </h2>
          <p style={{
            marginTop: 20, fontSize: 15, lineHeight: 1.7,
            color: 'var(--mute)', maxWidth: '40ch',
            position: 'relative',
          }}>
            Always happy to chat about products, design, AI, or whatever you&rsquo;re building. If we&rsquo;re in the same city, let&rsquo;s grab coffee. Otherwise, a call works just fine.
          </p>
          <a href="mailto:sanjanalondhe81@gmail.com" className="cta-pill" style={{ marginTop: 28, display: 'inline-block', position: 'relative' }}>
            Say hello
          </a>
        </div>
      </section>


      <style>{`
        @media (max-width: 880px) {
          .now-bottom { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </article>
  )
}

/* ─── DAY-PLANNER SPREAD ─── */
function DayPlannerSpread({
  children, leftTitle, rightTitle,
}: { children: [React.ReactNode, React.ReactNode]; leftTitle: string; rightTitle: string }) {
  return (
    <div style={{
      position: 'relative',
      background: '#FCFAF3',
      border: '1px solid var(--line-2)',
      borderRadius: 2,
      boxShadow: '0 24px 40px -28px rgba(20,20,15,.22)',
      /* center spine shadow */
      backgroundImage:
        'linear-gradient(90deg, transparent 49%, rgba(20,20,15,.16) 49.6%, rgba(20,20,15,.06) 50%, rgba(20,20,15,.16) 50.4%, transparent 51%)',
      overflow: 'hidden',
    }} className="planner">
      {/* date headers */}
      <div className="planner-headers" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        borderBottom: '1px solid var(--line-2)',
      }}>
        <div style={{
          padding: '20px 36px',
          borderRight: '1px solid var(--line-2)',
        }}>
          <div className="mono" style={{
            fontSize: 11, letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--mute)',
          }}>
            {leftTitle}
          </div>
        </div>
        <div style={{ padding: '20px 36px' }}>
          <div className="mono" style={{
            fontSize: 11, letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--mute)',
            textAlign: 'right',
          }}>
            {rightTitle}
          </div>
        </div>
      </div>
      {/* pages */}
      <div className="planner-pages" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        position: 'relative',
        minHeight: 480,
      }}>
        <div style={{
          padding: '36px 36px 36px 64px',
          borderRight: '1px solid var(--line-2)',
          backgroundImage:
            'linear-gradient(180deg, transparent 31px, rgba(43,121,194,.18) 32px, rgba(43,121,194,.18) 33px, transparent 33px)',
          backgroundSize: '100% 32px',
          position: 'relative',
        }}>
          <span aria-hidden style={{
            position: 'absolute', left: 50, top: 0, bottom: 0,
            width: 1, background: 'rgba(225,76,76,.4)',
          }} />
          {children[0]}
        </div>
        <div style={{
          padding: '36px 36px',
          backgroundImage:
            'linear-gradient(180deg, transparent 31px, rgba(43,121,194,.18) 32px, rgba(43,121,194,.18) 33px, transparent 33px)',
          backgroundSize: '100% 32px',
        }}>
          {children[1]}
        </div>
      </div>

      <style>{`
        @media (max-width: 880px) {
          .planner-headers, .planner-pages { grid-template-columns: 1fr !important; }
          .planner-pages > div:first-child { border-right: none !important; border-bottom: 1px solid var(--line-2) !important; }
          .planner-headers > div:first-child { border-right: none !important; border-bottom: 1px solid var(--line-2) !important; }
          .planner { background-image: none !important; }
        }
      `}</style>
    </div>
  )
}

function NotesBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <h3 className="mono" style={{
        fontSize: 11, fontWeight: 500,
        letterSpacing: '0.16em', textTransform: 'uppercase',
        color: 'var(--mute)',
        marginBottom: 10,
      }}>
        {title}
      </h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {items.map((it, i) => (
          <li key={i} className="handwriting" style={{
            fontSize: 23,
            lineHeight: 1.35,
            color: 'var(--ink)',
            paddingLeft: 14,
            position: 'relative',
          }}>
            <span style={{
              position: 'absolute', left: 0, top: 11,
              width: 4, height: 4, borderRadius: '50%',
              background: 'var(--paint-r)',
            }} />
            {it}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ─── COFFEE RING STAIN ─── */
function CoffeeRing({ style = {} }: { style?: React.CSSProperties }) {
  return (
    <div aria-hidden style={{
      width: 110, height: 110,
      borderRadius: '50%',
      border: '8px solid rgba(122,80,40,.18)',
      boxShadow:
        'inset 0 0 0 2px rgba(122,80,40,.08), 0 0 18px rgba(122,80,40,.08)',
      pointerEvents: 'none',
      ...style,
    }}>
      {/* inner blot */}
      <span aria-hidden style={{
        position: 'absolute',
        inset: 12, borderRadius: '50%',
        background: 'radial-gradient(circle at 35% 30%, rgba(122,80,40,.04), transparent 70%)',
      }} />
    </div>
  )
}

/* ─── DESK VIEW ─── */
function WindowView() {
  return (
    <div style={{
      position: 'relative',
      background: '#FCFAF3',
      border: '1px solid var(--line-2)',
      padding: 22,
      boxShadow: '0 14px 30px -20px rgba(20,20,15,.22)',
    }}>
      <div className="mono" style={{
        fontSize: 11, letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: 'var(--mute)',
        marginBottom: 14,
        textAlign: 'center',
      }}>
        ◆ view of my desk
      </div>

      <div style={{
        position: 'relative',
        aspectRatio: '5 / 4',
        overflow: 'hidden',
        border: '1px solid var(--line-2)',
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/desk.jpg"
          alt="Sanjana's desk"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: 14,
        fontFamily: 'var(--font-jetbrains-mono), monospace',
        fontSize: 11,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: 'var(--mute)',
      }}>
        <span>◇ Bangalore</span>
        <span>{MONTH.toLowerCase()} · usually evenings</span>
      </div>
    </div>
  )
}
