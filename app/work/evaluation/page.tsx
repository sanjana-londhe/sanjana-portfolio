import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import LazyVideo from '@/components/work/LazyVideo'

export const metadata: Metadata = {
  title: 'Evaluation: the quality layer for AI outputs — Sanjana Londhe',
  description: 'Designing FutureAGI Evaluation — the quality layer that turns "does this seem right?" into a number you can track, compare, automate, and gate a release on.',
}

const C = {
  ink: '#111', text: '#444', muted: '#777', dim: '#bbb',
  border: '#e5e5e5', surface: '#f8f8f8',
}

export default function EvaluationPage() {
  return (
    <div style={{ background: 'var(--paper)' }}>
      <div style={{ background: 'var(--paper)', maxWidth: 1180, margin: '0 auto' }}>

      {/* ── Full-width hero ── */}
      <header className="cs-hero-zone">
        <div className="cs-hero-inner">
          <div style={{ marginBottom: 20 }}>
            <Link href="/work" style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted, textDecoration: 'none' }}>
              ← All work
            </Link>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
            {['Product Design', 'AI Platform', 'Evaluation', 'FutureAGI'].map(t => (
              <span key={t} style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.muted, border: `1px solid ${C.border}`, padding: '5px 14px', borderRadius: 0}}>{t}</span>
            ))}
          </div>

          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 700, lineHeight: 1.06, letterSpacing: '-0.03em', color: C.ink, marginBottom: 18 }}>
            Evaluation: <em style={{ fontWeight: 400, fontStyle: 'normal' }}>the quality layer for AI outputs.</em>
          </h1>

          <p style={{ fontSize: 18, lineHeight: 1.7, color: C.muted, maxWidth: 640, marginBottom: 32 }}>
            AI teams were shipping and judging quality by user complaints and support tickets. I designed <strong style={{ color: C.text, fontWeight: 600 }}>Evaluation</strong>, the quality layer that turns &quot;does this seem right?&quot; into a number you can track, compare, automate, and gate a release on — one template definition, running the same way across datasets, tracing, and simulations.
          </p>
        </div>

        <div className="cs-hero-cover">
          <LazyVideo
            src="/videos/evaluation-thumbnail.mp4"
            caption="Evaluation — type-filtered library, detail page with 4 tabs, test modes, and results"
            figureStyle={{ margin: 0 }}
          />
        </div>
      </header>

        <article>
          <div className="cs-body">

            {/* ── Overview ── */}
            <section id="overview" style={{ paddingTop: 48, paddingBottom: 64 }}>
              <div className="cs-split">
                <div className="cs-split-label">Overview</div>
                <div>
                  <div className="cs-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', border: `1px solid ${C.border}`, borderRadius: 8, overflow: 'hidden', margin: '0 0 24px' }}>
                    {[
                      { num: '3', desc: 'eval types — Code, LLM-as-Judge, Agent Evaluator', tag: 'Types' },
                      { num: '4', desc: 'test modes — Dataset, Tracing, Simulation, Custom JSON', tag: 'Testing' },
                      { num: '4', desc: 'tabs per eval — Details, Usage, Feedback, Ground Truth', tag: 'Detail page' },
                    ].map((s, i) => (
                      <div key={i} style={{ padding: '20px 18px', borderRight: i < 2 ? `1px solid ${C.border}` : 'none' }}>
                        <div style={{ fontSize: 26, fontWeight: 700, color: C.ink, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 8 }}>{s.num}</div>
                        <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginBottom: 8 }}>{s.desc}</div>
                        <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, fontWeight: 600 }}>{s.tag}</div>
                      </div>
                    ))}
                  </div>

                  <Snapshot rows={[
                    ['Role', 'Sole product designer — research, library taxonomy, and all 7 core interactions end to end'],
                    ['Team', '1 designer (me) + PM + engineering + ML team'],
                    ['Key constraint', 'One eval template definition had to work identically across all four test surfaces — the same "Groundedness" check means the same thing whether you’re testing it on a dataset or mapping it from a live trace'],
                  ]} />
                </div>
              </div>
            </section>

            {/* ── 01 Context ── */}
            <section id="sec-1" style={sectionStyle}>
              <div className="cs-split">
                <div className="cs-split-label">Context</div>
                <div>
                  <h2 style={h2Style}>shipping AI and <em style={{ fontWeight: 400, fontStyle: 'normal' }}>hoping for the best.</em></h2>
                  <p style={pStyle}>Most AI teams treated quality as something you discover in production. A prompt changes, a model updates, a feature ships — and whether any of it was actually better gets answered by user complaints and support tickets. The root problem is that &quot;good&quot; for AI output is a judgment call, and without a fixed definition, that judgment changes every time a different person makes it.</p>
                  <p style={pStyle}>Evaluation turns that judgment into a measurement. You define what &quot;good&quot; means once, as an eval template, and the platform applies it to every response the same way, every time. The score is repeatable. The bar is fixed. And when the bar is fixed, you can actually track whether you&apos;re getting better.</p>
                  <p style={{ ...pStyle, marginBottom: 0 }}>The goal was to make &quot;is this good?&quot; a question with a consistent answer — regardless of who&apos;s asking, on what dataset, on which day.</p>
                </div>
              </div>
            </section>

            {/* ── 02 Discovery ── */}
            <section id="sec-2" style={sectionStyle}>
              <div className="cs-split">
                <div className="cs-split-label">Discovery</div>
                <div>
                  <h2 style={h2Style}>four ways teams <em style={{ fontWeight: 400, fontStyle: 'normal' }}>were flying blind.</em></h2>
                  <p style={pStyle}>Sessions with the teams already running ad hoc QA on their own AI features surfaced four patterns that shaped every design decision that followed.</p>

                  <div className="cs-insight-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, margin: '28px 0 0' }}>
                    {[
                      { title: "Spot-checks weren't representative", body: 'Teams reviewed a few outputs before a release and called it QA. The outputs they picked were almost always the ones they expected to be fine — confirming beliefs, not finding gaps.', rotate: -2 },
                      { title: 'Regressions invisible until production', body: 'A prompt change that improved tone often degraded factual accuracy. Without consistent measurement, these trade-offs were invisible until users noticed them.', rotate: 1.5 },
                      { title: 'A/B decided on feel, not data', body: '"This sounds better" was the most common basis for a deployment decision. Without the same eval applied to both versions, "sounds better" couldn’t be trusted.', rotate: -1.5 },
                      { title: 'No way to disagree with an eval result', body: 'Even where teams ran evals, if the score seemed wrong there was no mechanism to say so, record it, or use that disagreement to improve the evaluator itself.', rotate: 2 },
                    ].map(c => (
                      <div key={c.title} style={{
                        background: '#ffe066',
                        borderRadius: 8,
                        padding: '20px 18px',
                        boxShadow: '3px 6px 12px rgba(0,0,0,0.16)',
                        transform: `rotate(${c.rotate}deg)`,
                      }}>
                        <div style={{ fontFamily: 'var(--font-caveat)', fontSize: 22, fontWeight: 700, color: '#241f00', marginBottom: 8, lineHeight: 1.25 }}>{c.title}</div>
                        <p style={{ fontSize: 12.5, color: '#2b2500', lineHeight: 1.55, margin: 0 }}>{c.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ── 03 Design goals ── */}
            <section id="sec-3" style={sectionStyle}>
              <div className="cs-split">
                <div className="cs-split-label">Design goals</div>
                <div>
                  <h2 style={h2Style}>what evaluation <em style={{ fontWeight: 400, fontStyle: 'normal' }}>had to be.</em></h2>
                  <p style={pStyle}>The four gaps from discovery mapped directly onto four design goals — each one answering a different question a team would ask about an eval.</p>

                  <div className="cs-steps" style={{ border: `1px solid ${C.border}`, borderRadius: 8, overflow: 'hidden', margin: '24px 0 0' }}>
                    {[
                      { num: '01', title: 'Discoverable — find the right eval in seconds', desc: '70+ templates is only useful if the right one is findable quickly. Type filtering and use-case grouping had to collapse discovery time dramatically.' },
                      { num: '02', title: 'Testable — try it before you commit it', desc: 'Teams needed to test an eval against their own data before wiring it into a production pipeline.' },
                      { num: '03', title: "Observable — see where and how it's being used", desc: 'Once an eval is running in production, teams needed visibility into its performance across projects.' },
                      { num: '04', title: 'Improvable — disagreement as signal, not noise', desc: 'When an eval result doesn’t match human judgment, that gap is valuable. Feedback and retune turned disagreement into a mechanism for making evaluators better over time.' },
                    ].map((s, i, arr) => (
                      <div key={s.num} style={{ display: 'flex', borderBottom: i < arr.length - 1 ? `1px solid ${C.border}` : 'none' }}>
                        <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, padding: '18px 20px', borderRight: `1px solid ${C.border}`, background: C.surface, minWidth: 52, display: 'flex', alignItems: 'flex-start', flexShrink: 0 }}>{s.num}</div>
                        <div style={{ padding: '18px 20px', flex: 1 }}>
                          <div style={{ fontSize: 14.5, fontWeight: 700, color: C.ink, marginBottom: 4 }}>{s.title}</div>
                          <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ── 04 Feature 01 — Choose an eval type ── */}
            <section id="sec-4" style={sectionStyle}>
              <div className="cs-split">
                <div className="cs-split-label">Feature 01<span className="cs-split-sub">01 / 07</span></div>
                <div>
                  <h3 style={h3Style}>choose an eval type — <em style={{ fontWeight: 400, fontStyle: 'normal' }}>filter down to what you actually need.</em></h3>
                  <p style={pStyle}>The evaluation library opens with everything visible.</p>

                  <LazyVideo src="/videos/evaluation-feature-eval-type.mp4" caption="Filtered library — type filter collapses 70+ templates to the ones that match" />
                </div>
              </div>
            </section>

            {/* ── 05 Feature 02 — The eval detail page ── */}
            <section id="sec-5" style={sectionStyle}>
              <div className="cs-split">
                <div className="cs-split-label">Feature 02<span className="cs-split-sub">02 / 07</span></div>
                <div>
                  <h3 style={h3Style}>the eval detail — <em style={{ fontWeight: 400, fontStyle: 'normal' }}>four tabs, everything you need to know and do.</em></h3>
                  <p style={pStyle}>Clicking any eval in the library opens a full detail page.</p>

                  <p style={{ ...pStyle, marginBottom: 20 }}>
                    <strong style={{ color: C.text, fontWeight: 600 }}>Details</strong> — for understanding: instruction, variables, output type.<br />
                    <strong style={{ color: C.text, fontWeight: 600 }}>Usage</strong> — for observing: every run, across every project.<br />
                    <strong style={{ color: C.text, fontWeight: 600 }}>Feedback</strong> — for improving: disagreement as a retuning signal.<br />
                    <strong style={{ color: C.text, fontWeight: 600 }}>Ground Truth</strong> — for anchoring: reference examples to test against.
                  </p>

                  <LazyVideo src="/videos/evaluation-feature-4tabs.mp4" caption="Eval detail page — topbar, four-tab strip, and the active tab body below" />
                </div>
              </div>
            </section>

            {/* ── 06 Feature 03 — Eval details tab ── */}
            <section id="sec-6" style={sectionStyle}>
              <div className="cs-split">
                <div className="cs-split-label">Feature 03<span className="cs-split-sub">03 / 07</span></div>
                <div>
                  <h3 style={h3Style}>eval details tab — <em style={{ fontWeight: 400, fontStyle: 'normal' }}>instruction, variables, output type, error localization.</em></h3>
                  <p style={pStyle}>The Eval Details tab is the source of truth for what an evaluator actually does. Teams should be able to read this tab and know exactly what&apos;s being measured, what inputs it needs, what it returns, and whether it will point to the specific part of the response that caused a failure — before running a single row.</p>

                  <LazyVideo src="/videos/evaluation-feature-instruction-eval.mp4" caption="Eval Details — instruction, variable chips, input/output type, error-localization toggle" />

                  <FList items={[
                    { strong: 'The instruction is the eval:', text: 'for LLM-as-Judge templates, the instruction shown on this tab is the actual prompt sent to the evaluator model — not a paraphrase, not documentation.' },
                    { strong: 'Variables are explicit, and error localization is inline:', text: 'every input the eval needs is shown as a chip — {{output}}, {{context}} — not buried in documentation. Teams already know what’s expected when they go to map columns.' },
                  ]} />
                </div>
              </div>
            </section>

            {/* ── 07 Feature 04 — Test modes ── */}
            <section id="sec-7" style={sectionStyle}>
              <div className="cs-split">
                <div className="cs-split-label">Feature 04<span className="cs-split-sub">04 / 07</span></div>
                <div>
                  <h3 style={h3Style}>test evaluation — <em style={{ fontWeight: 400, fontStyle: 'normal' }}>four ways to supply your own data.</em></h3>
                  <p style={pStyle}>Before wiring an eval into a production pipeline, teams need to try it on real data. The Test Evaluation panel supports four input modes depending on where the team&apos;s data lives: a saved dataset, live traces from an Observe project, a simulation run, or typed JSON for quick one-off tests.</p>

                  <div className="cs-scenario-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '0 0 24px' }}>
                    {[
                      { badge: 'Mode 01', name: 'Dataset', body: 'Select a dataset, preview a row, and map columns to eval variables — mismatches are auto-matched where names align and flagged where they don’t.', when: 'you have a saved dataset and want a bulk test run across many rows.' },
                      { badge: 'Mode 02', name: 'Tracing', body: 'Select an Observe project and map span attributes to eval variables. Runs against real traces from production, not synthetic data.', when: 'you want to validate an eval against what your actual agent is producing.' },
                      { badge: 'Mode 03', name: 'Simulation', body: 'Identical to Tracing, but the source is a simulation run rather than live production traces.', when: 'you want to test evals against controlled agent runs before the agent is deployed.' },
                      { badge: 'Mode 04', name: 'Custom JSON', body: 'Type the variables directly as a JSON object — no file, no column mapping.', when: 'you’re checking a single edge case or verifying the eval instruction against one example.' },
                    ].map(s => (
                      <div key={s.name} style={{ border: `1px solid ${C.border}`, borderRadius: 8, padding: 20 }}>
                        <span style={{ display: 'inline-block', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, border: `1px solid ${C.border}`, padding: '3px 10px', borderRadius: 0, marginBottom: 12, background: C.surface }}>{s.badge}</span>
                        <div style={{ fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 8 }}>{s.name}</div>
                        <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, marginBottom: 10 }}>{s.body}</p>
                        <div style={{ fontSize: 12, color: C.dim }}><strong style={{ color: C.muted, fontWeight: 600 }}>Best when:</strong> {s.when}</div>
                      </div>
                    ))}
                  </div>

                  <div className="cs-test-mode-grid">
                    <LazyVideo src="/videos/evaluation-feature-test-dataset.mp4" caption="Dataset mode — row preview and column-to-variable mapping" figureStyle={{ margin: 0 }} />
                    <LazyVideo src="/videos/evaluation-feature-test-tracing.mp4" caption="Tracing mode — Observe project and span-to-variable mapping" figureStyle={{ margin: 0 }} />
                    <LazyVideo src="/videos/evaluation-feature-test-simulation.mp4" caption="Simulation mode — testing against a controlled agent run" figureStyle={{ margin: 0 }} />
                    <LazyVideo src="/videos/evaluation-feature-test-custom.mp4" caption="Custom JSON mode — typed variables, no file needed" figureStyle={{ margin: 0 }} />
                  </div>
                </div>
              </div>
            </section>

            {/* ── 08 Feature 05 — Test results ── */}
            <section id="sec-8" style={sectionStyle}>
              <div className="cs-split">
                <div className="cs-split-label">Feature 05<span className="cs-split-sub">05 / 07</span></div>
                <div>
                  <h3 style={h3Style}>test results — <em style={{ fontWeight: 400, fontStyle: 'normal' }}>score, reason, and exactly what failed.</em></h3>
                  <p style={pStyle}>After running a test, the result screen shows everything needed to decide whether this eval is the right one for the job: the verdict, the score against the threshold, the plain-language reason, and — if error localization is on — the exact phrase that caused the failure. The result isn&apos;t an endpoint; it&apos;s the beginning of an iteration.</p>

                  <LazyVideo src="/videos/evaluation-feature-test-results.mp4" caption="Test result — verdict, score vs. threshold, and the highlighted failing phrase inline" />

                  <FList items={[
                    { strong: 'The reason is the product:', text: 'engineering teams consistently said the reason was more valuable than the score. "Score: 2/5" signals something went wrong; "the response introduces a warehouse location not in the context" is a specific fix.' },
                    { strong: 'Error localization is inline:', text: 'the specific failing phrase is highlighted directly in the result text — not listed separately below.' },
                    { strong: 'From result to action:', text: '"Add to dataset" and "Add feedback" live on every result card. The result is never a dead end.' },
                  ]} />
                </div>
              </div>
            </section>

            {/* ── 09 Feature 06 — Usage ── */}
            <section id="sec-9" style={sectionStyle}>
              <div className="cs-split">
                <div className="cs-split-label">Feature 06<span className="cs-split-sub">06 / 07</span></div>
                <div>
                  <h3 style={h3Style}>usage tab — <em style={{ fontWeight: 400, fontStyle: 'normal' }}>see everywhere this eval is running, and how it&apos;s doing.</em></h3>
                  <p style={pStyle}>Once an eval is deployed across projects, teams need visibility into how it&apos;s performing across all of them — not just in aggregate, but run by run. The Usage tab shows the eval&apos;s health across time, project by project, with individual log entries that let teams drill into any result and read the full input, output, and explanation.</p>

                  <LazyVideo src="/videos/evaluation-feature-usage-tab.mp4" caption="Usage tab — pass-rate stats, time filters, and a per-project run log" />

                  <FList items={[
                    { strong: 'Time filters for different alert levels:', text: '"30 min" is for live incident investigation, "Today" for daily standups, "30 days" for trend analysis, "All time" for audit.' },
                    { strong: 'Per-project log entries, not just aggregate:', text: 'the log shows which project triggered each run, what surface it came from, and the individual score — one project’s performance never gets averaged into another’s.' },
                    { strong: 'Full context in every log entry:', text: 'clicking any row expands the full run detail — input, output, context, explanation — with no need to go back to a separate tool.' },
                  ]} />
                </div>
              </div>
            </section>

            {/* ── 10 Feature 07 — Feedback & retune ── */}
            <section id="sec-10" style={sectionStyle}>
              <div className="cs-split">
                <div className="cs-split-label">Feature 07<span className="cs-split-sub">07 / 07</span></div>
                <div>
                  <h3 style={h3Style}>feedback &amp; retune — <em style={{ fontWeight: 400, fontStyle: 'normal' }}>when the eval gets it wrong, say so.</em></h3>
                  <p style={pStyle}>No evaluator is perfect. Sometimes the score doesn&apos;t match human judgment. Feedback Insight captures that disagreement formally: the team records the correct value, explains their reasoning, and submits it. That feedback feeds directly into retuning the evaluator.</p>

                  <LazyVideo src="/videos/evaluation-feature-feedback-retune.mp4" caption="Feedback Insight panel — correct-value selector, explanation field, Recalculate / Retune / Submit" />

                  <FList items={[
                    { strong: 'Recalculate vs. Retune:', text: 'Recalculate reruns the current evaluator on the same input without changing it — useful if the run failed due to a transient error. Retune incorporates the feedback signal into the evaluator model itself.' },
                    { strong: 'Correct value is a selector, not a text field:', text: 'teams pick the score they believe is correct from the same scale the eval uses, keeping feedback machine-readable as a training signal.' },
                    { strong: 'Feedback closes the loop:', text: 'without it, human disagreement with an eval result had nowhere to go — it got absorbed into informal Slack messages or ignored entirely.' },
                  ]} />
                </div>
              </div>
            </section>

            {/* ── 11 Reflection ── */}
            <section id="sec-11" style={sectionStyle}>
              <div className="cs-split">
                <div className="cs-split-label">Reflection</div>
                <div>
                  <h2 style={h2Style}>what designing evaluation <em style={{ fontWeight: 400, fontStyle: 'normal' }}>taught me about trust.</em></h2>
                  <p style={pStyle}>The hardest design problem in Evaluation wasn&apos;t the library, the type system, or the CI/CD integration — it was the feedback loop. For a team to use an eval consistently, they have to trust it. Trust is earned by the system being right often enough that when it&apos;s wrong, the team notices and corrects it, not by the system being infallible.</p>
                  <p style={pStyle}>Feedback Insight was initially resisted internally. The concern was that surfacing &quot;the eval got this wrong&quot; too prominently would undermine confidence in the whole evaluation system. The opposite turned out to be true. Teams that could see their feedback being incorporated — that watched past runs recalculate and align better with their own judgment — trusted the eval far more than teams that had no channel to push back on it.</p>
                  <p style={{ ...pStyle, marginBottom: 0 }}>The three things I&apos;d do differently: build the four test modes as a first-class entry point, not a panel on the detail page. Surface the usage tab data as a summary on the library card, so teams don&apos;t have to open the detail page to see an eval failing in production. And add a &quot;recommended for your use case&quot; section to the library, seeded from the team&apos;s connected projects — browsing 70 templates is unnecessary friction when the right five are predictable from context.</p>
                </div>
              </div>
            </section>

            <div style={{ marginTop: 64, paddingTop: 28, paddingBottom: 64, borderTop: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <Link href="/work" style={{ fontSize: 12, letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 500, color: C.muted, textDecoration: 'none' }}>
                ← Back to all work
              </Link>
              <Link href="/work/workbench" style={{ fontSize: 14, color: C.muted, textDecoration: 'none' }}>
                Next: Workbench <span style={{ color: C.ink, fontWeight: 600 }}>→</span>
              </Link>
            </div>

          </div>
        </article>
      </div>

      <style>{`
        .cs-hero-zone {
          padding-top: 40px;
        }
        .cs-hero-inner {
          padding: 0 32px 36px;
        }
        .cs-hero-cover {
          padding: 0 0 56px;
        }
        .cs-body { max-width: 1180px; margin: 0 auto; padding: 0 32px 80px; }
        .cs-split { display: grid; grid-template-columns: 190px 1fr; gap: 40px; align-items: start; }
        .cs-split-label { font-size: 17px; color: #111; padding-top: 4px; }
        .cs-split-label .cs-split-sub { display: block; margin-top: 4px; color: #777; font-size: 16px; }
        .cs-test-mode-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        @media (max-width: 760px) {
          .cs-split { grid-template-columns: 1fr; gap: 12px; }
        }
        @media (max-width: 900px) {
          .cs-hero-zone { padding-top: 28px; }
          .cs-hero-inner { padding: 0 20px 28px; }
          .cs-hero-cover { padding: 0 0 40px; }
          .cs-body { padding: 0 20px 60px; }
        }
        @media (max-width: 700px) {
          .cs-scenario-grid { grid-template-columns: 1fr !important; }
          .cs-test-mode-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .cs-stats-grid { grid-template-columns: 1fr 1fr !important; }
          .cs-insight-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 420px) {
          .cs-stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

const sectionStyle: CSSProperties = { padding: '64px 0', borderTop: '1px solid #e5e5e5' }
const h2Style: CSSProperties = { fontSize: 'clamp(22px, 3.5vw, 36px)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.1, color: '#111', marginBottom: 22 }
const h3Style: CSSProperties = { ...h2Style, marginTop: 0 }
const pStyle: CSSProperties = { fontSize: 15.5, color: '#444', marginBottom: 18, lineHeight: 1.75, maxWidth: 640 }

function FList({ items }: { items: Array<{ strong: string; text: string }> }) {
  return (
    <ul style={{ listStyle: 'none', margin: '14px 0' }}>
      {items.map((item, i) => (
        <li key={i} style={{ padding: '12px 0', borderBottom: i < items.length - 1 ? '1px solid #e5e5e5' : 'none', fontSize: 14, color: '#777', lineHeight: 1.65, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <span style={{ color: '#bbb', fontSize: 20, flexShrink: 0, lineHeight: 1.55 }}>·</span>
          <span><strong style={{ color: '#555', fontWeight: 600 }}>{item.strong}</strong> {item.text}</span>
        </li>
      ))}
    </ul>
  )
}

function Snapshot({ rows }: { rows: [string, string][] }) {
  return (
    <div style={{ border: '1px solid #e5e5e5', borderRadius: 8, overflow: 'hidden' }}>
      <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', padding: '14px 22px', background: '#f8f8f8', borderBottom: '1px solid #e5e5e5' }}>Case snapshot</div>
      {rows.map(([k, v], i) => (
        <div key={k} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', borderBottom: i < rows.length - 1 ? '1px solid #e5e5e5' : 'none' }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#bbb', padding: '14px 22px', borderRight: '1px solid #e5e5e5', background: '#f8f8f8', display: 'flex', alignItems: 'flex-start' }}>{k}</div>
          <div style={{ fontSize: 13.5, color: '#444', padding: '14px 22px', lineHeight: 1.6 }}>{v}</div>
        </div>
      ))}
    </div>
  )
}
