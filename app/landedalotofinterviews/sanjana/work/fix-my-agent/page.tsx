import type { Metadata } from 'next'
import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import CaseRail, { type CaseRailSection } from '@/components/layout/CaseRail'

export const metadata: Metadata = {
  title: 'Fix My Agent — Sanjana Londhe',
  description: 'Designing the one-click path from a failed simulation run to the exact prompt change that fixes it.',
}

const SECTIONS: CaseRailSection[] = [
  { id: 'overview', label: 'overview' },
  { id: 'sec-1', num: '01', label: 'the gap' },
  { id: 'sec-2', num: '02', label: 'discovery' },
  { id: 'sec-3', num: '03', label: 'competitive' },
  { id: 'sec-4', num: '04', label: 'the mental model' },
  { id: 'sec-5', num: '05', label: 'iterations' },
  { id: 'sec-6', num: '06', label: 'what it reads' },
  { id: 'sec-7', num: '07', label: 'the suggestions panel' },
  { id: 'sec-8', num: '08', label: 'the fix loop' },
  { id: 'sec-9', num: '09', label: 'optimize my agent' },
  { id: 'sec-10', num: '10', label: 'platform' },
  { id: 'sec-11', num: '11', label: 'impact' },
  { id: 'sec-12', num: '12', label: 'reflection' },
]

const C = {
  ink: '#111', text: '#444', muted: '#777', dim: '#bbb',
  border: '#e5e5e5', surface: '#f8f8f8',
}

export default function FixMyAgentPage() {
  return (
    <div style={{ background: '#fff' }}>
      <div style={{ display: 'flex', background: '#fff' }}>
        <CaseRail
          title="Fix My Agent"
          role="Sole product designer"
          timeline="May 2026 – Jun 2026 · FutureAGI"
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
            {['Product Design', 'AI Platform', 'Simulation', 'FutureAGI'].map(t => (
              <span key={t} style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.muted, border: `1px solid ${C.border}`, padding: '5px 14px', borderRadius: 0}}>{t}</span>
            ))}
          </div>

          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.03em', color: C.ink, marginBottom: 18 }}>
            from failed run <em style={{ fontStyle: 'italic', fontWeight: 500 }}>to fixed agent, in one click.</em>
          </h1>

          <p style={{ fontSize: 18, lineHeight: 1.7, color: C.muted, maxWidth: 640, marginBottom: 32 }}>
            Simulation surfaced failing calls by the dozen, but turning a failure into a fix was still a manual, read-every-call slog. I designed <strong style={{ color: C.text, fontWeight: 700 }}>Fix My Agent</strong> — a post-run analysis that reads call details, system metrics, and evaluation results together, and returns a prioritized list of exactly what to change.
          </p>
        </div>

        <div className="cs-hero-cover">
          <ImgPlaceholder label="Fix My Agent — prioritized suggestions panel after a simulation run" note="Hero screenshot/video: side panel with a suggestion expanded" />
        </div>
      </header>

        <article>
          <div className="cs-body">

            {/* ── Overview ── */}
            <section id="overview" style={{ paddingTop: 48, paddingBottom: 64 }}>
              <div className="cs-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '0 0 40px' }}>
                {[
                  { num: '3', desc: 'data sources read together — call details, system metrics, and evaluation metrics', tag: 'Analysis' },
                  { num: '6', desc: 'optimizer algorithms available when a manual prompt edit isn’t precise enough', tag: 'Optimization' },
                  { num: '1', desc: 'click from a completed execution to a prioritized list of what to fix', tag: 'Entry point' },
                  { num: 'Loop', desc: 'fix → re-run → compare to baseline — validating the change is part of the flow, not a separate task', tag: 'Workflow' },
                ].map((s, i) => (
                  <div key={i} style={{ padding: '24px 20px', borderRight: i < 3 ? `1px solid ${C.border}` : 'none' }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: C.ink, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 8 }}>{s.num}</div>
                    <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginBottom: 8 }}>{s.desc}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, fontWeight: 700 }}>{s.tag}</div>
                  </div>
                ))}
              </div>

              <Snapshot rows={[
                ['Role', 'Sole product designer — analysis surface, suggestions panel, and the optimization hand-off'],
                ['Team', '1 designer (me) + 2 ML engineers + 1 PM'],
                ['Timeline', 'May 2026 – Jun 2026'],
                ['Platform', 'FutureAGI (web app)'],
                ['Surfaces', 'Fix My Agent entry point, suggestions side panel, View issue call examples, Optimize My Agent configuration'],
                ['Connects to', 'Simulation (source executions), system prompt / agent configuration, Evaluations, Optimization runs'],
              ]} />
            </section>

            {/* ── 01 The gap ── */}
            <section id="sec-1" style={sectionStyle}>
              <SectionLabel>01 · The gap</SectionLabel>
              <h2 style={h2Style}>a failed run told you <em style={{ fontStyle: 'italic', fontWeight: 500 }}>nothing about what to do next.</em></h2>
              <p style={pStyle}>Simulation could tell teams a run underperformed and roughly where. Turning that into an actual fix still meant reviewing calls one at a time, guessing at a pattern, and rewriting a system prompt by feel.</p>
              <p style={pStyle}>Nothing connected what the call metrics showed, what the conversations contained, and what the evaluation scores said — three sources of truth, read separately, if they were read at all.</p>
              <p style={{ ...pStyle, marginBottom: 12 }}>Three gaps defined the problem space:</p>
              <FList items={[
                { strong: 'Failures were dozens of individual calls, not a pattern.', text: 'A 200-call simulation with a 15% failure rate meant thirty conversations to review by hand before anyone could say what was actually wrong.' },
                { strong: 'The fix was a guess, not a recommendation.', text: 'Teams edited the system prompt based on the last call they had reviewed, not the pattern across all of them — with no way to know if the edit addressed the real cause.' },
                { strong: 'Validating a fix meant restarting the loop by hand.', text: 'Re-running and comparing against the previous run was entirely manual, so teams often shipped a guessed fix without ever confirming it worked.' },
              ]} />
            </section>

            {/* ── 02 Discovery ── */}
            <section id="sec-2" style={sectionStyle}>
              <SectionLabel>02 · Discovery</SectionLabel>
              <h2 style={h2Style}>four things we learned <em style={{ fontStyle: 'italic', fontWeight: 500 }}>from the research.</em></h2>
              <p style={pStyle}>Sessions with the evaluators and ML engineers who were manually diagnosing failed runs revealed four patterns that shaped every design decision that followed.</p>

              <div className="cs-insight-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, margin: '32px 0' }}>
                {[
                  { icon: '📞', title: 'Nobody reviews thirty calls twice', body: 'The first pass happened. The second, to confirm a fix actually addressed the pattern, almost never did — teams shipped and hoped.', bg: '#ffe066', ink: '#241f00', mute: '#2b2500', rotate: -2 },
                  { icon: '🎯', title: 'The real fix is rarely the obvious one', body: 'Teams often fixed the symptom in the call they happened to open, not the structural cause affecting the most calls.', bg: '#FFC9C9', ink: '#5c1010', mute: '#6b1a1a', rotate: 1.5 },
                  { icon: '📊', title: 'Metrics and evals were read separately', body: 'Connection rates lived in one view, latency and CSAT in another, evaluation results in a third — nobody was cross-referencing all three to find the real pattern.', bg: '#a8e6cf', ink: '#0f3d2b', mute: '#164a35', rotate: -1.5 },
                  { icon: '🔁', title: 'A fix without a re-run is a guess with confidence', body: 'Editing a prompt and shipping it without re-running the same simulation meant teams were often wrong and had no way to know it.', bg: '#c9d8ff', ink: '#131b3a', mute: '#1d2a52', rotate: 2 },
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

              <Pullquote>The insight that shaped everything: a failure list is not a fix. Someone still has to turn thirty calls into one sentence — that&apos;s the work the tool had to do.</Pullquote>
            </section>

            {/* ── 03 Competitive landscape ── */}
            <section id="sec-3" style={sectionStyle}>
              <SectionLabel>03 · Competitive landscape</SectionLabel>
              <h2 style={h2Style}>six tools. <em style={{ fontStyle: 'italic', fontWeight: 500 }}>all stop at the score.</em></h2>
              <p style={pStyle}>We audited six products with the closest overlap to what we were building. Each solved a real problem — but every one of them stopped at showing a failing score or a raw transcript, and left the pattern-finding to a human reading one call at a time.</p>

              <div className="cs-comp-grid-wide" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '24px 0' }}>
                {[
                  { name: 'Braintrust', focus: 'Eval, Tracing & Logging', good: 'Strong tracing and logging with dataset management for post-hoc analysis of failing runs.', gap: 'Surfaces what failed, not what to change. No prioritized recommendation list, and no loop into automated prompt optimization.' },
                  { name: 'Vellum', focus: 'Prompt Engineering Workbench', good: 'Side-by-side prompt version comparison with structured testing against sample inputs.', gap: 'Comparison is manual and per-prompt — no automatic analysis of a batch of failures that tells you which change addresses the most calls.' },
                  { name: 'PromptLayer', focus: 'Prompt Versioning & Analytics', good: 'Solid version control and usage analytics across prompt iterations.', gap: 'Tracks what changed, not what should change. No failure grouping, no fix recommendations, no re-run-and-compare loop.' },
                  { name: 'Maxim AI', focus: 'Agent Eval, Simulation & Observability', good: 'Broad quality suite spanning simulation, evals, and observability dashboards in one place.', gap: 'Diagnosis stops at the failing eval score. Getting from that score to a specific prompt edit is still a manual read of the underlying conversation.' },
                  { name: 'LangSmith', focus: 'LLM Observability & Eval', good: 'Deep tracing and dataset-based regression testing across prompt versions.', gap: 'Built for engineers who already have a hypothesis to test. No automatic, prioritized suggestion list generated from a batch of failing runs.' },
                  { name: 'Humanloop', focus: 'Prompt Management & Evaluation', good: 'Clean prompt versioning with human feedback loops and evaluation scoring built in.', gap: 'Human feedback is manual by design — no automated cross-reference of call metrics, system metrics, and eval results into a ranked list of what to fix.' },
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
                  Every tool in this space stops at showing a failing score, and leaves the pattern-finding to a human. Fix My Agent reads call details, system metrics, and evaluation results <strong style={{ color: '#fff' }}>together</strong>, returns a prioritized breakdown of what&apos;s failing and how many calls it affected, and closes the loop by <strong style={{ color: '#fff' }}>re-running the same simulation and comparing against baseline.</strong>
                </p>
              </div>
            </section>

            {/* ── 04 The mental model ── */}
            <section id="sec-4" style={sectionStyle}>
              <SectionLabel>04 · The mental model</SectionLabel>
              <h2 style={h2Style}>three inputs, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>one prioritized list.</em></h2>
              <p style={pStyle}>Before any screen design, the fundamental architecture question was: what does a human actually need to go from &quot;this run underperformed&quot; to &quot;here&apos;s the exact prompt change&quot;? The answer meant reading three sources together, then prioritizing what came out.</p>

              <div className="cs-model-grid4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '28px 0' }}>
                {[
                  { num: 'Input 01', title: 'Call details', body: 'Total calls, connected calls, and connection rate for the run — the quantitative signal for where in the funnel calls are being lost.' },
                  { num: 'Input 02', title: 'System metrics', body: 'CSAT scores, agent latency, and WPM (words per minute) — the behavioural signal for how the agent sounded, not just whether it succeeded.' },
                  { num: 'Input 03', title: 'Evaluation metrics', body: 'Results from the evaluations attached to the simulation — the quality signal, cross-referenced against the other two.' },
                  { num: 'Output', title: 'Prioritized issues', body: 'A ranked list, each with an issue description, a recommended fix, a priority, and the number of calls that showed the issue.' },
                ].map(b => (
                  <div key={b.num} style={{ background: '#fff', padding: '26px 22px' }}>
                    <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, marginBottom: 10 }}>{b.num}</div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: C.ink, letterSpacing: '-0.02em', marginBottom: 8 }}>{b.title}</div>
                    <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, margin: 0 }}>{b.body}</p>
                  </div>
                ))}
              </div>

              <DecisionLabel>The big call</DecisionLabel>
              <h3 style={h3Style}>pair every priority <em style={{ fontStyle: 'italic', fontWeight: 500 }}>with a count</em></h3>
              <p style={pStyle}>The most contested decision was whether a priority label was enough on its own. A clean High / Medium / Low list is easy to scan — but a label is an opinion, and teams pushed back on opinions they couldn&apos;t audit.</p>
              <Pullquote>&quot;High priority&quot; is a judgement you either accept or argue with. &quot;High priority, 34 of 200 calls&quot; is a judgement with its own evidence attached.</Pullquote>
              <p style={{ ...pStyle, marginBottom: 0 }}>So every suggestion carries both: a <strong style={{ color: C.ink, fontWeight: 700 }}>priority</strong> and an <strong style={{ color: C.ink, fontWeight: 700 }}>affected calls</strong> count. The label gives a fast read; the number lets someone disagree with the ordering and still act on the right thing.</p>
            </section>

            {/* ── 05 Iterations ── */}
            <section id="sec-5" style={sectionStyle}>
              <SectionLabel>05 · Iterations</SectionLabel>
              <h2 style={h2Style}>three rounds <em style={{ fontStyle: 'italic', fontWeight: 500 }}>before the beta build.</em></h2>
              <p style={pStyle}>The design went through three distinct rounds before shipping. Each surfaced something the previous one couldn&apos;t — from ranking, to trust, to closing the loop.</p>

              <IterBlock
                label="Round 01 — Raw list first"
                tried="A flat list of every failure pattern detected, sorted by when it was first seen in the run."
                changed="Teams saw fifteen line items for what was really three underlying problems phrased differently. Collapsed matching patterns and added priority plus an affected-calls count to every row."
              />
              <IterBlock
                label="Round 02 — Evidence on demand"
                tried="Each suggestion shown as a one-line recommendation, with the underlying calls not reachable from the panel at all."
                changed="Teams didn't trust a suggestion they couldn't verify. Added View issue, which opens the specific call examples behind that suggestion."
              />
              <IterBlock
                label="Round 03 — Close the loop"
                tried="Suggestions ended at 'here's what to change' — re-running and comparing was left entirely to the user."
                changed={'Teams implemented a fix and had no fast way to confirm it worked, so many never re-ran at all. Made re-run and compare-to-baseline the documented last step of the flow, and added Optimize My Agent for issues a manual edit couldn’t reach.'}
                last
              />
            </section>

            {/* ── 06 What it reads ── */}
            <section id="sec-6" style={sectionStyle}>
              <SectionLabel>06 · What it reads</SectionLabel>
              <h2 style={h2Style}>three sources, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>cross-referenced.</em></h2>
              <p style={pStyle}>Once a simulation completes, the <strong style={{ color: C.ink, fontWeight: 700 }}>Fix My Agent</strong> button sits in the top-right of the execution page. The entry point is one click, and the analysis behind it reads all three sources together rather than one at a time.</p>

              <FList items={[
                { strong: 'Call details.', text: 'Total calls, connected calls, and connection rate for this run — establishing where calls are being lost before any conversation is opened.' },
                { strong: 'System metrics.', text: 'CSAT scores, agent latency, and WPM. Latency and speaking rate turned out to matter as much as correctness for voice agents — an agent that is right but slow still fails the call.' },
                { strong: 'Evaluation metrics.', text: 'Results from the evaluations attached to the simulation, which is what lets a detected pattern be confirmed as real rather than a one-off.' },
              ]} />

              <p style={pStyle}>Designing around these three specifically — rather than a generic &quot;analyse the run&quot; — is what made the output concrete. Suggestions could name latency, brevity, or turn-taking because the analysis had the metrics to say so.</p>

              <ImgPlaceholder label="Execution detail page — Fix My Agent button in the top-right" note="Screenshot: completed execution with the entry point visible" />
            </section>

            {/* ── 07 The suggestions panel ── */}
            <section id="sec-7" style={sectionStyle}>
              <SectionLabel>07 · The suggestions panel</SectionLabel>
              <h2 style={h2Style}>a side panel, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>not another page.</em></h2>
              <p style={pStyle}>Clicking Fix My Agent opens a side panel over the execution page rather than navigating away. That was deliberate: the run&apos;s own metrics stay visible behind the panel, so a suggestion is always read in the context of the results that produced it.</p>

              <DecisionLabel>What every suggestion carries</DecisionLabel>
              <FList items={[
                { strong: 'Issue description.', text: 'What’s wrong — in plain language, describing the pattern rather than restating a metric.' },
                { strong: 'Recommended fix.', text: 'What to change. Specific enough to act on directly in the system prompt.' },
                { strong: 'Priority.', text: 'High, Medium, or Low.' },
                { strong: 'Affected calls.', text: 'The number of calls that showed this issue — the count that turns "the agent sounds off sometimes" into a measurable claim.' },
                { strong: 'View issue.', text: 'Opens the specific call examples behind the suggestion, so the pattern can be verified rather than trusted.' },
              ]} />

              <DecisionLabel>Suggestions name a lever, not a symptom</DecisionLabel>
              <p style={pStyle}>The category names that came out of this were deliberately phrased as actions — <strong style={{ color: C.ink, fontWeight: 700 }}>Aggressively Reduce Pipeline Latency</strong>, <strong style={{ color: C.ink, fontWeight: 700 }}>Enforce Strict Response Brevity</strong>, <strong style={{ color: C.ink, fontWeight: 700 }}>Tune End-of-Speech Detection</strong>. Naming the lever rather than the symptom meant a reader could tell what they&apos;d be doing before opening anything.</p>

              <ImgPlaceholder label="Suggestions panel — prioritized issues with priority, affected calls, and View issue" note="Screenshot: full side panel for a completed execution" />
              <ImgPlaceholder label="View issue — the specific call examples behind a suggestion" compact />
            </section>

            {/* ── 08 The fix loop ── */}
            <section id="sec-8" style={sectionStyle}>
              <SectionLabel>08 · The fix loop</SectionLabel>
              <h2 style={h2Style}>fix, re-run, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>compare.</em></h2>
              <p style={pStyle}>A suggestion is only worth as much as the change it produces. The flow was designed end-to-end so that verifying a fix is the documented last step, not an optional extra someone remembers to do.</p>

              <div className="cs-steps" style={{ border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '28px 0' }}>
                {[
                  { num: '01', title: 'Open the execution detail page', desc: 'Available as soon as the simulation completes — the analysis needs a finished run to read.' },
                  { num: '02', title: 'Click Fix My Agent', desc: 'Top-right of the execution page. The suggestions side panel opens over the results.' },
                  { num: '03', title: 'Review the suggestions', desc: 'Each with its description, recommended fix, priority, and affected call count.' },
                  { num: '04', title: 'Click View issue for examples', desc: 'Opens the specific calls behind a suggestion, so the pattern can be confirmed before acting on it.' },
                  { num: '05', title: 'Implement the change in the system prompt', desc: 'The recommended fixes are written to be applied directly to the agent’s prompt or configuration.' },
                  { num: '06', title: 'Re-run the simulation', desc: 'Same scenarios, same personas, updated prompt — the only way to know whether the change actually moved anything.' },
                  { num: '07', title: 'Compare metrics to baseline', desc: 'The execution dashboard is where the previous run becomes the reference point, turning "I think that helped" into a number.' },
                ].map((s, i, arr) => (
                  <div key={s.num} style={{ display: 'flex', borderBottom: i < arr.length - 1 ? `1px solid ${C.border}` : 'none' }}>
                    <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, padding: '20px 22px', borderRight: `1px solid ${C.border}`, background: C.surface, minWidth: 56, display: 'flex', alignItems: 'flex-start', flexShrink: 0 }}>{s.num}</div>
                    <div style={{ padding: '20px 22px', flex: 1 }}>
                      <div style={{ fontSize: 14.5, fontWeight: 800, color: C.ink, marginBottom: 4 }}>{s.title}</div>
                      <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <ImgPlaceholder label="Execution dashboard — updated run compared against baseline" note="Screenshot: before/after metrics for the same simulation" />
            </section>

            {/* ── 09 Optimize My Agent ── */}
            <section id="sec-9" style={sectionStyle}>
              <SectionLabel>09 · Optimize My Agent</SectionLabel>
              <h2 style={h2Style}>when a manual edit <em style={{ fontStyle: 'italic', fontWeight: 500 }}>isn&apos;t precise enough.</em></h2>
              <p style={pStyle}>For issues where the fix isn&apos;t a single obvious edit, <strong style={{ color: C.ink, fontWeight: 700 }}>Optimize My Agent</strong> — launched from inside the Fix My Agent panel — runs an automated search across prompt variations instead of hand-editing and hoping.</p>

              <DecisionLabel>Four configuration fields</DecisionLabel>
              <FList items={[
                { strong: 'Name.', text: 'Label for this optimization run, so results stay traceable to what was being tested.' },
                { strong: 'Optimizer.', text: 'The algorithm that generates and evaluates prompt variations.' },
                { strong: 'Language model.', text: 'The LLM used for the optimization — the teacher model.' },
                { strong: 'Parameters.', text: 'Optimizer-specific settings, revealed only once an optimizer is chosen so the panel never shows more than is relevant.' },
              ]} />

              <DecisionLabel>Six optimizers, described by method</DecisionLabel>
              <p style={pStyle}>Rather than labelling algorithms &quot;fast&quot; or &quot;best&quot; — which would have made the choice about trust rather than fit — each is described by what it actually does, so a user can match the method to the failure in front of them.</p>

              <div className="cs-opt-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '24px 0' }}>
                {[
                  { name: 'Random Search', body: 'Generates random prompt variations using a teacher model.' },
                  { name: 'Bayesian Search', body: 'Uses Bayesian optimization to intelligently select few-shot examples.' },
                  { name: 'Meta-Prompt', body: 'Analyzes failed examples, formulates hypotheses, and rewrites the prompt.' },
                  { name: 'ProTeGi', body: 'Generates critiques of failures and applies targeted improvements.' },
                  { name: 'PromptWizard', body: 'Combines mutation with different “thinking styles”, then critiques.' },
                  { name: 'GEPA', body: 'Uses evolutionary algorithms with reflective learning and mutation strategies.' },
                ].map(o => (
                  <div key={o.name} style={{ border: `1px solid ${C.border}`, borderRadius: 0, padding: 20 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 800, color: C.ink, marginBottom: 6 }}>{o.name}</div>
                    <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, margin: 0 }}>{o.body}</p>
                  </div>
                ))}
              </div>

              <p style={{ ...pStyle, marginBottom: 0 }}>Six felt like too many choices in the first review. It wasn&apos;t — a failure caused by a bad few-shot example and one caused by a structurally wrong prompt need genuinely different search strategies, and collapsing them to a single default would have quietly capped quality on exactly the hard cases this surface exists for.</p>

              <ImgPlaceholder label="Optimize My Agent — optimizer selection with algorithm-specific parameters" note="Screenshot: optimization run configuration" />
            </section>

            {/* ── 10 Platform connections ── */}
            <section id="sec-10" style={sectionStyle}>
              <SectionLabel>10 · Platform connections</SectionLabel>
              <h2 style={h2Style}>the natural next step <em style={{ fontStyle: 'italic', fontWeight: 500 }}>after a run finishes.</em></h2>
              <p style={pStyle}>Fix My Agent wasn&apos;t designed as a standalone diagnostic — it was designed as the hand-off between a completed run and the configuration that produced it. Four systems meet at that hand-off.</p>

              <div className="cs-platform-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, margin: '24px 0' }}>
                {[
                  { Icon: IconDeviceDesktop, name: 'Simulation', desc: 'Every analysis starts from a completed simulation execution — Fix My Agent is a post-execution step on that page, not a separate tool to open.' },
                  { Icon: IconFileText, name: 'System prompt', desc: 'Recommended fixes are written to be applied directly to the agent’s system prompt and configuration, which is what the next run tests.' },
                  { Icon: IconCircleCheck, name: 'Evaluations', desc: 'Suggestions are only as good as the evaluations attached to a run — those results are one of the three inputs the analysis reads.' },
                  { Icon: IconWrench, name: 'Optimization runs', desc: 'For issues too nuanced for a manual edit, Optimize My Agent launches an automated search across prompt variations.' },
                ].map(c => (
                  <div key={c.name} style={{ padding: 16, border: `1px solid ${C.border}`, borderRadius: 0}}>
                    <c.Icon style={{ display: 'block', width: 20, height: 20, color: C.ink, marginBottom: 10 }} />
                    <div style={{ fontSize: 12.5, fontWeight: 800, color: C.ink, marginBottom: 3 }}>{c.name}</div>
                    <p style={{ fontSize: 12.5, color: C.muted, margin: 0, lineHeight: 1.5 }}>{c.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── 11 Impact ── */}
            <section id="sec-11" style={sectionStyle}>
              <SectionLabel>11 · Impact</SectionLabel>
              <h2 style={h2Style}>the most-loved feature <em style={{ fontStyle: 'italic', fontWeight: 500 }}>in the Simulation beta.</em></h2>
              <p style={pStyle}>Fix My Agent shipped as a direct extension of Simulation. Evaluators stopped opening individual calls as a first step and started opening the suggestions panel instead.</p>

              <div className="cs-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '24px 0' }}>
                {[
                  { num: '70%', label: 'less time spent manually reviewing calls to diagnose a failing run', tag: 'Efficiency' },
                  { num: '3', label: 'data sources cross-referenced automatically, previously read separately if at all', tag: 'Analysis' },
                  { num: '1', label: 'click from a completed execution to a prioritized fix list', tag: 'Entry point' },
                  { num: '★', label: 'most-loved feature in the Simulation beta, per user feedback', tag: 'Reception' },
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
              <h2 style={h2Style}>what designing a fix, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>not just a diagnosis, taught me.</em></h2>
              <ul style={{ listStyle: 'none', marginTop: 8 }}>
                {[
                  "Pairing every priority with an affected-calls count was the decision that made the panel trustworthy. A label alone is an opinion; a label with a number is an argument someone can check.",
                  "View issue wasn't optional. A recommendation without the calls behind it got treated as a guess, no matter how confident the copy sounded.",
                  "Naming suggestions as actions — \"Enforce Strict Response Brevity\" rather than \"responses too long\" — meant a reader knew what they'd be doing before opening anything.",
                  "Closing the loop back into a re-run and a baseline comparison was the difference between a diagnostic tool and a fix-verification tool. Teams didn't trust a suggestion until they could watch the number move.",
                  "This started as one button on an existing page. It became a surface people opened as often as the run results themselves — sometimes the most valuable design work is turning an existing surface's output into somebody's next action.",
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
        @media (max-width: 700px) {
          .cs-comp-grid-wide { grid-template-columns: 1fr !important; }
          .cs-model-grid4 { grid-template-columns: 1fr 1fr !important; }
          .cs-opt-grid { grid-template-columns: 1fr !important; }
          .cs-platform-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .cs-stats-grid { grid-template-columns: 1fr 1fr !important; }
          .cs-insight-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 420px) {
          .cs-stats-grid { grid-template-columns: 1fr !important; }
          .cs-model-grid4 { grid-template-columns: 1fr !important; }
          .cs-platform-grid { grid-template-columns: 1fr !important; }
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

type IconProps = { style?: CSSProperties }

function IconCircleCheck({ style }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
      <path d="M9 12l2 2l4 -4" />
    </svg>
  )
}

function IconDeviceDesktop({ style }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M3 5a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1v-10" />
      <path d="M7 20h10" />
      <path d="M9 16v4" />
      <path d="M15 16v4" />
    </svg>
  )
}

function IconWrench({ style }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M7 10a4 4 0 1 0 5.708 -3.612l-3.15 3.15l-2.122 -.708l-.708 -2.122l3.15 -3.15a4 4 0 0 0 -2.878 6.442z" />
      <path d="M9.4 12.6l-6.4 6.4l2 2l6.4 -6.4" />
    </svg>
  )
}

function IconFileText({ style }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M14 3v4a1 1 0 0 0 1 1h4" />
      <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" />
      <path d="M9 9h1" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
    </svg>
  )
}
