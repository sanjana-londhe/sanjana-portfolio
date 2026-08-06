import type { Metadata } from 'next'
import Link from 'next/link'
import CaseRail, { type CaseRailSection } from '@/components/layout/CaseRail'

export const metadata: Metadata = {
  title: 'ScoopWhoop IPL — Sanjana Londhe',
  description: 'A gamified cricket prediction game for ScoopWhoop\'s 70 million users — designed solo and shipped in a single 3-day sprint.',
}

const SECTIONS: CaseRailSection[] = [
  { id: 'overview', label: 'overview' },
  { id: 'sec-1', num: '01', label: 'context' },
  { id: 'sec-2', num: '02', label: 'the platform' },
  { id: 'sec-3', num: '03', label: 'research' },
  { id: 'sec-4', num: '04', label: 'the flow' },
  { id: 'sec-5', num: '05', label: 'design' },
  { id: 'sec-6', num: '06', label: 'constraints' },
  { id: 'sec-7', num: '07', label: 'reflection' },
]

const C = {
  ink: '#111', text: '#444', muted: '#777', dim: '#bbb',
  border: '#e5e5e5', surface: '#f8f8f8',
}

export default function ScoopWhoopPage() {
  return (
    <div style={{ background: '#fff' }}>
      <div style={{ display: 'flex', background: '#fff' }}>
        <CaseRail
          title="ScoopWhoop IPL"
          role="Sole product designer"
          timeline="March 2023 · ScoopWhoop"
          sections={SECTIONS}
        />

        <div style={{ flex: 1, minWidth: 0 }}>

      {/* ── Full-width hero ── */}
      <header className="cs-hero-zone">
        <div className="cs-hero-inner">
          <div style={{ marginBottom: 20 }}>
            <Link href="/landedalotofinterviews/sanjana/work" style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted, textDecoration: 'none' }}>
              ← All work
            </Link>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
            {['Mobile Web', 'Product Design', '3-Day Sprint', 'ScoopWhoop'].map(t => (
              <span key={t} style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.muted, border: `1px solid ${C.border}`, padding: '5px 14px', borderRadius: 0}}>{t}</span>
            ))}
          </div>

          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.03em', color: C.ink, marginBottom: 18 }}>
            ipl predictions, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>built in 72 hours.</em>
          </h1>

          <p style={{ fontSize: 18, lineHeight: 1.7, color: C.muted, maxWidth: 640, marginBottom: 0 }}>
            A gamified cricket prediction game for ScoopWhoop's 70 million users — <strong style={{ color: C.text, fontWeight: 700 }}>designed solo and shipped in a single 3-day sprint</strong> before the 2023 IPL season opened.
          </p>
        </div>

        <div className="cs-hero-cover">
          <Img label="ScoopWhoop IPL 2023 — Prediction Game" emoji="🏏" />
        </div>
      </header>

        <article>
          <div className="cs-body">

            {/* ── Overview ── */}
            <section id="overview" style={{ paddingTop: 48, paddingBottom: 64 }}>
              <div className="cs-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '0 0 40px' }}>
                {[
                  { num: '70M↑', desc: 'unique monthly users on platform', tag: 'Reach' },
                  { num: '5', desc: 'design surfaces shipped', tag: 'Scope' },
                  { num: '3', desc: 'question input types designed', tag: 'Input types' },
                  { num: '72hrs', desc: 'from blank file to live', tag: 'Timeline' },
                ].map((s, i) => (
                  <div key={i} style={{ padding: '24px 20px', borderRight: i < 3 ? `1px solid ${C.border}` : 'none' }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: C.ink, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 8 }}>{s.num}</div>
                    <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginBottom: 8 }}>{s.desc}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, fontWeight: 700 }}>{s.tag}</div>
                  </div>
                ))}
              </div>

              <Snapshot rows={[
                ['Role', 'Sole product designer'],
                ['Team', '1 designer (me) + dev team'],
                ['Timeline', 'March 2023 · 3-day sprint'],
                ['Platform', 'ScoopWhoop web (mobile-first)'],
                ['What I did', 'End-to-end UX and UI for all 5 surfaces: entry point, explanation screen, match prediction, question types, and scoreboard'],
                ['Constraints', '72-hour deadline, 3–4 hour match windows, free-form text input, zero QA runway'],
              ]} />
            </section>

            {/* ── 01 Context ── */}
            <section id="sec-1" style={sectionStyle}>
              <SectionLabel>01 · Context</SectionLabel>
              <h2 style={h2Style}>a cricket game, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>at the speed of cricket.</em></h2>
              <p style={pStyle}>ScoopWhoop is one of India's largest digital media brands — 70 million unique users a month, 1 billion monthly content views. When IPL season arrives, engagement spikes. The team wanted to capitalise on that with a gamified prediction feature: let users predict match outcomes, rack up points, and compete on a leaderboard with real prizes.</p>
              <p style={{ ...pStyle, marginBottom: 0 }}>The catch: it needed to go live before the first match of the 2023 season. I had 3 days. Solo.</p>
            </section>

            {/* ── 02 The platform ── */}
            <section id="sec-2" style={sectionStyle}>
              <SectionLabel>02 · The platform</SectionLabel>
              <h2 style={h2Style}>who plays on ScoopWhoop.</h2>

              <div className="cs-stats-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, margin: '24px 0' }}>
                {[
                  { num: '70M', label: 'Monthly unique users', sub: 'Active base' },
                  { num: '70%', label: 'Aged 16–30', sub: 'Core audience' },
                  { num: '60%', label: 'From social traffic', sub: 'Primary discovery' },
                ].map(d => (
                  <div key={d.sub} style={{ border: `1px solid ${C.border}`, borderRadius: 0, padding: 22, textAlign: 'center' }}>
                    <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', color: C.ink, marginBottom: 5 }}>{d.num}</div>
                    <div style={{ fontSize: 12.5, color: C.muted, marginBottom: 3 }}>{d.label}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, fontWeight: 700 }}>{d.sub}</div>
                  </div>
                ))}
              </div>

              <p style={{ ...pStyle, marginBottom: 0 }}>Young, mobile-first, and arriving through social feeds — not direct navigation. That shaped everything: the entry point had to feel native to a scroll, and the full prediction flow had to be completable in under 2 minutes.</p>
            </section>

            {/* ── 03 Research ── */}
            <section id="sec-3" style={sectionStyle}>
              <SectionLabel>03 · Research</SectionLabel>
              <h2 style={h2Style}>what the competition got right — <em style={{ fontStyle: 'italic', fontWeight: 500 }}>and wrong.</em></h2>
              <p style={pStyle}>Two products defined the category. Both taught me what to borrow and what to avoid.</p>

              <div className="cs-insight-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '24px 0' }}>
                {[
                  { name: 'HROne', worked: 'Clean UI, minimal steps, low cognitive load. Fast to complete.', didnt: 'Predictions only before the match. Once a game starts, locked out — missing the live engagement window entirely.' },
                  { name: 'Dream11', worked: 'Rich cricket context, deep engagement, strong rewards loop.', didnt: 'Fantasy teams + real money = high friction and a steep learning curve. Most ScoopWhoop users aren\'t hardcore fantasy players.' },
                ].map(c => (
                  <div key={c.name} style={{ border: `1px solid ${C.border}`, borderRadius: 0, padding: 22 }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: C.ink, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>{c.name}</div>
                    <div style={{ marginBottom: 14 }}>
                      <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, fontWeight: 700, marginBottom: 4 }}>What worked</div>
                      <p style={{ fontSize: 13.5, color: C.muted, margin: 0, lineHeight: 1.6 }}>{c.worked}</p>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, fontWeight: 700, marginBottom: 4 }}>What didn't</div>
                      <p style={{ fontSize: 13.5, color: C.muted, margin: 0, lineHeight: 1.6 }}>{c.didnt}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Pullquote>The right product lives between these two — as fast and frictionless as HROne, as engaging and rewarding as Dream11, without the money or the complexity.</Pullquote>
            </section>

            {/* ── 04 The flow ── */}
            <section id="sec-4" style={sectionStyle}>
              <SectionLabel>04 · The flow</SectionLabel>
              <h2 style={h2Style}>five steps. <em style={{ fontStyle: 'italic', fontWeight: 500 }}>under two minutes.</em></h2>
              <p style={pStyle}>Every screen was designed around one question: can a user on a commute, mid-scroll, complete this without putting their phone down? The flow strips out everything that isn't prediction.</p>

              <div style={{ margin: '24px 0' }}>
                {[
                  { num: '01', title: 'Home entry', desc: 'A chip, banner, or button surfaces the game from the ScoopWhoop home feed — meeting users where they already are, without requiring navigation.' },
                  { num: '02', title: 'Explanation screen', desc: 'One screen before any input is asked for: how predictions work, how points are scored, what you can win. Sets expectations and earns trust.' },
                  { num: '03', title: 'Match selection', desc: 'Pick from available IPL matches open for prediction. Only live windows shown — no clutter from closed or future matches.' },
                  { num: '04', title: 'Question flow', desc: '3–5 questions per match, using one of three input types depending on the question. No question requires more than 2 taps to answer.' },
                  { num: '05', title: 'Scoreboard & leaderboard', desc: 'After the match, your score appears alongside the full leaderboard — and the rewards table shows exactly where you stand and what you\'ve won.' },
                ].map((step, i) => (
                  <div key={step.num} style={{ display: 'flex', gap: 22, padding: '22px 0', borderBottom: i < 4 ? `1px solid ${C.border}` : 'none' }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: C.dim, minWidth: 26, paddingTop: 3, flexShrink: 0 }}>{step.num}</div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 5 }}>{step.title}</div>
                      <div style={{ fontSize: 14, color: C.muted, lineHeight: 1.65 }}>{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── 05 Design ── */}
            <section id="sec-5" style={sectionStyle}>
              <SectionLabel>05 · Design</SectionLabel>
              <h2 style={h2Style}>five surfaces, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>every decision justified.</em></h2>
              <p style={pStyle}>Each surface had a specific job. Nothing was added without a reason tied back to research or the time constraint.</p>

              <DecisionLabel>Surface · 01</DecisionLabel>
              <h3 style={h3Style}>entry point — three ways in, one destination</h3>
              <p style={pStyle}>Three entry formats for different placements across the ScoopWhoop app. All three lead to the same explanation screen.</p>
              <FList items={[
                { strong: 'Chip:', text: 'minimal footprint, doesn\'t interrupt reading. Best for mid-feed placement.' },
                { strong: 'Banner:', text: 'hero placement on the homepage — editorial feel that matches the ScoopWhoop content aesthetic.' },
                { strong: 'Button:', text: 'highest intent signal; appears at the bottom of match-specific articles where the user is already in cricket mode.' },
              ]} />
              <Img label="Entry point — chip, banner, and button variants" emoji="📍" full />

              <DecisionLabel>Surface · 02</DecisionLabel>
              <h3 style={h3Style}>explanation screen — earn trust before asking for input</h3>
              <p style={pStyle}>Skipping context kills engagement. Users who don't understand how scoring works make random predictions, get confused when results arrive, and don't return for the next match. One screen before any input prevents that dropout.</p>
              <Img label="Explanation screen — how to play + what you can win" emoji="📋" full />

              <DecisionLabel>Surface · 03</DecisionLabel>
              <h3 style={h3Style}>match selection — time-boxed, always honest</h3>
              <p style={pStyle}>Predictions close when the match starts. The design makes this constraint visible — a countdown shows the prediction window closing so users aren't caught off guard. Only open matches appear; past and future are surfaced separately.</p>
              <Img label="Match selection — open windows, countdown timer" emoji="🏆" full />

              <DecisionLabel>Surface · 04</DecisionLabel>
              <h3 style={h3Style}>three question types — structured for the actual question set</h3>
              <p style={pStyle}>Not every prediction is a yes/no or multiple-choice. The question set needed three distinct input patterns to stay fast and error-free:</p>
              <FList items={[
                { strong: 'Option select:', text: 'tap to choose from a defined set. Used for binary or multi-choice questions like "Which team wins?"' },
                { strong: 'Button stepper:', text: 'increment or decrement a number. Used for numeric predictions like "How many sixes?" — faster than text, prevents invalid inputs.' },
                { strong: 'Free text:', text: 'open field for short answers. Used only when the question couldn\'t be structured as a stepper or option — a deliberate last resort.' },
              ]} />
              <Img label="Question types — option select, stepper, free text" emoji="✏️" full />

              <DecisionLabel>Surface · 05</DecisionLabel>
              <h3 style={h3Style}>scoreboard & leaderboard — rewards that feel worth coming back for</h3>
              <p style={pStyle}>The reward structure was designed to feel achievable at every level — not just for whoever gets first place. That's what keeps casual players engaged past their first match.</p>
              <FList items={[
                { strong: '1st place:', text: '₹1,00,000 (~$1,200) cash prize.' },
                { strong: '2nd–100th place:', text: '₹8,000 (~$100) each.' },
                { strong: 'All participants:', text: 'brand vouchers — so everyone wins something, every time.' },
              ]} />
              <Img label="Scoreboard + leaderboard with tiered rewards" emoji="🥇" full />
            </section>

            {/* ── 06 Constraints ── */}
            <section id="sec-6" style={sectionStyle}>
              <SectionLabel>06 · Constraints</SectionLabel>
              <h2 style={h2Style}>what made this hard.</h2>
              <FList items={[
                { strong: '72-hour deadline.', text: 'From kickoff to handoff — no buffer for iteration. Every decision had to be defensible the first time.' },
                { strong: '3–4 hour match windows.', text: 'Predictions close when the match starts. The design had to make this constraint feel natural, not punishing.' },
                { strong: 'Free-form text inputs.', text: 'Some questions couldn\'t be structured. Free text had to handle single words and short numbers without validation errors killing submissions.' },
                { strong: 'Two weekend matches only.', text: 'No A/B testing across many events before the product was live to millions of users.' },
                { strong: 'Zero QA time.', text: 'What shipped was what I designed — no feedback rounds before it went live.' },
              ]} />
            </section>

            {/* ── 07 Reflection ── */}
            <section id="sec-7" style={sectionStyle}>
              <SectionLabel>07 · Reflection</SectionLabel>
              <h2 style={h2Style}>what a 72-hour sprint <em style={{ fontStyle: 'italic', fontWeight: 500 }}>actually teaches you.</em></h2>
              <ul style={{ listStyle: 'none', marginTop: 8 }}>
                {[
                  "Most design projects have too much runway. Three days is terrifying but clarifying — it forces a call on every ambiguous decision, immediately. You can't redesign the entry point for the fifth time if the deadline is tomorrow morning.",
                  "The three-input-type system was the sharpest decision of the project. Structuring question inputs rather than defaulting to free text made the flow feel intentional. Small structural decisions do more work than visual polish.",
                  "The reward structure mattered more than the design. A leaderboard where only the top three win creates anxiety in casual users. Vouchers for everyone created a reason to return after the first match regardless of score.",
                  "If I had another week, I'd have invested more in the post-match experience. The scoreboard was functional but not delightful. For a product that depends on repeat engagement — returning after every match — that's the moment that most needs care.",
                ].map((l, i) => (
                  <li key={i} style={{ padding: '18px 0', borderBottom: i < 3 ? `1px solid ${C.border}` : 'none', fontSize: 15, color: C.text, lineHeight: 1.75, display: 'flex', gap: 18 }}>
                    <span style={{ color: C.dim, flexShrink: 0 }}>—</span>
                    {l}
                  </li>
                ))}
              </ul>
            </section>

            <div style={{ marginTop: 64, paddingTop: 28, paddingBottom: 64, borderTop: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <Link href="/landedalotofinterviews/sanjana/work" style={{ fontSize: 12, letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600, color: C.muted, textDecoration: 'none' }}>
                ← Back to all work
              </Link>
              <Link href="/landedalotofinterviews/sanjana/work/agent-simulation" style={{ fontSize: 14, color: C.muted, textDecoration: 'none' }}>
                Next: Agent Simulation <span style={{ color: C.ink, fontWeight: 700 }}>→</span>
              </Link>
            </div>

          </div>
        </article>
        </div>
      </div>

      <style>{`
        .cs-hero-zone {
          padding-top: 40px;
        }
        .cs-hero-inner {
          padding: 0 40px 36px;
        }
        .cs-hero-cover {
          padding: 0 40px 56px;
        }
        .cs-body { max-width: 760px; margin: 0 auto; padding: 0 40px 80px; }
        .cs-img-full {
          --co: max(0px, calc((100vw - var(--cr-width, 219px) - 760px) / 2));
          margin: 36px calc(-40px - var(--co));
        }
        @media (max-width: 900px) {
          .cs-hero-zone { padding-left: 0; padding-top: 28px; }
          .cs-hero-inner { padding: 0 20px 28px; }
          .cs-hero-cover { padding: 0 20px 40px; }
          .cs-body { padding: 0 20px 60px; }
        }
        @media (max-width: 600px) {
          .cs-stats-grid { grid-template-columns: 1fr 1fr !important; }
          .cs-stats-grid-3 { grid-template-columns: 1fr !important; }
          .cs-insight-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 420px) {
          .cs-stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

const sectionStyle: React.CSSProperties = { padding: '64px 0', borderTop: '1px solid #e5e5e5' }
const h2Style: React.CSSProperties = { fontSize: 'clamp(22px, 3.5vw, 36px)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.1, color: '#111', marginBottom: 22 }
const h3Style: React.CSSProperties = { fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em', color: '#111', marginBottom: 12, marginTop: 0 }
const pStyle: React.CSSProperties = { fontSize: 15.5, color: '#444', marginBottom: 18, lineHeight: 1.75 }

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', marginBottom: 14, display: 'block' }}>{children}</span>
}

function DecisionLabel({ children }: { children: React.ReactNode }) {
  return <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', display: 'block', marginTop: 48, marginBottom: 10 }}>{children}</span>
}

function Pullquote({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ margin: '32px 0', padding: '24px 28px', background: '#f8f8f8', borderLeft: '3px solid #111', borderRadius: 0}}>
      <p style={{ fontSize: 17, lineHeight: 1.55, color: '#111', fontStyle: 'italic', margin: 0 }}>{children}</p>
    </div>
  )
}

function FList({ items }: { items: Array<{ strong: string; text: string }> }) {
  return (
    <ul style={{ listStyle: 'none', margin: '14px 0' }}>
      {items.map((item, i) => (
        <li key={i} style={{ padding: '12px 0', borderBottom: i < items.length - 1 ? '1px solid #e5e5e5' : 'none', fontSize: 14, color: '#777', lineHeight: 1.65, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <span style={{ color: '#bbb', fontSize: 20, flexShrink: 0, lineHeight: 1.55 }}>·</span>
          <span><strong style={{ color: '#555', fontWeight: 700 }}>{item.strong}</strong> {item.text}</span>
        </li>
      ))}
    </ul>
  )
}

function Img({ label, emoji, full }: { label: string; emoji: string; full?: boolean }) {
  return (
    <figure className={full ? 'cs-img-full' : undefined} style={full ? undefined : { margin: '0' }}>
      <div style={{ width: '100%', aspectRatio: '16/9', background: '#f5f5f3', border: '1px solid #e8e8e8', borderLeft: full ? 'none' : undefined, borderRight: full ? 'none' : undefined, borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <span style={{ fontSize: 36, opacity: 0.35 }}>{emoji}</span>
      </div>
      <figcaption style={{ fontSize: 12, color: '#aaa', marginTop: 10, lineHeight: 1.5, textAlign: 'center', fontStyle: 'italic' }}>{label}</figcaption>
    </figure>
  )
}

function Snapshot({ rows }: { rows: [string, string][] }) {
  return (
    <div style={{ border: '1px solid #e5e5e5', borderRadius: 0, overflow: 'hidden', margin: '0 0 0' }}>
      <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', padding: '14px 22px', background: '#f8f8f8', borderBottom: '1px solid #e5e5e5' }}>Case snapshot</div>
      {rows.map(([k, v], i) => (
        <div key={k} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', borderBottom: i < rows.length - 1 ? '1px solid #e5e5e5' : 'none' }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#bbb', padding: '14px 22px', borderRight: '1px solid #e5e5e5', background: '#f8f8f8', display: 'flex', alignItems: 'flex-start' }}>{k}</div>
          <div style={{ fontSize: 13.5, color: '#444', padding: '14px 22px', lineHeight: 1.6 }}>{v}</div>
        </div>
      ))}
    </div>
  )
}
