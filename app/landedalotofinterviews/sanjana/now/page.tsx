import type { Metadata } from 'next'
import BookCarousel from '@/components/ui/BookCarousel'
import CraftCarousel from '@/components/ui/CraftCarousel'

export const metadata: Metadata = {
  title: 'Interests — Sanjana Londhe',
  description: 'What I’m building, reading, listening to, and thinking about.',
}

const LOG = [
  { date: 'Jun 02', tag: 'Listening',  text: 'On a Satinder Sartaj and PCRC loop this week.' },
  { date: 'May 21', tag: 'Thinking',   text: 'Reading more about AI agents and what “good” design means in that context.' },
  { date: 'May 14', tag: 'Outside',    text: 'Mixing bowls, finding healthy recipes on reels at 1am.' },
]

export default function NowPage() {
  return (
    <>
      <h1 className="page-title">Interests.</h1>

      <section style={{ padding: '56px 32px 0', maxWidth: 1180, margin: '0 auto' }}>
        <div className="split">
          <div />
          <p className="hero-copy">
            A few things I&rsquo;m into.
            <span className="fade"> A running log of what I&rsquo;m building, reading, listening to, and thinking about.</span>
          </p>
        </div>
      </section>

      <section style={{ padding: '40px 32px 64px', maxWidth: 1180, margin: '0 auto' }}>
        <div className="split">
          <div />
          <div className="lately-grid">
            {LOG.map((entry, i) => (
              <div key={i} className="lately-card">
                <div className="log-date">{entry.date}</div>
                <span className="log-tag">{entry.tag}</span>
                <div className="log-body">{entry.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookCarousel />
      <CraftCarousel />

      <style>{`
        .split { display: grid; grid-template-columns: 190px 1fr; gap: 40px; align-items: start; }
        .split > div { min-width: 0; }
        .hero-copy { font-size: clamp(26px, 3.2vw, 38px); line-height: 1.4; letter-spacing: -0.03em; max-width: 62ch; font-weight: 600; color: var(--ink); margin: 0; }
        .hero-copy .fade { color: var(--mute); font-weight: 500; }

        .lately-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .lately-card { background: var(--paper); border: 1px dashed var(--line-2); padding: 28px 26px; box-shadow: 0 10px 26px -16px rgba(10,10,10,.14); transition: transform .2s ease, box-shadow .2s ease; }
        .lately-card:hover { transform: translateY(-4px); box-shadow: 0 16px 34px -16px rgba(10,10,10,.2); }
        .lately-card .log-date { font-size: 15px; color: var(--mute-2); font-variant-numeric: tabular-nums; letter-spacing: 0.01em; margin-bottom: 12px; }
        .lately-card .log-tag { display: block; font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: var(--mute); margin-bottom: 10px; }
        .lately-card .log-body { font-size: 17px; color: var(--ink); line-height: 1.55; }

        @media (max-width: 760px) {
          .split { grid-template-columns: 1fr; gap: 18px; }
        }
        @media (max-width: 700px) {
          .lately-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  )
}
