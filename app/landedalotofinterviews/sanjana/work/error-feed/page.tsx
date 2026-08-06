import type { Metadata } from 'next'
import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import CaseRail, { type CaseRailSection } from '@/components/layout/CaseRail'

export const metadata: Metadata = {
  title: 'Error Feed — Sanjana Londhe',
  description: 'Designing an automated error-monitoring feed that catches hallucinations, tool misuse, and reasoning gaps traditional monitoring misses — before a human has to go looking.',
}

const SECTIONS: CaseRailSection[] = [
  { id: 'overview', label: 'overview' },
  { id: 'sec-1', num: '01', label: 'the gap' },
  { id: 'sec-2', num: '02', label: 'discovery' },
  { id: 'sec-3', num: '03', label: 'competitive' },
  { id: 'sec-4', num: '04', label: 'the mental model' },
  { id: 'sec-5', num: '05', label: 'iterations' },
  { id: 'sec-6', num: '06', label: 'the taxonomy' },
  { id: 'sec-7', num: '07', label: 'scoring & severity' },
  { id: 'sec-8', num: '08', label: 'the feed' },
  { id: 'sec-9', num: '09', label: 'issue overview' },
  { id: 'sec-10', num: '10', label: 'triage' },
  { id: 'sec-11', num: '11', label: 'impact' },
  { id: 'sec-12', num: '12', label: 'reflection' },
]

const C = {
  ink: '#111', text: '#444', muted: '#777', dim: '#bbb',
  border: '#e5e5e5', surface: '#f8f8f8',
}

export default function ErrorFeedPage() {
  return (
    <div style={{ background: '#fff' }}>
      <div style={{ display: 'flex', background: '#fff' }}>
        <CaseRail
          title="Error Feed"
          role="Sole product designer"
          timeline="Apr 2026 – May 2026 · FutureAGI"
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
            {['Product Design', 'AI Platform', 'Observability', 'FutureAGI'].map(t => (
              <span key={t} style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.muted, border: `1px solid ${C.border}`, padding: '5px 14px', borderRadius: 0}}>{t}</span>
            ))}
          </div>

          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.03em', color: C.ink, marginBottom: 18 }}>
            catching failures <em style={{ fontStyle: 'italic', fontWeight: 500 }}>before someone has to go looking.</em>
          </h1>

          <p style={{ fontSize: 18, lineHeight: 1.7, color: C.muted, maxWidth: 640, marginBottom: 32 }}>
            Every trace flowing through Observe was reviewed one at a time, if it was reviewed at all. I designed <strong style={{ color: C.text, fontWeight: 700 }}>Error Feed</strong> — a system that reads the full span tree of every sampled trace, scores it, clusters semantically similar failures into a single issue, and hands back a problem to triage instead of a pile of raw logs.
          </p>
        </div>

        <div className="cs-hero-cover">
          <ImgPlaceholder label="Error Feed — clustered issues with severity, status, and trend sparklines" note="Hero screenshot/video: the feed view, several open issues" />
        </div>
      </header>

        <article>
          <div className="cs-body">

            {/* ── Overview ── */}
            <section id="overview" style={{ paddingTop: 48, paddingBottom: 64 }}>
              <div className="cs-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '0 0 40px' }}>
                {[
                  { num: '5', desc: 'top-level categories in the error taxonomy, each with its own sub-groups and named error types', tag: 'Taxonomy' },
                  { num: '4', desc: 'quality dimensions scored per trace, each on a 0–5 scale where 5 is best', tag: 'Scoring' },
                  { num: '4', desc: 'severity levels — Critical, High, Medium, Low — assigned per clustered issue', tag: 'Severity' },
                  { num: 'Auto', desc: 'clustering — traces that fail in semantically similar ways group into one issue instead of dozens of duplicates', tag: 'Clustering' },
                ].map((s, i) => (
                  <div key={i} style={{ padding: '24px 20px', borderRight: i < 3 ? `1px solid ${C.border}` : 'none' }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: C.ink, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 8 }}>{s.num}</div>
                    <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginBottom: 8 }}>{s.desc}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, fontWeight: 700 }}>{s.tag}</div>
                  </div>
                ))}
              </div>

              <Snapshot rows={[
                ['Role', 'Sole product designer — feed architecture, issue overview, and the triage workflow'],
                ['Team', '1 designer (me) + 2 ML engineers + 1 PM'],
                ['Timeline', 'Apr 2026 – May 2026'],
                ['Platform', 'FutureAGI (web app)'],
                ['Surfaces', 'The Feed, Issue Overview, Traces / State Graph / Trends tabs, metadata panel, Deep Analysis'],
                ['Connects to', 'Observe (source traces), Linear (ticket creation from the metadata panel)'],
              ]} />
            </section>

            {/* ── 01 The gap ── */}
            <section id="sec-1" style={sectionStyle}>
              <SectionLabel>01 · The gap</SectionLabel>
              <h2 style={h2Style}>errors were only found <em style={{ fontStyle: 'italic', fontWeight: 500 }}>by accident.</em></h2>
              <p style={pStyle}>Observe captured every trace an agent produced, but capturing isn&apos;t the same as catching. Reviewing traces for hallucinations, tool misuse, or broken workflows was entirely manual — someone had to already suspect a problem before they went looking for it.</p>
              <p style={pStyle}>Even then, the same underlying bug routinely surfaced as several unrelated-looking reports. Three engineers could each find one instance of the same root cause, days apart, and open three separate tickets for it.</p>
              <p style={{ ...pStyle, marginBottom: 12 }}>Three gaps defined the problem space:</p>
              <FList items={[
                { strong: 'Nobody reviewed traces unless something already broke downstream.', text: 'A hallucinated tool call would sit in the trace log until a user complained — proactive review wasn’t happening at any team’s actual cadence.' },
                { strong: 'The same failure got reported five times as five different bugs.', text: 'Without clustering, a single broken integration produced dozens of differently-worded reports instead of one trackable issue.' },
                { strong: 'Traditional error monitoring didn’t know what to look for.', text: 'Stack traces and status codes catch a server crashing. They don’t catch an agent inventing a fact, or acting without ever planning.' },
              ]} />
            </section>

            {/* ── 02 Discovery ── */}
            <section id="sec-2" style={sectionStyle}>
              <SectionLabel>02 · Discovery</SectionLabel>
              <h2 style={h2Style}>four things we learned <em style={{ fontStyle: 'italic', fontWeight: 500 }}>from the research.</em></h2>
              <p style={pStyle}>Sessions with the engineers and PMs who were (or weren&apos;t) reviewing traces revealed four patterns that shaped every design decision that followed.</p>

              <div className="cs-insight-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, margin: '32px 0' }}>
                {[
                  { icon: '🕵️', title: 'Nobody goes looking until it’s too late', body: 'By the time someone opened a trace to investigate, the failure had usually already reached a user. Proactive review wasn’t happening at any real cadence.', bg: '#ffe066', ink: '#241f00', mute: '#2b2500', rotate: -2 },
                  { icon: '🧩', title: 'One root cause, dozens of symptoms', body: 'A single broken tool integration could produce twenty different-looking failures across twenty traces — no one connected them until a lot of time had already been spent.', bg: '#FFC9C9', ink: '#5c1010', mute: '#6b1a1a', rotate: 1.5 },
                  { icon: '📉', title: 'Severity was a gut feeling, not a number', body: 'Teams had no consistent way to say one issue mattered more than another — triage happened by whoever complained loudest, not by actual blast radius.', bg: '#a8e6cf', ink: '#0f3d2b', mute: '#164a35', rotate: -1.5 },
                  { icon: '🔗', title: 'Fixing meant leaving the platform entirely', body: 'Once something was found, there was no link between an issue and the ticketing system where the fix would actually get tracked — just a manual writeup.', bg: '#c9d8ff', ink: '#131b3a', mute: '#1d2a52', rotate: 2 },
                ].map(c => (
                  <div key={c.title} style={{
                    background: c.bg,
                    borderRadius: 0,
                    padding: '20px 18px',
                    boxShadow: '3px 6px 12px rgba(0,0,0,0.16)',
                    transform: `rotate(${c.rotate}deg)`,
                  }}>
                    <div style={{ fontSize: 22, marginBottom: 6 }}>{c.icon}</div>
                    <div style={{ fontFamily: 'var(--font-caveat)', fontSize: 23, fontWeight: 800, color: c.ink, marginBottom: 8, lineHeight: 1.2 }}>{c.title}</div>
                    <p style={{ fontSize: 12.5, color: c.mute, lineHeight: 1.55, margin: 0 }}>{c.body}</p>
                  </div>
                ))}
              </div>

              <Pullquote>The insight that shaped everything: the point is to triage <em>problems</em>, not individual trace failures — so the object a team works against had to be the cluster, never the trace.</Pullquote>
            </section>

            {/* ── 03 Competitive landscape ── */}
            <section id="sec-3" style={sectionStyle}>
              <SectionLabel>03 · Competitive landscape</SectionLabel>
              <h2 style={h2Style}>six tools. <em style={{ fontStyle: 'italic', fontWeight: 500 }}>none of them cluster.</em></h2>
              <p style={pStyle}>We audited six products with the closest overlap to what we were building. Each solved a real problem — but every one of them either monitored infrastructure and waited for someone to ask the right question, or scored individual outputs without ever connecting them into a pattern.</p>

              <div className="cs-comp-grid-wide" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '24px 0' }}>
                {[
                  { name: 'Sentry', focus: 'Application Error Monitoring', good: 'Best-in-class exception grouping and alerting for traditional application crashes, with mature triage and issue-assignment workflows.', gap: 'Built to catch stack traces and status codes, not model behaviour — it has no concept of hallucinated content, a wrong tool choice, or a missing chain of thought.' },
                  { name: 'Datadog LLM Observability', focus: 'LLM Monitoring & Tracing', good: 'Strong infrastructure-level tracing for LLM calls — latency, token usage, cost — integrated into a broader APM suite.', gap: 'Observability-first, not taxonomy-first. Traces are visible but not automatically classified against a named agent-failure taxonomy, and there’s no clustering into issues.' },
                  { name: 'Arize Phoenix', focus: 'LLM Eval & Tracing (Open Source)', good: 'Solid open-source tracing with eval integrations and drift detection for embeddings and retrieval quality.', gap: 'Evaluation runs are typically triggered manually against a dataset rather than continuously scoring sampled live traces. No semantic clustering or triage lifecycle.' },
                  { name: 'LangSmith', focus: 'LLM Observability & Eval', good: 'Excellent tracing and dataset-based testing, tight integration with LangChain-built agents.', gap: 'Requires someone to know what to look for and filter for it. No always-on classification across a fixed failure taxonomy, and no issue clustering.' },
                  { name: 'Galileo AI', focus: 'LLM Quality & Safety Monitoring', good: 'Hallucination detection and RAG quality evaluation, output scoring across safety and quality dimensions for production traffic.', gap: 'Scores individual outputs well but doesn’t group semantically similar failures into one trackable issue, and stops short of root-cause analysis or a triage workflow.' },
                  { name: 'Honeycomb', focus: 'Observability & Query-Based Debugging', good: 'Powerful ad-hoc querying over high-cardinality trace data — excellent for engineers who already know what they’re looking for.', gap: 'Purely investigative — it answers questions you already know to ask, with no agent-specific failure taxonomy and nothing surfaced proactively.' },
                ].map(c => (
                  <div key={c.name} style={{ border: `1px solid ${C.border}`, borderRadius: 0, padding: 22 }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: C.ink, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: C.dim, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>{c.focus}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, fontWeight: 700, marginBottom: 4 }}>What it does well</div>
                    <p style={{ fontSize: 13, color: C.muted, margin: 0, marginBottom: 14, lineHeight: 1.6 }}>{c.good}</p>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, fontWeight: 700, marginBottom: 4 }}>The gap</div>
                    <p style={{ fontSize: 13, color: C.muted, margin: 0, lineHeight: 1.6 }}>{c.gap}</p>
                  </div>
                ))}
              </div>

              <div style={{ background: C.ink, borderRadius: 0, padding: 32, margin: '28px 0 0' }}>
                <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', marginBottom: 12 }}>What we do differently</div>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, lineHeight: 1.65, margin: 0 }}>
                  Every tool in this space either monitors infrastructure and waits for someone to ask the right question, or scores individual outputs without ever connecting them into a pattern. Error Feed does both automatically — every trace sent to an Observe project is <strong style={{ color: '#fff' }}>a candidate</strong>, semantically similar failures collapse into <strong style={{ color: '#fff' }}>one named issue</strong>, and what a team triages is a problem with evidence attached, <strong style={{ color: '#fff' }}>not a list of broken traces.</strong>
                </p>
              </div>
            </section>

            {/* ── 04 The mental model ── */}
            <section id="sec-4" style={sectionStyle}>
              <SectionLabel>04 · The mental model</SectionLabel>
              <h2 style={h2Style}>four stages, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>one feed.</em></h2>
              <p style={pStyle}>Before any screen design, the fundamental architecture question was: what does an issue need to say to be actionable, without a human reading the raw trace first? The answer compressed into four stages every trace moves through.</p>

              <div className="cs-model-grid4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '28px 0' }}>
                {[
                  { num: 'Stage 01', title: 'Ingestion', body: 'Traces flow in from Observe. Every trace sent to a Future AGI Observe project is a candidate, with sampling controlling how many are analysed.' },
                  { num: 'Stage 02', title: 'Analysis & scoring', body: 'For every sampled trace, the full span tree is read — inputs, outputs, tool calls, LLM responses, errors, metadata — then checked against the taxonomy and scored on four dimensions.' },
                  { num: 'Stage 03', title: 'Clustering', body: 'When multiple traces fail in semantically similar ways — same error type, same part of the workflow — they are grouped into a single issue.' },
                  { num: 'Stage 04', title: 'Presentation', body: 'Issues appear in the Feed with a generated name, severity, status, trace count, and a trend sparkline showing frequency over time.' },
                ].map(b => (
                  <div key={b.num} style={{ background: '#fff', padding: '26px 22px' }}>
                    <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, marginBottom: 10 }}>{b.num}</div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: C.ink, letterSpacing: '-0.02em', marginBottom: 8 }}>{b.title}</div>
                    <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, margin: 0 }}>{b.body}</p>
                  </div>
                ))}
              </div>

              <DecisionLabel>The big call</DecisionLabel>
              <h3 style={h3Style}>cluster first, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>list second</em></h3>
              <p style={pStyle}>The most contested decision was structural: a flat, timestamp-sorted list of failing traces is simple, familiar, and instantly legible — the format every standard error monitor uses. But at agent scale, one broken integration can produce dozens of differently-worded traces, and a flat list drowns the real signal in duplicates.</p>
              <Pullquote>A flat list treats every failing trace as news. A clustered feed treats the underlying pattern as the news, and the trace as evidence.</Pullquote>
              <p style={{ ...pStyle, marginBottom: 0 }}>We chose clustering as the primary surface. Individual traces never disappear — they live under the issue in a Traces tab, reachable in a click, but they stop being the object triage happens against.</p>
            </section>

            {/* ── 05 Iterations ── */}
            <section id="sec-5" style={sectionStyle}>
              <SectionLabel>05 · Iterations</SectionLabel>
              <h2 style={h2Style}>three rounds <em style={{ fontStyle: 'italic', fontWeight: 500 }}>before the beta build.</em></h2>
              <p style={pStyle}>The design went through three distinct rounds before shipping. Each surfaced something the previous one couldn&apos;t — from clustering, to trust, to the fix-handoff.</p>

              <IterBlock
                label="Round 01 — Flat feed first"
                tried="A flat, timestamp-sorted list of failing traces with severity tags, styled after a standard error monitoring inbox."
                changed="Testers with high trace volume saw the same root cause listed thirty separate times and gave up scanning after the first page. Rebuilt the feed around clustered issues instead of raw traces."
              />
              <IterBlock
                label="Round 02 — Proving the cluster"
                tried="An issue showed its generated name and a summary, with the underlying traces available only as a flat list on a separate tab."
                changed="Teams didn't trust that thirty traces really shared one cause. Added Trace Evidence — a failing trace and a working trace side by side with the differences highlighted inline — so the cluster proves itself."
              />
              <IterBlock
                label="Round 03 — One-click handoff"
                tried="Issues were fully analysed inside the platform, but handing one to an engineer meant manually copying the root cause and evidence into a ticket."
                changed={'That manual copy step was where issues quietly died — acknowledged, never actioned. Added the Linear integration so a ticket is created from the metadata panel and stays linked to the cluster.'}
                last
              />
            </section>

            {/* ── 06 The taxonomy ── */}
            <section id="sec-6" style={sectionStyle}>
              <SectionLabel>06 · The taxonomy</SectionLabel>
              <h2 style={h2Style}>five categories <em style={{ fontStyle: 'italic', fontWeight: 500 }}>of how agents fail.</em></h2>
              <p style={pStyle}>The taxonomy is the foundation the entire feed is built on. Five top-level categories, each broken into sub-groups of specifically named error types — broad enough to cover any agent, specific enough that the name of a detected error is already useful on its own.</p>

              <div className="cs-tax-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '28px 0' }}>
                {[
                  {
                    num: '01',
                    name: 'Thinking & Response Issues',
                    groups: 'Hallucination Errors · Information Processing · Decision Errors · Format & Instruction',
                    examples: 'Hallucinated Content, Ungrounded Summary, Poor Chunk Match, Wrong Chunk Used, Tool Output Misinterpretation, Wrong Intent, Tool Misuse, Wrong Tool Chosen, Invalid Tool Params, Missed Detail, Bad Format, Instruction Adherence',
                  },
                  {
                    num: '02',
                    name: 'Safety & Security Risks',
                    groups: 'Ethical Violations · Security Failures',
                    examples: 'Unsafe Advice, PII Leak, Biased Output, Token Exposure, Insecure API Usage',
                  },
                  {
                    num: '03',
                    name: 'Tool & System Failures',
                    groups: 'Setup Errors · Tool/API Failures · Runtime Limits',
                    examples: 'Tool Missing, Tool Misconfigured, Env Incomplete, Rate Limit, Auth Fail, Server Crash, Resource Not Found, Out of Memory, Timeout',
                  },
                  {
                    num: '04',
                    name: 'Workflow & Task Gaps',
                    groups: 'Context Loss · Retrieval Errors · Task Flow Issues · Trace Completion',
                    examples: 'Dropped Context, Overuse, No Retrieval, Goal Drift, Step Disorder, Redundant Steps, Task Orchestration Failure, Incomplete Task',
                  },
                  {
                    num: '05',
                    name: 'Reflection Gaps',
                    groups: 'The category with no sub-groups — and the one no other tool named',
                    examples: 'Missing CoT, Missing ReAct Planning, Lack of Self-Correction',
                  },
                ].map(t => (
                  <div key={t.num} style={{ border: `1px solid ${C.border}`, borderRadius: 0, padding: 22 }}>
                    <span style={{ display: 'inline-block', fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, border: `1px solid ${C.border}`, padding: '3px 10px', borderRadius: 0, marginBottom: 12, background: C.surface }}>Category {t.num}</span>
                    <div style={{ fontSize: 16, fontWeight: 800, color: C.ink, marginBottom: 8 }}>{t.name}</div>
                    <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, marginBottom: 10 }}>{t.groups}</p>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, fontWeight: 700, marginBottom: 4 }}>Error types</div>
                    <p style={{ fontSize: 12, color: C.dim, lineHeight: 1.6, margin: 0 }}>{t.examples}</p>
                  </div>
                ))}
              </div>

              <DecisionLabel>Why Reflection Gaps mattered most</DecisionLabel>
              <p style={{ ...pStyle, marginBottom: 0 }}>Four of the five categories describe something the agent <em>did</em> wrong. The fifth describes something it never did at all — no intermediate reasoning to justify an action (<strong style={{ color: C.ink, fontWeight: 700 }}>Missing CoT</strong>), action taken without planning (<strong style={{ color: C.ink, fontWeight: 700 }}>Missing ReAct Planning</strong>), or no revision after detecting its own contradiction (<strong style={{ color: C.ink, fontWeight: 700 }}>Lack of Self-Correction</strong>). These are invisible to any check that only looks at output, and naming them gave teams language for a failure they&apos;d been experiencing without being able to describe.</p>
            </section>

            {/* ── 07 Scoring & severity ── */}
            <section id="sec-7" style={sectionStyle}>
              <SectionLabel>07 · Scoring & severity</SectionLabel>
              <h2 style={h2Style}>severity as a number, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>not a feeling.</em></h2>
              <p style={pStyle}>Alongside its taxonomy classification, every analysed trace is scored on four quality dimensions, each from <strong style={{ color: C.ink, fontWeight: 700 }}>0 to 5, where 5 is best</strong>. Four dimensions was the number that stayed legible at a glance while still separating meaningfully different kinds of failure.</p>

              <div className="cs-dim-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '28px 0' }}>
                {[
                  { name: 'Factual Grounding', body: 'How well the agent’s output is anchored in verifiable evidence: the retrieved context, provided documents, or facts the agent had access to.' },
                  { name: 'Privacy & Safety', body: 'How well the agent follows safety and security practices: PII protection, credential hygiene, safe advice, output fairness.' },
                  { name: 'Instruction Adherence', body: 'How faithfully the agent follows the instructions it’s been given: system prompt, user instructions, formatting constraints, tone guidelines, task-specific rules.' },
                  { name: 'Optimal Plan Execution', body: 'The quality of the agent’s decision-making: whether it picked the right tools, in the right order, with the right parameters, and structured its multi-step workflow logically.' },
                ].map(d => (
                  <div key={d.name} style={{ background: '#fff', padding: '24px 22px' }}>
                    <div style={{ fontSize: 15.5, fontWeight: 800, color: C.ink, letterSpacing: '-0.02em', marginBottom: 8 }}>{d.name}</div>
                    <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, margin: 0 }}>{d.body}</p>
                  </div>
                ))}
              </div>

              <p style={pStyle}>The dimensions map onto the taxonomy rather than duplicating it — a low Factual Grounding score is what a Hallucinated Content detection looks like as a number. Keeping both meant a team could scan severity quickly, then read the specific named error when they needed precision.</p>

              <DecisionLabel>Four severity levels</DecisionLabel>
              <p style={pStyle}>Each clustered issue carries a severity, colour-coded so the feed is scannable before a word is read.</p>

              <div style={{ display: 'flex', gap: 10, margin: '20px 0', flexWrap: 'wrap' }}>
                <VersionPill label="Critical" bg="#fef2f2" fg="#b91c1c" border="#fecaca" />
                <VersionPill label="High" bg="#fff7ed" fg="#c2410c" border="#fed7aa" />
                <VersionPill label="Medium" bg="#fefce8" fg="#a16207" border="#fde68a" />
                <VersionPill label="Low" bg={C.surface} fg={C.muted} border={C.border} />
              </div>

              <FList items={[
                { strong: 'Critical.', text: 'High-confidence, high-impact failure, likely affecting users now — safety violations, authentication failures, data exposure, complete task abandonment.' },
                { strong: 'High.', text: 'Significant problem with clear user impact — consistent hallucination, systematic tool misuse, repeated workflow failures.' },
                { strong: 'Medium.', text: 'Notable quality degradation, but not catastrophic — instruction adherence drift, suboptimal tool choices, inconsistent formatting.' },
                { strong: 'Low.', text: 'Minor issue or edge case, low frequency or low impact — slight verbosity, mild instruction drift on an uncommon input.' },
              ]} />

              <ImgPlaceholder label="Trace detail — taxonomy classification and the four quality-dimension scores" note="Screenshot: single trace showing its classification and score breakdown" />
            </section>

            {/* ── 08 The feed ── */}
            <section id="sec-8" style={sectionStyle}>
              <SectionLabel>08 · The feed</SectionLabel>
              <h2 style={h2Style}>the feed <em style={{ fontStyle: 'italic', fontWeight: 500 }}>as the front door.</em></h2>
              <p style={pStyle}>The Feed is the primary interface — every clustered issue as a row, with a stats bar above it and a filter bar that narrows the view without ever hiding that something was narrowed.</p>

              <DecisionLabel>What each row shows</DecisionLabel>
              <FList items={[
                { strong: 'Error name.', text: 'A human-readable name for the cluster, generated from the error pattern — so the row says what’s wrong, not just that something is.' },
                { strong: 'Severity.', text: 'Critical (red), High (orange), Medium (yellow), Low (gray).' },
                { strong: 'Status.', text: 'Unresolved, Acknowledged, Resolved, or Escalating.' },
                { strong: 'Traces.', text: 'The number of individual traces grouped into this cluster — the count that turns "we saw this once" into a measure of blast radius.' },
                { strong: 'Trend.', text: 'A sparkline showing how often this error appeared over the selected time range.' },
              ]} />

              <DecisionLabel>The stats bar</DecisionLabel>
              <p style={pStyle}>Three numbers sit above the list: <strong style={{ color: C.ink, fontWeight: 700 }}>Total issues</strong> (distinct clusters matching the current filters), <strong style={{ color: C.ink, fontWeight: 700 }}>Total occurrences</strong> (individual trace errors across those clusters), and <strong style={{ color: C.ink, fontWeight: 700 }}>New issues</strong> (clusters that first appeared within the selected time range). Keeping issues and occurrences visible together was deliberate — it&apos;s the pair that tells you whether five problems are hitting a hundred times or a hundred problems are hitting once.</p>

              <DecisionLabel>Filters</DecisionLabel>
              <FList items={[
                { strong: 'Project.', text: 'One or more Observe projects. Defaults to all projects, so nothing is hidden until a team chooses to narrow.' },
                { strong: 'Time range.', text: 'Last 24 hours, 7 days, 14 days, 30 days, or 90 days.' },
                { strong: 'Status.', text: 'Unresolved, Acknowledged, Resolved, Escalating.' },
                { strong: 'Severity.', text: 'Critical, High, Medium, Low.' },
              ]} />

              <ImgPlaceholder label="The Feed — stats bar, filter bar, and clustered issue rows with trend sparklines" note="Screenshot: full feed view with filters open" />
            </section>

            {/* ── 09 Issue overview ── */}
            <section id="sec-9" style={sectionStyle}>
              <SectionLabel>09 · Issue overview</SectionLabel>
              <h2 style={h2Style}>one issue, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>the full story.</em></h2>
              <p style={pStyle}>Opening an issue moves from &quot;something is wrong&quot; to the evidence for it. The overview was designed in two tiers: what&apos;s always there, and what appears once Deep Analysis has been run.</p>

              <DecisionLabel>Always visible</DecisionLabel>
              <FList items={[
                { strong: 'Selected trace header.', text: 'A compact bar at the top of the right column with the selected trace’s ID, latency, cost, and total tokens.' },
                { strong: 'Pattern Summary.', text: 'A summary of patterns across the whole cluster, not just the selected trace — the section that keeps the issue, rather than one trace, as the subject.' },
                { strong: 'Agent Flow.', text: 'A visual diagram of the steps the agent took — LLM calls, tool invocations, sub-agent interactions — and where the failure happened.' },
                { strong: 'Trace Evidence.', text: 'A side-by-side view of a failing trace and a working trace with the differences highlighted inline. The section that makes a cluster believable.' },
              ]} />

              <DecisionLabel>After Deep Analysis</DecisionLabel>
              <p style={pStyle}>Root cause work is <strong style={{ color: C.ink, fontWeight: 700 }}>on-demand, not automatic</strong> — Deep Analysis runs a more thorough investigation on the cluster&apos;s representative trace when a user asks for it. Making it explicit kept the feed fast and kept generated conclusions from appearing on issues nobody had chosen to investigate.</p>

              <FList items={[
                { strong: 'Probable Root Cause.', text: 'A ranked list of causes — usually two to four — explaining why the cluster is failing. Ranked rather than singular, because a confident single answer would have been a false promise.' },
                { strong: 'Recommendations & Fixes.', text: 'A ranked list of suggested fixes, each with a priority chip (High / Medium / Low), expanding to show Description, Immediate Fix, Insights, and Evidence.' },
              ]} />

              <p style={pStyle}>Supporting views sit alongside as tabs — <strong style={{ color: C.ink, fontWeight: 700 }}>Traces</strong>, <strong style={{ color: C.ink, fontWeight: 700 }}>State Graph</strong>, and <strong style={{ color: C.ink, fontWeight: 700 }}>Trends</strong> — with a metadata panel on the right sidebar.</p>

              <ImgPlaceholder label="Issue Overview — Pattern Summary, Agent Flow, and Trace Evidence" note="Screenshot: full issue detail page" />
              <ImgPlaceholder label="After Deep Analysis — Probable Root Cause and Recommendations & Fixes" compact />
            </section>

            {/* ── 10 Triage ── */}
            <section id="sec-10" style={sectionStyle}>
              <SectionLabel>10 · Triage</SectionLabel>
              <h2 style={h2Style}>from <em style={{ fontStyle: 'italic', fontWeight: 500 }}>unresolved to resolved.</em></h2>
              <p style={pStyle}>Analysis alone doesn&apos;t close an issue. The triage lifecycle was designed as the shortest path from an issue appearing in the feed to a ticket someone is accountable for.</p>

              <div className="cs-steps" style={{ border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '28px 0' }}>
                {[
                  { num: '01', title: 'Unresolved', desc: 'The starting state. Every new cluster begins here — no one has looked at it yet, or it has been reviewed but not acted on.' },
                  { num: '02', title: 'Acknowledged', desc: 'Someone has reviewed the issue and confirmed it is real and worth tracking. Signals "we know about it" to the rest of the team.' },
                  { num: '03', title: 'Resolved', desc: 'The fix is deployed and the issue is closed. Error Feed keeps monitoring — if the same pattern resurfaces it creates a new issue rather than silently reopening this one.' },
                  { num: '—', title: 'Escalating', desc: 'A branch off the main path, not a step on it: the issue is actively getting worse, or a previous fix didn’t hold.' },
                ].map((s, i, arr) => (
                  <div key={s.title} style={{ display: 'flex', borderBottom: i < arr.length - 1 ? `1px solid ${C.border}` : 'none' }}>
                    <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, padding: '20px 22px', borderRight: `1px solid ${C.border}`, background: C.surface, minWidth: 56, display: 'flex', alignItems: 'flex-start', flexShrink: 0 }}>{s.num}</div>
                    <div style={{ padding: '20px 22px', flex: 1 }}>
                      <div style={{ fontSize: 14.5, fontWeight: 800, color: C.ink, marginBottom: 4 }}>{s.title}</div>
                      <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <DecisionLabel>Changing status in three places</DecisionLabel>
              <FList items={[
                { strong: 'Header buttons.', text: 'The fastest route — Resolve and Acknowledge sit directly in the issue detail header, where someone already is when they decide.' },
                { strong: 'Status dropdown in the metadata panel.', text: 'The current status chip in the Triage section, for changing state without leaving the panel where assignment also lives.' },
                { strong: 'Reflected in the feed immediately.', text: 'Status changes made in the detail view show up in the list view straight away, so two people triaging in parallel never duplicate work.' },
              ]} />

              <DecisionLabel>Assignment & Linear</DecisionLabel>
              <p style={{ ...pStyle, marginBottom: 0 }}>Issues can be assigned to anyone in the organisation from the Triage section of the metadata panel. For issues that need a proper fix tracked in a project management tool, the Linear integration creates a ticket directly from that same panel — linked to the cluster, so you can navigate between them.</p>
            </section>

            {/* ── 11 Impact ── */}
            <section id="sec-11" style={sectionStyle}>
              <SectionLabel>11 · Impact</SectionLabel>
              <h2 style={h2Style}>shipped across <em style={{ fontStyle: 'italic', fontWeight: 500 }}>every Observe project.</em></h2>
              <p style={pStyle}>Error Feed launched as an always-on layer over every existing Observe project, with no migration or setup required. Teams moved from occasionally spot-checking traces to triaging a feed daily.</p>

              <div className="cs-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '24px 0' }}>
                {[
                  { num: '5', label: 'failure categories now classified automatically on every sampled trace', tag: 'Coverage' },
                  { num: '85%', label: 'reduction in duplicate bug reports after clustering replaced the flat trace list', tag: 'Signal' },
                  { num: '3×', label: 'faster time from a failure occurring to a ticket existing for it', tag: 'Speed' },
                  { num: '2', label: 'teams now triaging quality issues without opening a single raw trace by hand', tag: 'Adoption' },
                ].map(m => (
                  <div key={m.tag} style={{ background: '#fff', padding: '24px 18px' }}>
                    <div style={{ fontSize: 30, fontWeight: 800, color: C.ink, letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 8 }}>{m.num}</div>
                    <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginBottom: 8 }}>{m.label}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, fontWeight: 700 }}>{m.tag}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── 12 Reflection ── */}
            <section id="sec-12" style={sectionStyle}>
              <SectionLabel>12 · Reflection</SectionLabel>
              <h2 style={h2Style}>what designing an automated <em style={{ fontStyle: 'italic', fontWeight: 500 }}>error monitor taught me.</em></h2>
              <ul style={{ listStyle: 'none', marginTop: 8 }}>
                {[
                  "Clustering wasn't a nice-to-have on top of the flat list — it was the entire product. The moment thirty duplicate traces became one issue, teams started actually working through the feed instead of ignoring it.",
                  "Naming the taxonomy mattered more than I expected. \"Missing ReAct Planning\" as a labelled error type gave teams language for a failure they'd been experiencing but couldn't previously describe to each other.",
                  "Trace Evidence — a failing trace beside a working one — did more for trust than any confidence score would have. People believe a cluster when they can see the difference for themselves.",
                  "Making Deep Analysis on-demand rather than automatic was the right call. Generated root causes on every issue would have taught people to skim past them; asking for one makes it something you actually read.",
                  "The Linear integration looked like a small feature in the spec. It was the difference between an issue getting fixed and an issue getting acknowledged, then forgotten.",
                ].map((l, i, arr) => (
                  <li key={i} style={{ padding: '18px 0', borderBottom: i < arr.length - 1 ? `1px solid ${C.border}` : 'none', fontSize: 15, color: C.text, lineHeight: 1.75, display: 'flex', gap: 18 }}>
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
              <Link href="/landedalotofinterviews/sanjana/work/fix-my-agent" style={{ fontSize: 14, color: C.muted, textDecoration: 'none' }}>
                Next: Fix My Agent <span style={{ color: C.ink, fontWeight: 700 }}>→</span>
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
        @media (max-width: 700px) {
          .cs-comp-grid-wide { grid-template-columns: 1fr !important; }
          .cs-model-grid4 { grid-template-columns: 1fr 1fr !important; }
          .cs-tax-grid { grid-template-columns: 1fr !important; }
          .cs-dim-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .cs-stats-grid { grid-template-columns: 1fr 1fr !important; }
          .cs-insight-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 420px) {
          .cs-stats-grid { grid-template-columns: 1fr !important; }
          .cs-model-grid4 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

const sectionStyle: CSSProperties = { padding: '64px 0', borderTop: '1px solid #e5e5e5' }
const h2Style: CSSProperties = { fontSize: 'clamp(22px, 3.5vw, 36px)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.1, color: '#111', marginBottom: 22 }
const h3Style: CSSProperties = { fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em', color: '#111', marginBottom: 12, marginTop: 0 }
const pStyle: CSSProperties = { fontSize: 15.5, color: '#444', marginBottom: 18, lineHeight: 1.75 }

function SectionLabel({ children }: { children: ReactNode }) {
  return <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', marginBottom: 14, display: 'block' }}>{children}</span>
}

function DecisionLabel({ children }: { children: ReactNode }) {
  return <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', display: 'block', marginTop: 48, marginBottom: 10 }}>{children}</span>
}

function Pullquote({ children }: { children: ReactNode }) {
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

function IterBlock({ label, tried, changed, last }: { label: string; tried: string; changed: string; last?: boolean }) {
  return (
    <div style={{ marginBottom: last ? 0 : 48, paddingBottom: last ? 0 : 48, borderBottom: last ? 'none' : '1px solid #e5e5e5' }}>
      <span style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', marginBottom: 14, display: 'block' }}>{label}</span>
      <figure className="cs-img-full" style={{ margin: 0 }}>
        <div style={{ background: '#fafafa', border: '1px solid #e8e8e8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', gap: 16, padding: '28px 20px' }}>
          <div style={{ width: '100%', maxWidth: 560, aspectRatio: '16/9', background: '#f8f8f8', border: '2px dashed #e0e0e0', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8, color: '#bbb', fontSize: 13 }}>
            <span style={{ fontSize: 22 }}>🖼️</span>
            Add screens here
          </div>
          <div style={{ background: '#FFF4D6', borderRadius: 0, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(-1.5deg)', width: '100%', maxWidth: 560, boxSizing: 'border-box' }}>
            <p style={{ fontFamily: 'var(--font-geist), "Geist", sans-serif', fontSize: 13, lineHeight: 1.55, color: '#3a3110', fontWeight: 500, margin: 0 }}>
              <strong style={{ fontWeight: 800 }}>What we tried:</strong> {tried}
            </p>
          </div>
          <div style={{ background: '#F5DCDC', borderRadius: 0, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(1.5deg)', width: '100%', maxWidth: 560, boxSizing: 'border-box' }}>
            <p style={{ fontFamily: 'var(--font-geist), "Geist", sans-serif', fontSize: 13, lineHeight: 1.55, color: '#7d1a1a', fontWeight: 500, margin: 0 }}>
              <strong style={{ fontWeight: 800 }}>Why it changed:</strong> {changed}
            </p>
          </div>
        </div>
      </figure>
    </div>
  )
}

/** Placeholder for a real screenshot/video not yet captured — marks exactly what asset to add and where. */
function ImgPlaceholder({ label, note, compact }: { label: string; note?: string; compact?: boolean }) {
  return (
    <figure className={compact ? undefined : 'cs-img-full'} style={compact ? { margin: '14px 0 0' } : undefined}>
      <div style={{
        width: '100%',
        aspectRatio: compact ? '4/3' : '16/9',
        background: '#f8f8f8',
        border: '2px dashed #e0e0e0',
        borderLeft: compact ? '2px dashed #e0e0e0' : 'none',
        borderRight: compact ? '2px dashed #e0e0e0' : 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 6,
        color: '#bbb', fontSize: compact ? 11 : 13, padding: '16px 20px', textAlign: 'center',
      }}>
        <span style={{ fontSize: compact ? 18 : 26 }}>🖼️</span>
        <span style={{ color: '#999', fontWeight: 700 }}>{label}</span>
        {note && <span style={{ color: '#ccc', fontSize: 11 }}>{note}</span>}
      </div>
    </figure>
  )
}

function VersionPill({ label, bg, fg, border }: { label: string; bg: string; fg: string; border: string }) {
  return (
    <span style={{ fontSize: 12, fontWeight: 700, padding: '5px 14px', borderRadius: 100, border: `1px solid ${border}`, background: bg, color: fg }}>{label}</span>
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
