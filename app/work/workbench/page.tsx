import type { Metadata } from 'next'
import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import LazyVideo from '@/components/work/LazyVideo'
import CaseSideNav from '@/components/work/CaseSideNav'

export const metadata: Metadata = {
  title: 'Workbench: version control for prompt engineering · Sanjana Londhe',
  description: 'Designing FutureAGI Workbench — a structured environment where AI teams write, test, version, compare, and evaluate prompts with the same discipline engineering teams apply to code.',
}

const C = {
  ink: '#111', text: '#444', muted: '#777', dim: '#bbb',
  border: '#e5e5e5', surface: '#f8f8f8',
}

const SIDENAV_ITEMS = [
  { id: 'sec-1', label: 'Context' },
  { id: 'sec-2', label: 'Discovery' },
  { id: 'sec-3', label: 'Competitive landscape' },
  { id: 'sec-4', label: 'Design goals' },
  { id: 'sec-5', label: 'Building the workbench' },
  { id: 'feature-01', label: '01 Prompt writing' },
  { id: 'feature-02', label: '02 Model & params' },
  { id: 'feature-03', label: '03 Variable state' },
  { id: 'feature-04', label: '04 AI-generated variables' },
  { id: 'feature-05', label: '05 Dataset import' },
  { id: 'feature-06', label: '06 Run & output' },
  { id: 'feature-07', label: '07 Commit & versions' },
  { id: 'feature-08', label: '08 Compare layouts' },
  { id: 'feature-09', label: '09 Eval entry point' },
  { id: 'feature-10', label: '10 Eval results' },
  { id: 'sec-6', label: 'Reflection' },
]

export default function WorkbenchPage() {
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
            {['Product Design', 'AI Platform', 'Prompt Engineering', 'FutureAGI'].map(t => (
              <span key={t} style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.muted, border: `1px solid ${C.border}`, padding: '5px 14px', borderRadius: 0}}>{t}</span>
            ))}
          </div>

          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 700, lineHeight: 1.06, letterSpacing: '-0.03em', color: C.ink, marginBottom: 18 }}>
            Workbench: <em style={{ fontWeight: 400, fontStyle: 'normal' }}>version control for prompt engineering.</em>
          </h1>

          <p style={{ fontSize: 18, lineHeight: 1.7, color: C.muted, maxWidth: 640, marginBottom: 32 }}>
            Designing Workbench — a structured environment where teams <strong style={{ color: C.text, fontWeight: 600 }}>write, test, compare, and evaluate prompt output</strong> the same way teams manage code: with history, intent, and a clear bar for what &quot;good&quot; means.
          </p>

          <a
            href="https://docs.futureagi.com/docs/prompt"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-block', fontSize: 13, fontWeight: 500, color: C.ink, border: `1px solid ${C.border}`, padding: '10px 20px', borderRadius: 0, textDecoration: 'none' }}
          >
            View docs ↗
          </a>
        </div>

        <div className="cs-hero-cover">
          <LazyVideo
            src="/videos/workbench-hero.mp4"
            figureStyle={{ margin: 0 }}
          />
        </div>
      </header>

        <article>
          <div className="cs-body">
            <div className="cs-page-grid">
              <CaseSideNav items={SIDENAV_ITEMS} />

              <div className="cs-page-content">

                {/* ── 01 Context ── */}
                <section id="sec-1" style={sectionStyleFirst}>
                  <h2 style={h2Style}>the prompt is the product. <em style={{ fontWeight: 400, fontStyle: 'normal' }}>no one was treating it that way.</em></h2>
                  <p style={pStyle}>What we observed was most teams were writing prompts in text files, Google Docs, or directly in the model&apos;s playground. Version history was a Notion page called &quot;last working version — DO NOT TOUCH.&quot; Testing was &quot;paste it in and see.&quot; Sharing was copy-paste.</p>
                  <p style={{ ...pStyle, marginBottom: 0 }}>The problem compounds fast. When a prompt breaks, there&apos;s no history to diff against. When a model update changes behavior, there&apos;s no baseline to compare. When two engineers are working on the same agent, there&apos;s no shared source of truth for what the prompt currently says — or why it says that.</p>
                </section>

                {/* ── 02 Discovery ── */}
                <section id="sec-2" style={sectionStyle}>
                  <h2 style={h2Style}>what 9 sessions <em style={{ fontWeight: 400, fontStyle: 'normal' }}>and 23 support tickets taught us.</em></h2>
                  <p style={pStyle}>Discovery ran across 9 user sessions (~40 min each) with AI engineers, prompt engineers, and PMs at teams shipping production AI products. The same pain points surfaced in session after session.</p>

                  <div className="cs-insight-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, margin: '28px 0' }}>
                    {[
                      { title: 'No version history, ever', body: '"I spent two hours on Thursday trying to get back a prompt that was working on Tuesday." Every team had a version of this story. The fix was always a Notion doc, a Slack DM, or a manual backup — all of which broke eventually.', rotate: -2 },
                      { title: "Can't test at scale", body: 'Testing a prompt against 1 input was easy. Testing it against 500 representative inputs — the kind that reveal edge cases — required custom scripts every time. No team had a standard way to do it.', rotate: 1.5 },
                      { title: 'Handoff broke at every seam', body: "When a prompt engineer handed off to a model engineer, the intent behind every design decision lived in the first person's head. The receiving team would change things and break behaviors they didn't know existed.", rotate: -1.5 },
                      { title: 'No quality bar for "better"', body: 'Teams iterated on prompts constantly but couldn\'t answer "is this actually better?" without running manual side-by-side comparisons. There was no automated way to measure improvement — just intuition and spot-checks.', rotate: 2 },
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

                  <Pullquote>&quot;I used to keep a Notion doc called &apos;last working version — DO NOT TOUCH.&apos; I just archived it.&quot;</Pullquote>
                </section>

                {/* ── 03 Competitive landscape ── */}
                <section id="sec-3" style={sectionStyle}>
                  <h2 style={h2Style}>every other tool treats the prompt <em style={{ fontWeight: 400, fontStyle: 'normal' }}>as an input. not the product.</em></h2>

                  <div className="cs-competitor-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 24, marginBottom: 24 }}>
                    {[
                      {
                        name: 'Portkey', domain: 'portkey.ai', focus: 'Gateway and observability layer',
                        body: 'Excellent for routing, caching, and logging. The prompt passes through Portkey but lives somewhere else. There\'s no structured place to write, version, or own it.',
                        screenshot: '/images/projects/workbench-portkey.png',
                      },
                      {
                        name: 'Braintrust', domain: 'braintrust.dev', focus: 'Evaluation-first platform',
                        body: 'Strong evaluation primitives. But evaluation is the output of a well-managed prompt, not a substitute for managing one. No versioning, no structured editor.',
                        screenshot: '/images/projects/workbench-braintrust.png',
                      },
                      {
                        name: 'PromptLayer', domain: 'promptlayer.com', focus: 'Prompt logging and history',
                        body: 'Captures what was sent, not what was intended. History without intent is an audit log, not a version control system. No structured editing environment.',
                        screenshot: '/images/projects/workbench-promptlayer.png',
                      },
                      {
                        name: 'Galileo AI', domain: 'rungalileo.io', focus: 'LLM quality and analytics',
                        body: 'Great at surfacing quality signals in production. Assumes the prompt is already good and stable. No tooling for iterating toward that state.',
                        screenshot: '/images/projects/workbench-galileo-2.png',
                      },
                    ].map(c => (
                      <div key={c.name} style={{ border: `1px solid ${C.border}`, borderRadius: 8, padding: 18 }}>
                        <div style={{ width: '100%', aspectRatio: '16/9', border: `1px solid ${C.border}`, borderRadius: 8, overflow: 'hidden', marginBottom: 14, background: C.surface }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={c.screenshot}
                            alt={`${c.name} interface`}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                          />
                        </div>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`https://www.google.com/s2/favicons?domain=${c.domain}&sz=64`}
                          alt=""
                          width={28}
                          height={28}
                          style={{ display: 'block', marginBottom: 10, borderRadius: 8}}
                        />
                        <div style={{ fontSize: 12, fontWeight: 700, color: C.ink, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>{c.name}</div>
                        <div style={{ fontSize: 11, color: C.dim, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>{c.focus}</div>
                        <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, margin: 0 }}>{c.body}</p>
                      </div>
                    ))}
                  </div>

                  <div style={{ background: C.ink, borderRadius: 8, padding: 28 }}>
                    <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 15, lineHeight: 1.65, margin: 0 }}>
                      Every other tool treats the prompt as a static input to something else — a gateway, an evaluator, a logger. <strong style={{ color: '#fff' }}>FutureAGI Workbench treats the prompt as the product</strong>: something with structure, versions, intent, and a standard for what good means.
                    </p>
                  </div>
                </section>

                {/* ── 04 Design goals ── */}
                <section id="sec-4" style={sectionStyle}>
                  <h2 style={h2Style}>four things the workbench <em style={{ fontWeight: 400, fontStyle: 'normal' }}>had to be.</em></h2>

                  <div className="cs-goals-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', border: `1px solid ${C.border}`, borderRadius: 8, overflow: 'hidden', margin: '24px 0' }}>
                    {[
                      { num: '01', title: 'Structured', body: 'A system context, a user turn, an assistant reply. Each plays a different role. The editor had to make that structure visible and editable, not flatten everything into one textarea.' },
                      { num: '02', title: 'Testable at any scale', body: 'From a single input typed manually to 500 rows from a dataset, the same workflow should support any test scope.' },
                      { num: '03', title: 'Version-first, not version-as-afterthought', body: 'Committing a version should feel as natural as saving a file.' },
                      { num: '04', title: 'Connected to evaluation', body: 'The output of a prompt run should be one click away from becoming an evaluation. Workbench and Evaluation are the same loop.' },
                    ].map((g, i) => (
                      <div key={g.num} style={{ padding: '22px 20px', borderRight: i % 2 === 0 ? `1px solid ${C.border}` : 'none', borderBottom: i < 2 ? `1px solid ${C.border}` : 'none' }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: C.dim, marginBottom: 12 }}>{g.num}</div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 6 }}>{g.title}</div>
                        <p style={{ fontSize: 13.5, color: C.muted, margin: 0, lineHeight: 1.6 }}>{g.body}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* ── 05 Building the workbench: 10 core interactions ── */}
                <section id="sec-5" style={sectionStyle}>
                  <h2 style={h2Style}>ten interactions, <em style={{ fontWeight: 400, fontStyle: 'normal' }}>one connected workflow.</em></h2>
                  <p style={{ ...pStyle, marginBottom: 0 }}>The workbench breaks down into ten core interactions — from writing the prompt itself to seeing an evaluation score come back. Each one maps directly to a pain point from discovery.</p>

                  {/* Feature 01 — Prompt writing */}
                  <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: 40, marginTop: 56 }}>
                    <h3 id="feature-01" style={{ ...h3Style, scrollMarginTop: 100 }}>prompt writing — <em style={{ fontWeight: 400, fontStyle: 'normal' }}>system, user, assistant.</em></h3>
                    <p style={pStyle}>Most teams write prompts in a single block of text. Workbench surfaces the three-role structure that every LLM conversation actually has — making each role editable, labeled, and independently adjustable. For many teams, this was the first time they&apos;d seen their own prompt architecture laid out clearly.</p>

                    <LazyVideo
                      src="/videos/workbench-feature-prompt-writing.mp4"
                      caption="Workbench editor: system / user / assistant with variable support"
                      figureStyle={{ margin: '0 0 24px' }}
                    />

                    <PromptAnatomy />

                    <FList items={[
                      { strong: 'Why separate panels:', text: "when everything is one textarea, teams lose track of what's system context and what's user input. Separate panels make the mental model explicit — and prevent the common mistake of accidentally mixing instructions into the user turn." },
                      { strong: 'Role labels are always visible:', text: 'the System / User / Assistant tags stay pinned even when scrolling through long prompts. Orientation never gets lost.' },
                      { strong: 'Add turns for multi-shot examples:', text: 'teams can add multiple user/assistant turn pairs to build up a few-shot sequence. The sequence renders as the model will see it — no JSON, no API objects, just the conversation.' },
                    ]} />
                  </div>

                  {/* Feature 02 — Model selection & params */}
                  <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: 40, marginTop: 56 }}>
                    <h3 id="feature-02" style={{ ...h3Style, scrollMarginTop: 100 }}>model selection <em style={{ fontWeight: 400, fontStyle: 'normal' }}>and parameter.</em></h3>

                    <LazyVideo
                      src="/videos/workbench-feature-model-selection.mp4"
                      caption="Model selection: active model, provider, and context window at a glance"
                      figureStyle={{ margin: '0 0 20px' }}
                    />

                    <p style={{ ...pStyle, marginBottom: 0 }}>The same prompt can behave completely differently across models — or even across parameter settings on the same model. Workbench puts model selection and parameter controls adjacent to the prompt editor so changes are immediate and their effects visible without switching context.</p>
                  </div>

                  {/* Feature 03 — Variable state */}
                  <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: 40, marginTop: 56 }}>
                    <h3 id="feature-03" style={{ ...h3Style, scrollMarginTop: 100 }}>variable state — <em style={{ fontWeight: 400, fontStyle: 'normal' }}>red when missing. green when ready.</em></h3>

                    <LazyVideo
                      src="/videos/workbench-feature-variable-state.mp4"
                      caption="Variable panel: real-time fill state synced with the prompt editor"
                      figureStyle={{ margin: '0 0 20px' }}
                    />

                    <p style={{ ...pStyle, marginBottom: 0 }}>Every variable slot in the prompt has a real-time state: unfilled (the run can&apos;t proceed) or filled (the variable is populated and the run is ready). The color makes that readiness visible instantly — no need to scan the prompt for gaps.</p>
                  </div>

                  {/* Feature 04 — AI-generated variables */}
                  <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: 40, marginTop: 56 }}>
                    <h3 id="feature-04" style={{ ...h3Style, scrollMarginTop: 100 }}>generate variables <em style={{ fontWeight: 400, fontStyle: 'normal' }}>with AI.</em></h3>
                    <p style={pStyle}>Coming up with good test inputs is harder than it looks. Teams reach for the same 3 examples repeatedly — and those examples are almost always the cases they already know work. AI-generated variables break that pattern by producing diverse, realistic inputs that surface edge cases the team wouldn&apos;t think to test themselves.</p>

                    <LazyVideo
                      src="/videos/workbench-feature-generate-sample-data.mp4"
                      caption="AI variable generation: describe the variable, get plausible values in one click"
                      figureStyle={{ margin: '0 0 24px' }}
                    />

                    <FList items={[
                      { strong: 'Context-aware generation:', text: 'the AI reads the variable name, the surrounding prompt, and the system prompt to generate values that are plausible in context — not random strings.' },
                      { strong: 'Generate a batch, pick what you need:', text: 'AI generation produces 10 values at a time. Teams can accept all, delete some, or regenerate the whole batch.' },
                      { strong: 'Edge case emphasis:', text: 'an "edge cases" generation mode deliberately produces unusual, adversarial, or boundary values — useful for stress-testing before shipping.' },
                    ]} />
                  </div>

                  {/* Feature 05 — Dataset import */}
                  <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: 40, marginTop: 56 }}>
                    <h3 id="feature-05" style={{ ...h3Style, scrollMarginTop: 100 }}>populate variables <em style={{ fontWeight: 400, fontStyle: 'normal' }}>from a dataset.</em></h3>

                    <LazyVideo
                      src="/videos/workbench-feature-dataset-import.mp4"
                      caption="Dataset import: column mapping and populated variable table"
                      figureStyle={{ margin: '0 0 20px' }}
                    />

                    <p style={pStyle}>For teams with real production data, the best test inputs are already captured — in a CSV, a spreadsheet, or a connected dataset in FutureAGI. Dataset import maps columns to variable slots and runs the prompt against every row in one operation.</p>

                    <FList items={[
                      { strong: 'Auto-mapping:', text: 'if a dataset column is named customer_name and the prompt has a {{customer_name}} variable, they\'re mapped automatically. Manual overrides are available for columns with different names.' },
                      { strong: 'Works with FutureAGI Dataset:', text: 'teams that already have datasets in FutureAGI can import directly — no export/re-import. The dataset stays connected; updates propagate to the variable table.' },
                    ]} />
                  </div>

                  {/* Feature 06 — Run + output */}
                  <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: 40, marginTop: 56 }}>
                    <h3 id="feature-06" style={{ ...h3Style, scrollMarginTop: 100 }}>run the prompt. <em style={{ fontWeight: 400, fontStyle: 'normal' }}>see exactly what the model did.</em></h3>

                    <LazyVideo
                      src="/videos/workbench-feature-run-prompt.mp4"
                      caption="Bulk run: rows executing in parallel with a live progress view"
                      figureStyle={{ margin: '0 0 20px' }}
                    />

                    <p style={{ ...pStyle, marginBottom: 0 }}>Running a prompt in Workbench returns more than just the output text. The result panel shows the full response alongside token count, latency, and model used. Every run is a complete record.</p>
                  </div>

                  {/* Feature 07 — Commit */}
                  <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: 40, marginTop: 56 }}>
                    <h3 id="feature-07" style={{ ...h3Style, scrollMarginTop: 100 }}>commit a version. <em style={{ fontWeight: 400, fontStyle: 'normal' }}>every state is recoverable.</em></h3>

                    <LazyVideo
                      src="/videos/workbench-feature-commit.mp4"
                      caption="Commit flow: message input, version history update"
                      figureStyle={{ margin: '0 0 20px' }}
                    />

                    <p style={{ ...pStyle, marginBottom: 0 }}>A commit in Workbench captures the full configuration at a point in time: prompt text across all roles, model, parameters, and a required commit message. Teams write the why and what. The commit history is the long-term memory of every prompt decision ever made and any version can be restored, promoted, or branched from.</p>
                  </div>

                  {/* Feature 08 — Compare */}
                  <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: 40, marginTop: 56 }}>
                    <h3 id="feature-08" style={{ ...h3Style, scrollMarginTop: 100 }}>compare layouts — <em style={{ fontWeight: 400, fontStyle: 'normal' }}>one, two, or three versions at once.</em></h3>
                    <p style={pStyle}>Iterating on a prompt is a before-and-after problem. Compare mode puts two or three versions side by side — same inputs, live outputs, with diff highlighting to show exactly what changed between versions. It answers the question &quot;is this actually better?&quot; with a visual, not an argument.</p>

                    <LazyVideo
                      src="/videos/workbench-feature-compare.mp4"
                      caption="3-way comparison: output + cost + eval scores per version"
                    />
                  </div>

                  {/* Feature 09 — Eval entry point */}
                  <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: 40, marginTop: 56 }}>
                    <h3 id="feature-09" style={{ ...h3Style, scrollMarginTop: 100 }}>evaluation entry point — <em style={{ fontWeight: 400, fontStyle: 'normal' }}>one click from output to eval.</em></h3>
                    <p style={pStyle}>The moment a prompt produces an output, the next question is: is this good? Workbench surfaces that question as a single button — &quot;Evaluate this output →&quot; — that carries the full context into the evaluation system automatically. No copy-pasting, no re-entering inputs, no context lost in the handoff.</p>

                    <LazyVideo
                      src="/videos/workbench-feature-eval-entry.mp4"
                      caption="Evaluation entry point: from output to eval in one click"
                    />
                  </div>

                  {/* Feature 10 — Eval results */}
                  <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: 40, marginTop: 56 }}>
                    <h3 id="feature-10" style={{ ...h3Style, scrollMarginTop: 100 }}>add evaluations. run them. <em style={{ fontWeight: 400, fontStyle: 'normal' }}>read what actually happened.</em></h3>
                    <p style={pStyle}>Adding an eval template to a Workbench output gives it a verdict: pass or fail, a numeric score, and a plain-language reason. The reason is the part that matters — not just &quot;this failed&quot; but &quot;the response references a 5-day delivery window that isn&apos;t supported by the provided context.&quot; That&apos;s an actionable note, not a red dot.</p>

                    <LazyVideo
                      src="/videos/workbench-feature-run-evals.mp4"
                      caption="Adding and running evaluations: score, verdict, and reason per result"
                      figureStyle={{ margin: '0 0 24px' }}
                    />

                    <FList items={[
                      { strong: 'The reason is the product:', text: 'a pass/fail score tells you what happened. The reason tells you why — and what to change. Every LLM-as-Judge eval in Workbench returns a reason by default.' },
                      { strong: 'Eval results feed back into the prompt:', text: 'a Context Adherence failure that says "the response references a fact not in context" points directly to a prompt fix. The eval result is a design brief for the next iteration.' },
                    ]} />
                  </div>
                </section>

                {/* ── 06 Reflection ── */}
                <section id="sec-6" style={sectionStyle}>
                  <h2 style={h2Style}>what workbench taught me <em style={{ fontWeight: 400, fontStyle: 'normal' }}>about prompts and iterations.</em></h2>
                  <p style={pStyle}>Workbench started as a tool for prompt engineers. By the time it shipped, the most enthusiastic users were product managers and ML engineers who&apos;d never called themselves prompt engineers at all. The features they valued most were the basics: a place to write, a way to save, a reason to trust that what was working yesterday would still be working tomorrow.</p>
                  <p style={{ ...pStyle, marginBottom: 0 }}>The three things I&apos;d do differently: instrument eval baselines before the beta, not during. Pull non-technical users into round one research — their vocabulary for what&apos;s broken is more useful than an engineer&apos;s. And build the commit message requirement in from day one, not as a late addition. The discipline it creates is worth the initial friction.</p>
                </section>

                <div style={{ marginTop: 64, paddingTop: 28, paddingBottom: 64, borderTop: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                  <Link href="/work" style={{ fontSize: 12, letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 500, color: C.muted, textDecoration: 'none' }}>
                    ← Back to all work
                  </Link>
                  <Link href="/work/evaluation" style={{ fontSize: 14, color: C.muted, textDecoration: 'none' }}>
                    Next: Evaluation <span style={{ color: C.ink, fontWeight: 600 }}>→</span>
                  </Link>
                </div>

              </div>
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
        .cs-body h2::first-letter,
        .cs-body h3::first-letter {
          text-transform: uppercase;
        }
        .cs-page-grid { display: grid; grid-template-columns: 220px 1fr; gap: 48px; align-items: start; }
        @media (max-width: 900px) {
          .cs-page-grid { grid-template-columns: 1fr; gap: 0; }
          .cs-hero-zone { padding-top: 28px; }
          .cs-hero-inner { padding: 0 20px 28px; }
          .cs-hero-cover { padding: 0 0 40px; }
          .cs-body { padding: 0 20px 60px; }
        }
        @media (max-width: 700px) {
          .cs-competitor-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .cs-insight-grid { grid-template-columns: 1fr !important; }
          .cs-goals-grid { grid-template-columns: 1fr !important; }
          .cs-goals-grid > div { border-right: none !important; border-bottom: 1px solid #e5e5e5; }
          .cs-goals-grid > div:last-child { border-bottom: none; }
        }
      `}</style>
    </div>
  )
}

const sectionStyle: CSSProperties = { padding: '64px 0', borderTop: '1px solid #e5e5e5', scrollMarginTop: 100 }
const sectionStyleFirst: CSSProperties = { paddingBottom: 64, scrollMarginTop: 100 }
const h2Style: CSSProperties = { fontSize: 'clamp(22px, 3.5vw, 36px)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.1, color: '#111', marginBottom: 22 }
const h3Style: CSSProperties = { ...h2Style, marginTop: 0 }
const pStyle: CSSProperties = { fontSize: 15.5, color: '#444', marginBottom: 18, lineHeight: 1.75, maxWidth: 640 }

function Pullquote({ children }: { children: ReactNode }) {
  return (
    <div style={{ margin: '32px 0', padding: '24px 28px', background: '#eaf5f4', borderLeft: '3px solid #0f5f6e', borderRadius: 0}}>
      <p style={{ fontSize: 17, lineHeight: 1.55, color: '#0f5f6e', fontWeight: 700, margin: 0 }}>{children}</p>
    </div>
  )
}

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

/* ── Feature 01: prompt role anatomy ── */
function PromptAnatomy() {
  const rows = [
    { tag: 'System', bg: '#ede9fe', fg: '#5b21b6', title: 'How it should behave' },
    { tag: 'User', bg: '#e0f2fe', fg: '#075985', title: 'What it is that user wants' },
    { tag: 'Assistant', bg: '#dcfce7', fg: '#14532d', title: "The model's reply (optional)" },
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
      {rows.map(r => (
        <div key={r.tag} style={{ border: `1px solid ${C.border}`, borderRadius: 8, padding: 16 }}>
          <span style={{ display: 'inline-block', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '3px 10px', borderRadius: 100, background: r.bg, color: r.fg, marginBottom: 10 }}>{r.tag}</span>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, lineHeight: 1.4 }}>{r.title}</div>
        </div>
      ))}
    </div>
  )
}
