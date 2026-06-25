import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ScoopWhoop — Sanjana Londhe',
  description: "Designing ScoopWhoop's first interactive IPL prediction game.",
}

const COLORS = {
  bg: '#ffffff',
  text: '#1a1a1a',
  textMuted: '#888888',
  textDim: '#bbbbbb',
  border: '#e8e8e8',
  body: '#555555',
}

export default function ScoopWhoopCaseStudy() {
  return (
    <article style={{ background: COLORS.bg, color: COLORS.body, fontSize: 17, lineHeight: 1.75 }}>
      <div className="sw-content">

        {/* breadcrumb */}
        <div style={{ paddingTop: 48 }}>
          <Link href="/work" style={{
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: COLORS.textMuted,
          }}>
            ← All work
          </Link>
        </div>

        {/* ── Hero ── */}
        <section style={{ paddingTop: 56, paddingBottom: 80 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32 }}>
            <span className="sw-label">ScoopWhoop</span>
            <span style={{ fontSize: 11, color: COLORS.textDim }}>/</span>
            <span className="sw-label">2023</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 400,
            lineHeight: 1.15,
            letterSpacing: '-0.025em',
            color: COLORS.text,
            marginBottom: 20,
          }}>
            Designing ScoopWhoop&rsquo;s first interactive IPL prediction game
          </h1>

          <p style={{ fontSize: 17, color: COLORS.textMuted, marginBottom: 36, lineHeight: 1.6 }}>
            Embedding a live prediction experience into a content platform without disrupting the reading experience — and making it actually fun.
          </p>

          <div style={{ display: 'flex', gap: 10, marginBottom: 48, flexWrap: 'wrap' }}>
            <span className="sw-tag">UI &amp; UX Design</span>
            <span className="sw-tag">3-Day Sprint</span>
            <span className="sw-tag">0 → 1 feature</span>
          </div>

          <p style={{
            fontSize: 17,
            color: '#666',
            lineHeight: 1.75,
            borderTop: `1px solid ${COLORS.border}`,
            paddingTop: 40,
          }}>
            End-to-end design for a 0→1 game feature on ScoopWhoop — a digital media platform with 70 million unique monthly users. The brief: launch an IPL prediction game for the 2023 season without pulling readers away from what they came for.
          </p>

          <div style={{
            marginTop: 56,
            width: '100%',
            borderRadius: 0,
            overflow: 'hidden',
            background: '#f2f2f2',
            border: `1px solid ${COLORS.border}`,
            position: 'relative',
            aspectRatio: '16 / 9',
          }}>
            <Image
              src="/images/projects/sw-premier-league.png"
              alt="SW Premier League prediction game screens"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 760px) 100vw, 760px"
            />
          </div>
        </section>

        {/* ── Challenge ── */}
        <Section label="Challenge">
          <p>ScoopWhoop had no owned interactive game experience on their platform.</p>
          <p>
            For IPL 2023, the product team wanted to launch a prediction game — but the core product is a content platform. The challenge was building an engaging, low-friction game that increases retention without pulling users away from reading. At the same time, the game needed to feel exciting enough to come back to, match after match.
          </p>
          <p>
            The audience skews young (70% aged 16–30), highly social (60% social traffic), and mostly mobile. The game had to be intuitive for casual users with no prior context.
          </p>

          <div className="sw-stats">
            <Stat num="70M" label="Unique users / month" />
            <Stat num="1B" label="Monthly content views" />
            <Stat num="300M" label="Monthly video views" />
            <Stat num="70%" label="Audience aged 16–30" />
          </div>
        </Section>

        {/* ── Approach ── */}
        <Section label="Approach">
          <p>
            We focused on removing every possible barrier to entry — learn the IPL mechanics first, then design for the simplest possible input (free-form, one-word or one-number answers) that keeps the game fast and accessible.
          </p>
          <p>
            The game was designed as a surface that lives alongside the reading experience — not in competition with it. Entry points embedded in the home feed, a self-contained explanation screen, and a clean question flow all kept the user in control of when and how they engaged.
          </p>
        </Section>

        {/* ── Chapter 01 ── */}
        <Section chapter="Chapter 01" title="Research & Understanding the Game">
          <p>
            Since I was unfamiliar with how IPL prediction games function, I reviewed several major matches from 2022 to understand the game&rsquo;s mechanics — what excites players, what timing matters, and what constraints exist during live play.
          </p>

          <h3 style={{ ...swH3, marginTop: 40 }}>Competitive Analysis</h3>
          <p>Before the game launched, I reviewed existing prediction products to find friction points and opportunities.</p>

          <div className="sw-comp-cards">
            <CompCard title="HROne">
              <p>Users select the winning team before IPL starts, then answer toss and run-related questions.</p>
              <p>Results shown with leaderboard after the match. Super clean, easy-to-understand UI.</p>
            </CompCard>
            <CompCard title="Dream 11">
              <p>Requires app download. Users must bid before predicting — creating financial risk and friction.</p>
              <p>Simple UI with a good flow, but the money element creates anxiety for casual users.</p>
            </CompCard>
          </div>

          <Placeholder emoji="📊" label="Competitive analysis reference screens" />

          <h3 style={swH3}>Key constraints going in</h3>
          <p>
            IPL matches last 3–4 hours, with 2 matches on weekends. The reward structure was locked: $1,200 for first place, $100 consolation for the top 100, and discount vouchers (Myglamm, Organic Harvest, Moms &amp; Co., St. Botanica) for all participants.
          </p>
          <p>Due to time constraints, we went with free-form input — users answer questions in 1 word or 1 number, no complex UI needed.</p>
        </Section>

        {/* ── Chapter 02 ── */}
        <Section chapter="Chapter 02" title="Defining a clear user flow">
          <p>
            The goal was a flow that&rsquo;s completely self-explanatory — a user who&rsquo;s never played a prediction game before should be able to start and finish without any confusion.
          </p>

          <div className="sw-flow-steps">
            <FlowStep n="01" text="User sees an entry point on the home page (chip, banner, or glowing button) and clicks in." />
            <FlowStep n="02" text="User lands on the explanation screen — game rules, rewards, and instructions clearly laid out." />
            <FlowStep n="03" text="User taps 'Play'. If two matches are live, they select which match to predict." />
            <FlowStep n="04" text="User answers a series of prediction questions in the selected match flow." />
            <FlowStep n="05" text="After submission, user views their personal scoreboard and the full leaderboard ranking." />
          </div>

          <Placeholder emoji="🌊" label="User flow diagram" />
        </Section>

        {/* ── Chapter 03 ── */}
        <Section chapter="Chapter 03" title="Visual design — five surfaces, one experience">
          <div>
            <h3 style={swH3FirstSub}>1. Entry point</h3>
            <p>
              Three entry points on the home page — a chip (inline, low commitment), a banner (contextual, visible when scrolling), and a glowing circular button (high visibility, hard to miss). Multiple touchpoints mean users encounter the game naturally without it feeling forced.
            </p>
            <Placeholder emoji="🏠" label="Entry points — chip, banner, glowing button on home screen" />
          </div>

          <div className="sw-sub-section">
            <h3 style={swH3}>2. Explanation screen</h3>
            <p>
              Before the game starts, users land on a single screen covering game instructions, rewards, and rules. Everything they need to say yes to playing — no surprises later. One &lsquo;Play&rsquo; button to proceed.
            </p>
            <Placeholder emoji="📋" label="Explanation / rules screen" />
          </div>

          <div className="sw-sub-section">
            <h3 style={swH3}>3. Match prediction screen</h3>
            <p>
              When two matches are scheduled on the same day, users pick which one to predict on. If there&rsquo;s only one match, this step is skipped entirely and they drop straight into the questions. No unnecessary screens.
            </p>
            <Placeholder emoji="🏟️" label="Match selection screen" />
          </div>

          <div className="sw-sub-section">
            <h3 style={swH3}>4. Three types of questions</h3>
            <p>Not all predictions are the same — so three distinct input types handle the range:</p>
            <div className="sw-comp-cards">
              <CompCard title="Option select">
                <p>User picks from a set of pre-defined answers. Fast, low-friction for binary or short-list predictions.</p>
              </CompCard>
              <CompCard title="Button stepper">
                <p>User taps a button to increment/decrement a number. Good for run and over predictions.</p>
              </CompCard>
            </div>
            <div className="sw-comp-cards" style={{ marginTop: 0 }}>
              <CompCard title="Free text input">
                <p>User types a number directly. Used for open-ended numerical predictions.</p>
              </CompCard>
              <div />
            </div>
            <Placeholder emoji="❓" label="Three question types — option select, stepper, free text" />
          </div>

          <div className="sw-sub-section">
            <h3 style={swH3}>5. Scoreboard &amp; Leaderboard</h3>
            <p>
              After submitting, users see two views: their personal scoreboard (questions answered, correct answers, rank) and the full leaderboard showing everyone&rsquo;s scores. Two separate screens — personal vs. public — so neither feels cluttered.
            </p>
            <div className="sw-img-pair">
              <Placeholder emoji="🏆" label="Personal scoreboard" ratio="3 / 4" />
              <Placeholder emoji="📋" label="Full leaderboard" ratio="3 / 4" />
            </div>
          </div>
        </Section>

        {/* ── Learnings ── */}
        <Section label="Learnings">
          <ul className="sw-conclusion-list">
            <li>Designing a game is fundamentally different from designing a utility — it demands a balance between simplicity and delight. The game had to be simple enough for a first-time user and fun enough to come back to match after match.</li>
            <li>Keeping inputs free-form (one word or one number) was the right call. It reduced design complexity significantly while keeping the game accessible across all user types.</li>
            <li>Prioritising usability over cleverness. Every screen had to be instantly understandable — users shouldn&rsquo;t need to figure out what to do. Clear communication is a design decision, not an afterthought.</li>
            <li>Designing with engagement as a constraint: every element — from entry points to the leaderboard — was evaluated against whether it would give users a reason to play again next match.</li>
          </ul>
        </Section>

        <div style={{
          marginTop: 80,
          paddingTop: 32,
          paddingBottom: 64,
          borderTop: `1px solid ${COLORS.border}`,
        }}>
          <Link href="/work" style={{
            fontSize: 12,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            fontWeight: 500,
            color: COLORS.textMuted,
          }}>
            ← Back to all work
          </Link>
        </div>
      </div>

      <style>{`
        .sw-content { max-width: 760px; margin: 0 auto; padding: 0 24px; }
        .sw-label { font-size: 11px; font-weight: 500; color: ${COLORS.textMuted}; letter-spacing: 0.08em; text-transform: uppercase; }
        .sw-tag { font-size: 11px; font-weight: 500; letter-spacing: 0.07em; text-transform: uppercase; color: ${COLORS.textMuted}; border: 1px solid ${COLORS.border}; padding: 5px 12px; border-radius: 100px; }
        .sw-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1px; background: ${COLORS.border}; border: 1px solid ${COLORS.border}; border-radius: 0; overflow: hidden; margin: 40px 0; }
        .sw-comp-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 32px 0; }
        .sw-flow-steps { margin: 32px 0; display: flex; flex-direction: column; }
        .sw-img-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 32px 0; }
        .sw-sub-section { margin-top: 56px; padding-top: 48px; border-top: 1px solid ${COLORS.border}; }
        .sw-conclusion-list { list-style: none; margin-top: 8px; }
        .sw-conclusion-list li { padding: 18px 0; border-bottom: 1px solid ${COLORS.border}; font-size: 16px; line-height: 1.7; display: flex; gap: 16px; }
        .sw-conclusion-list li:last-child { border-bottom: none; }
        .sw-conclusion-list li::before { content: '—'; color: ${COLORS.textDim}; flex-shrink: 0; margin-top: 1px; }
        @media (max-width: 680px) {
          .sw-comp-cards, .sw-img-pair { grid-template-columns: 1fr !important; }
          .sw-stats { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </article>
  )
}

const swH3: React.CSSProperties = { fontSize: 16, fontWeight: 600, color: '#111111', marginBottom: 10, marginTop: 40 }
const swH3FirstSub: React.CSSProperties = { ...swH3, marginTop: 0 }

function Section({
  label, chapter, title, children,
}: { label?: string; chapter?: string; title?: string; children: React.ReactNode }) {
  return (
    <section style={{ padding: '80px 0', borderTop: `1px solid ${COLORS.border}` }}>
      {label && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
          <span style={{ fontSize: 13, color: COLORS.textDim }}>/</span>
          <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555' }}>{label}</span>
        </div>
      )}
      {chapter && (
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: COLORS.textDim, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
            {chapter}
          </div>
          <h2 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 400, color: COLORS.text, letterSpacing: '-0.02em', lineHeight: 1.25 }}>
            {title}
          </h2>
        </div>
      )}
      {children}
    </section>
  )
}

function Stat({ num, label }: { num: string; label: string }) {
  return (
    <div style={{ background: '#fafafa', padding: '28px 24px' }}>
      <div style={{ fontSize: 26, fontWeight: 500, color: '#111111', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 6 }}>{num}</div>
      <div style={{ fontSize: 11, color: COLORS.textMuted, letterSpacing: '0.05em', textTransform: 'uppercase', lineHeight: 1.4 }}>{label}</div>
    </div>
  )
}

function CompCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ background: '#f7f7f7', border: `1px solid ${COLORS.border}`, borderRadius: 0, padding: 24 }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: '#111111', marginBottom: 12 }}>{title}</div>
      <div style={{ fontSize: 14 }}>{children}</div>
    </div>
  )
}

function FlowStep({ n, text }: { n: string; text: string }) {
  return (
    <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', padding: '20px 0', borderBottom: `1px solid ${COLORS.border}` }}>
      <span style={{ fontSize: 12, fontWeight: 500, color: COLORS.textDim, minWidth: 24, paddingTop: 2, letterSpacing: '0.05em' }}>{n}</span>
      <span style={{ fontSize: 15, color: '#555', lineHeight: 1.6 }}>{text}</span>
    </div>
  )
}

function Placeholder({ emoji, label, ratio = '16 / 9' }: { emoji: string; label: string; ratio?: string }) {
  return (
    <div style={{
      margin: '32px 0',
      aspectRatio: ratio,
      background: '#f2f2f2',
      borderRadius: 0,
      border: `1px solid ${COLORS.border}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: 8,
      color: '#aaa',
      fontSize: 13,
    }}>
      <span style={{ fontSize: 24 }}>{emoji}</span>
      {label}
    </div>
  )
}
