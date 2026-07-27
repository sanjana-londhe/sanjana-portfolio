import type { Metadata } from 'next'
import Mark from '@/components/ui/Mark'
import CraftCarousel from '@/components/ui/CraftCarousel'
import BookCarousel from '@/components/ui/BookCarousel'

export const metadata: Metadata = {
  title: 'Now — Sanjana Londhe',
  description: 'What I’m doing this month.',
}

const NOW = new Date()
const MONTH = NOW.toLocaleString('en-US', { month: 'long' })

const LOG = [
  { date: 'Jun 12', tag: 'Building',   accent: 'var(--paint-b)', text: 'Reworked the portfolio’s typography, colors, and a few sections with Claude Code.' },
  { date: 'Jun 08', tag: 'Working on', accent: 'var(--paint-o)', text: 'Writing up the prompt-management process as a case study.' },
  { date: 'Jun 05', tag: 'Reading',    accent: 'var(--paint-g)', text: 'Started Blue Sister by Coco Mellors.' },
  { date: 'Jun 02', tag: 'Listening',  accent: 'var(--paint-p)', text: 'On a Satinder Sartaj and PCRC loop this week.' },
  { date: 'May 28', tag: 'Shipped',    accent: 'var(--paint-g)', text: 'Nook — a daily canvas for photos, moods, and stickers — is live.' },
  { date: 'May 21', tag: 'Thinking',   accent: 'var(--paint-r)', text: 'Reading more about AI agents and what “good” design means in that context.' },
  { date: 'May 14', tag: 'Outside',    accent: 'var(--paint-o)', text: 'Mixing bowls, finding healthy recipes on reels at 1am.' },
]

export default function NowPage() {
  return (
    <article>
      {/* ── HEADER ── */}
      <section style={{
        padding: '60px 32px 24px',
        maxWidth: 1180, margin: '0 auto',
      }}>
        <h1 className="serif" style={{ fontWeight: 700,
          fontSize: 'clamp(32px, 4.2vw, 58px)',
          lineHeight: 1.05,
          letterSpacing: '-0.025em',
          maxWidth: '22ch',
        }}>
          Here&rsquo;s what I&rsquo;m <Mark color="var(--paint-r)" rotate={-1.5}><span style={{ color: 'var(--paper)' }}>up to</span></Mark> now.
        </h1>
        <p style={{
          marginTop: 24,
          fontSize: 17, lineHeight: 1.6,
          color: 'var(--mute)',
          maxWidth: '52ch',
        }}>
          A little log I update every now and then — a running snapshot of what I&rsquo;m building, reading, and thinking about.
        </p>
      </section>

      {/* ── LOG / TIMELINE ── */}
      <section style={{
        padding: '40px 32px 80px',
        maxWidth: 1180, margin: '0 auto',
      }}>
        <div className="now-log" style={{
          position: 'relative',
          borderLeft: '1px solid var(--line)',
          maxWidth: 720,
        }}>
          {LOG.map((entry, i) => (
            <div key={i} style={{
              position: 'relative',
              padding: '0 0 36px 32px',
            }}>
              <span aria-hidden style={{
                position: 'absolute',
                left: -5,
                top: 6,
                width: 9, height: 9,
                borderRadius: '50%',
                background: entry.accent,
                border: '2px solid var(--canvas)',
              }} />
              <div className="mono" style={{
                fontSize: 10.5,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--mute)',
                marginBottom: 8,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}>
                <span>{entry.date}</span>
                <span aria-hidden style={{ width: 3, height: 3, borderRadius: '50%', background: 'var(--mute-2)' }} />
                <span style={{ color: entry.accent }}>{entry.tag}</span>
              </div>
              <p style={{
                fontSize: 17,
                lineHeight: 1.6,
                color: 'var(--ink)',
                margin: 0,
                maxWidth: '46ch',
              }}>
                {entry.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── DESK + CONTACT ── */}
      <section style={{ padding: '0 32px 80px', maxWidth: 1180, margin: '0 auto' }}>
        <div className="now-feature" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          border: '1px solid var(--line)',
          borderRadius: 12,
          overflow: 'hidden',
          background: 'var(--canvas)',
        }}>
          <div className="now-feature-img" style={{
            position: 'relative',
            minHeight: 380,
            overflow: 'hidden',
            borderRight: '1px solid var(--line)',
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/desk.jpg"
              alt="Sanjana's desk"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', position: 'absolute', inset: 0 }}
            />
            <div className="mono" style={{
              position: 'absolute', bottom: 18, left: 18,
              fontSize: 10.5, letterSpacing: '0.16em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,.85)',
            }}>
              ◇ Bangalore · {MONTH.toLowerCase()}
            </div>
          </div>

          <div style={{ padding: '48px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h2 className="serif" style={{
              fontWeight: 700,
              fontSize: 'clamp(26px, 3vw, 40px)',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: 'var(--ink)',
              maxWidth: '20ch',
            }}>
              Usually working from a café, my desk, or somewhere <Mark color="var(--paint-b)" rotate={-1}><span style={{ color: 'var(--paper)' }}>in between.</span></Mark>
            </h2>
            <p style={{
              marginTop: 20, fontSize: 15, lineHeight: 1.7,
              color: 'var(--mute)', maxWidth: '40ch',
            }}>
              Always happy to chat about products, design, AI, or whatever you&rsquo;re building. If we&rsquo;re in the same city, let&rsquo;s grab coffee. Otherwise, a call works just fine.
            </p>
            <a href="mailto:sanjanalondhe81@gmail.com" className="cta-pill" style={{ marginTop: 28, alignSelf: 'flex-start' }}>
              Get in touch
            </a>
          </div>
        </div>
      </section>

      <BookCarousel />
      <CraftCarousel />

      <style>{`
        @media (max-width: 880px) {
          .now-feature { grid-template-columns: 1fr !important; }
          .now-feature-img { border-right: none !important; border-bottom: 1px solid var(--line); min-height: 280px !important; }
        }
      `}</style>
    </article>
  )
}
