import type { Metadata } from 'next'
import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import CaseRail, { type CaseRailSection } from '@/components/layout/CaseRail'

export const metadata: Metadata = {
  title: 'Workbench: version control for prompt engineering — Sanjana Londhe',
  description: 'Version control for prompt engineering, turning an ad-hoc workflow into a structured, versioned, collaborative system at FutureAGI.',
}

const SECTIONS: CaseRailSection[] = [
  { id: 'overview', label: 'overview' },
  { id: 'sec-1', num: '01', label: 'context' },
  { id: 'sec-2', num: '02', label: 'discovery' },
  { id: 'sec-3', num: '03', label: 'competitive' },
  { id: 'sec-4', num: '04', label: 'design goals' },
  { id: 'sec-6', num: '05', label: 'iterations and design' },
  { id: 'sec-7', num: '06', label: 'platform' },
  { id: 'sec-8', num: '07', label: 'impact' },
  { id: 'sec-9', num: '08', label: 'reflection' },
]

const C = {
  ink: '#111', text: '#444', muted: '#777', dim: '#bbb',
  border: '#e5e5e5', surface: '#f8f8f8',
}

export default function WorkbenchPage() {
  return (
    <div style={{ background: '#fff' }}>
      <div style={{ display: 'flex', background: '#fff' }}>
        <CaseRail
          title="Workbench"
          role="Sole product designer"
          timeline="June 2025 · FutureAGI"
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
            {['Product Design', 'AI Platform', 'Prompt Engineering', 'FutureAGI'].map(t => (
              <span key={t} style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.muted, border: `1px solid ${C.border}`, padding: '5px 14px', borderRadius: 0}}>{t}</span>
            ))}
          </div>

          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.03em', color: C.ink, marginBottom: 18 }}>
            Workbench: version control for prompt engineering.
          </h1>

          <p style={{ fontSize: 18, lineHeight: 1.7, color: C.muted, maxWidth: 640, marginBottom: 32 }}>
            Turning an ad hoc, overwritten prompt workflow into a <strong style={{ color: C.text, fontWeight: 700 }}>structured, versioned, collaborative system</strong> so AI teams could experiment with prompts without losing what was working.
          </p>

          <a
            href="https://docs.futureagi.com/docs/prompt"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-block', fontSize: 13, fontWeight: 600, color: C.ink, border: `1px solid ${C.border}`, padding: '10px 20px', borderRadius: 0, textDecoration: 'none' }}
          >
            View docs ↗
          </a>
        </div>

        <div className="cs-hero-cover">
          <figure style={{ margin: 0 }}>
            <div style={{ width: '100%', aspectRatio: '16/9', backgroundImage: 'url(/images/projects/workbench-hero-preview.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid #e8e8e8', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <video
                src="/videos/workbench-hero.mp4"
                autoPlay
                loop
                muted
                playsInline
                style={{ height: '90%', width: 'auto', maxWidth: '100%', objectFit: 'contain', borderRadius: 0}}
              />
            </div>
            <figcaption style={{ fontSize: 12, color: '#111', marginTop: 10, lineHeight: 1.5, textAlign: 'center', fontStyle: 'italic' }}>Prompt Workbench: full interface</figcaption>
          </figure>
        </div>
      </header>

        <article>
          <div className="cs-body">

            {/* ── Overview ── */}
            <section id="overview" style={{ paddingTop: 48, paddingBottom: 64 }}>
              <div className="cs-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '0 0 40px' }}>
                {[
                  { num: '70%↑', desc: 'of beta users adopted version history', tag: 'Adoption' },
                  { num: '50%↓', desc: 'time spent recreating lost prompts', tag: 'Speed' },
                  { num: '~150', desc: 'users in the beta cohort', tag: 'Scale' },
                  { num: '25%↑', desc: 'improvement in prompt quality scores', tag: 'Quality' },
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
                ['Team', '1 designer (me) + PM + 2 engineers + QA'],
                ['Timeline', 'June 2025'],
                ['Platform', 'FutureAGI (web app)'],
                ['What I did', 'End-to-end design for the Prompt Workbench: version history, editor, Git-style commits, 3-way comparison, and prompt evaluation'],
                ['Impact', '70% version history adoption, 50% less time recreating lost prompts, 25% quality increase across ~150 beta users'],
              ]} />
            </section>

            {/* ── 01 Context ── */}
            <section id="sec-1" style={sectionStyle}>
              <SectionLabel>01 · Context</SectionLabel>
              <h2 style={h2Style}>prompt engineering <em style={{ fontStyle: 'italic', fontWeight: 500 }}>without guardrails.</em></h2>
              <p style={pStyle}>As AI-assisted workflows matured at FutureAGI, power users and enterprise teams were iterating heavily on prompts, tweaking structure, variables, tone, and model parameters to improve outputs.</p>
              <p style={pStyle}>But there was no systematic way to track that iterative process. Prompts ended up hardcoded in application logic, buried in Notion docs, or duplicated across spreadsheets. Changes were untraceable, previous versions were unrecoverable, and there was no consistent way to measure which version actually performed better.</p>
              <p style={{ ...pStyle, marginBottom: 0 }}>The goal: make prompt engineering <strong style={{ color: C.ink, fontWeight: 700 }}>repeatable, measurable, and collaborative</strong>, and turn Workbench into the canvas for AI experimentation on the platform.</p>
            </section>

            {/* ── 02 Discovery ── */}
            <section id="sec-2" style={sectionStyle}>
              <SectionLabel>02 · Discovery</SectionLabel>
              <h2 style={h2Style}>what user sessions <em style={{ fontStyle: 'italic', fontWeight: 500 }}>actually revealed.</em></h2>
              <p style={pStyle}>Through interviews with AI engineers and tech teams actively using the platform, four patterns stood out and shaped the design direction.</p>

              <div className="cs-insight-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, margin: '28px 0' }}>
                {[
                  { title: 'Accidental overwrites were common', body: 'Users regularly destroyed working prompts by editing without saving a copy first. No undo, no history, no fallback: whatever was there before was gone.', rotate: -2 },
                  { title: 'No visibility into prompt evolution', body: 'Teams had no way to see how a prompt changed over time. The reasoning behind an iteration disappeared the moment the page refreshed.', rotate: 1.5 },
                  { title: 'Comparison was manual and painful', body: 'Comparing two versions meant multiple browser tabs and a spreadsheet. Nobody wanted to do it, so most decisions were gut-feel rather than evidence.', rotate: -1.5 },
                  { title: 'Users wanted Git, but simpler', body: "Engineers recognised the pattern immediately: \"This is just version control for prompts.\" Non-technical users wanted the same safety, without the Git mental model.", rotate: 2 },
                ].map(c => (
                  <div key={c.title} style={{
                    background: '#ffe066',
                    borderRadius: 0,
                    padding: '20px 18px',
                    boxShadow: '3px 6px 12px rgba(0,0,0,0.16)',
                    transform: `rotate(${c.rotate}deg)`,
                  }}>
                    <div style={{ fontFamily: 'var(--font-caveat)', fontSize: 22, fontWeight: 800, color: '#241f00', marginBottom: 8, lineHeight: 1.25 }}>{c.title}</div>
                    <p style={{ fontSize: 12, color: '#2b2500', lineHeight: 1.55, margin: 0 }}>{c.body}</p>
                  </div>
                ))}
              </div>

              <Pullquote>These four patterns locked in the three design pillars: versioning, comparison, and evaluation. Every screen that followed was in service of one of those three things.</Pullquote>
            </section>

            {/* ── 03 Competitive landscape ── */}
            <section id="sec-3" style={sectionStyle}>
              <SectionLabel>03 · Competitive landscape</SectionLabel>
              <h2 style={h2Style}>4 tools <em style={{ fontStyle: 'italic', fontWeight: 500 }}>stopping at the same wall.</em></h2>
              <p style={pStyle}>We mapped the four products with the closest surface overlap. Each does something right, but every one of them treats the prompt as a static artefact, not a living, versioned object that needs to be compared, evaluated, and connected to production.</p>

              <div className="cs-full-bleed cs-competitor-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 24, marginBottom: 24 }}>
                {[
                  {
                    name: 'Portkey', domain: 'portkey.ai', focus: 'LLM Gateway & Observability',
                    good: 'Routes LLM calls across providers with caching, load balancing, and cost tracking. Excellent infrastructure layer for production deployments.',
                    gap: 'Not a prompt editor. You can log and route calls, but you can\'t build, version, or compare the prompts that generate them. The prompt stays opaque.',
                    screenshot: '/images/projects/workbench-portkey.png',
                  },
                  {
                    name: 'Braintrust', domain: 'braintrust.dev', focus: 'Eval, Tracing & Logging',
                    good: 'Strong post-hoc evaluation and dataset management. Captures production traces and scores output quality across defined metrics.',
                    gap: 'Evaluation-heavy, editing-light. You can score a prompt\'s output but you can\'t edit, commit, or compare prompt versions in the same interface. The creation and evaluation loops stay separate.',
                    screenshot: '/images/projects/workbench-braintrust.png',
                  },
                  {
                    name: 'PromptLayer', domain: 'promptlayer.com', focus: 'Prompt Versioning & Analytics',
                    good: 'Closest to what we were building. Prompt versioning, usage analytics, and A/B testing across deployed prompt versions.',
                    gap: 'Weak on side-by-side comparison and no native evaluation library. Versioning is there, but there\'s no integrated way to answer "which version is actually better?" before you ship it.',
                    screenshot: '/images/projects/workbench-promptlayer.png',
                  },
                  {
                    name: 'Galileo AI', domain: 'rungalileo.io', focus: 'LLM Quality & Safety Monitoring',
                    good: 'Deep output quality monitoring: hallucination detection, RAG scoring, safety classification. Strong for teams who need to audit production outputs at scale.',
                    gap: 'Pure monitoring, not authoring. Galileo sees what prompts produce in production, but it doesn\'t help you build, version, or iterate on the prompts themselves.',
                    screenshot: '/images/projects/workbench-galileo-2.png',
                  },
                ].map(c => (
                  <div key={c.name} style={{ border: `1px solid ${C.border}`, borderRadius: 0, padding: 22 }}>
                    {c.screenshot && (
                      <img
                        src={c.screenshot}
                        alt={`${c.name} interface`}
                        style={{ width: '100%', borderRadius: 0, border: `1px solid ${C.border}`, display: 'block', marginBottom: 16 }}
                      />
                    )}
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${c.domain}&sz=64`}
                      alt=""
                      width={32}
                      height={32}
                      style={{ display: 'block', marginBottom: 12, borderRadius: 0}}
                    />
                    <div style={{ fontSize: 12, fontWeight: 800, color: C.ink, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: C.dim, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>{c.focus}</div>
                    <div style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, marginBottom: 4 }}>What it does well</div>
                    <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, marginBottom: 14 }}>{c.good}</p>
                    <div style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, marginBottom: 4 }}>The gap</div>
                    <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, margin: 0 }}>{c.gap}</p>
                  </div>
                ))}
              </div>

              <div style={{ background: '#dce9fb', borderRadius: 0, padding: 32, marginTop: 28 }}>
                <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(15,58,87,0.55)', marginBottom: 12 }}>What we did differently</div>
                <p style={{ color: '#1d3a57', fontSize: 16, lineHeight: 1.65, margin: 0 }}>
                  Every other tool treats the prompt as a static input to something else: a call to route, a trace to log, a score to report. <strong style={{ color: '#0b2036' }}>FutureAGI Workbench treats the prompt as the product.</strong> Version it, commit it, compare up to 3 versions side by side, evaluate outputs against 70+ metrics, then connect directly to Datasets, Simulation, Observability, and the SDK, all <strong style={{ color: '#0b2036' }}>without ever leaving the same interface.</strong>
                </p>
              </div>
            </section>

            {/* ── 04 Design goals ── */}
            <section id="sec-4" style={sectionStyle}>
              <SectionLabel>04 · Design goals</SectionLabel>
              <h2 style={h2Style}>four principles <em style={{ fontStyle: 'italic', fontWeight: 500 }}>to design toward.</em></h2>

              <div className="cs-goals-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '24px 0' }}>
                {[
                  { num: '01', title: 'Clarity', body: 'Visualise prompt and version history so users always know where they are and where they\'ve been.' },
                  { num: '02', title: 'Control', body: 'Let users save, revert, and mark defaults confidently, without fear of destroying something that was working.' },
                  { num: '03', title: 'Continuity', body: 'Keep users in flow while editing, testing, and comparing, with no context-switching between separate tools or browser tabs.' },
                  { num: '04', title: 'Scalability', body: 'Support models, parameters, tools, and variables within the same workspace so the product grows with advanced users.' },
                ].map((g, i) => (
                  <div key={g.num} style={{ padding: '26px 22px', borderRight: i % 2 === 0 ? `1px solid ${C.border}` : 'none', borderBottom: i < 2 ? `1px solid ${C.border}` : 'none' }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: C.dim, marginBottom: 12 }}>{g.num}</div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: C.ink, marginBottom: 6 }}>{g.title}</div>
                    <p style={{ fontSize: 13.5, color: C.muted, margin: 0, lineHeight: 1.6 }}>{g.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── 05 Iterations and Design ── */}
            <section id="sec-6" style={sectionStyle}>
              <SectionLabel>05 · Iterations and Design</SectionLabel>
              <h2 style={h2Style}>four decisions, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>one unified workspace.</em></h2>
              <p style={pStyle}>This is where the four rounds landed. Each decision maps to a pain point from research. Rather than a feature list, the design is a continuous workflow, from landing on a prompt, to editing, committing, comparing, and evaluating, with no dead ends.</p>

              <DecisionLabel>Decision · 01</DecisionLabel>
              <h3 style={h3Style}>the workbench editor: edit, run, and test in one place</h3>

              <figure className="cs-img-full">
                <div className="cs-2col-grid" style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div style={{ backgroundImage: 'url(/images/projects/workbench-bg-iteration.png)', backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid #e8e8e8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', gap: 16, padding: '28px 20px' }}>
                    <img src="/images/projects/workbench-iteration1-b.png" alt="Workspace structure" style={{ width: '100%', height: 'auto', maxHeight: 280, objectFit: 'contain', borderRadius: 0}} />
                    <div style={{ background: '#FFF4D6', borderRadius: 0, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(-1.5deg)', width: '100%', boxSizing: 'border-box' }}>
                      <p style={{ fontFamily: 'var(--font-geist)', fontSize: 13, lineHeight: 1.55, color: 'var(--ink-2)', fontWeight: 500, fontStyle: 'normal', margin: 0 }}>
                        <strong style={{ fontWeight: 800 }}>What we did:</strong> Tried keeping prompt, model configuration, and evaluation as different tabs, with output below (inspired by Galileo and PromptLayer). This approach assumed users would primarily iterate on prompts and variables after configuring the model, with evaluations happening at the end.
                      </p>
                    </div>
                    <div style={{ background: '#F5DCDC', borderRadius: 0, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(1.5deg)', width: '100%', boxSizing: 'border-box' }}>
                      <p style={{ fontFamily: 'var(--font-geist)', fontSize: 13, lineHeight: 1.55, color: '#7d1a1a', fontWeight: 500, fontStyle: 'normal', margin: 0 }}>
                        <strong style={{ fontWeight: 800 }}>Why we dropped it:</strong> Outputs differ across models, and side-by-side comparison is essential, and this design restricted the use to one model.
                      </p>
                    </div>
                  </div>
                  <div style={{ backgroundImage: 'url(/images/projects/workbench-bg-iteration.png)', backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid #e8e8e8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', gap: 16, padding: '28px 20px' }}>
                    <img src="/images/projects/workbench-iteration1-a.png" alt="Workspace structure" style={{ width: '100%', height: 'auto', maxHeight: 280, objectFit: 'contain', borderRadius: 0}} />
                    <div style={{ background: '#FFF4D6', borderRadius: 0, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(-1.5deg)', width: '100%', boxSizing: 'border-box' }}>
                      <p style={{ fontFamily: 'var(--font-geist)', fontSize: 13, lineHeight: 1.55, color: 'var(--ink-2)', fontWeight: 500, fontStyle: 'normal', margin: 0 }}>
                        <strong style={{ fontWeight: 800 }}>What we did:</strong> Tried keeping the prompt and model configuration side by side, with output below and evaluations added afterward. This simplified the workflow for iterating on a single prompt and model.
                      </p>
                    </div>
                    <div style={{ background: '#F5DCDC', borderRadius: 0, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(1.5deg)', width: '100%', boxSizing: 'border-box' }}>
                      <p style={{ fontFamily: 'var(--font-geist)', fontSize: 13, lineHeight: 1.55, color: '#7d1a1a', fontWeight: 500, fontStyle: 'normal', margin: 0 }}>
                        <strong style={{ fontWeight: 800 }}>Why we dropped it:</strong> The design restricted users to one model at a time. Since outputs vary across models and configurations, side-by-side comparison is a core part of prompt iteration, making this approach limiting.
                      </p>
                    </div>
                  </div>
                </div>
              </figure>

              <p style={pStyle}>The core editing interface supports system, user, and assistant message roles, editable inline with support for media attachments. This mirrors the actual multi-turn structure of real AI conversations, not a simplified single-box editor.</p>
              <FList items={[
                { strong: 'Variables via {{variable_name}} syntax:', text: 'dynamic runtime inputs without re-opening the editor.' },
                { strong: 'Validation:', text: 'at least one user message required before running, so there are no silent errors or wasted API calls.' },
                { strong: 'Multimodal:', text: 'image and audio output types can be generated and previewed directly in the editor.' },
              ]} />
              <figure className="cs-img-full">
                <div style={{ width: '100%', aspectRatio: '16/9', background: '#f5f5f3', border: '1px solid #e8e8e8', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <img
                    src="/images/projects/workbench-editor.jpg"
                    alt="Workbench editor: system / user / assistant with variable support"
                    style={{ height: '90%', width: 'auto', maxWidth: '100%', objectFit: 'contain', borderRadius: 0}}
                  />
                </div>
                <figcaption style={{ fontSize: 12, color: '#111', marginTop: 10, lineHeight: 1.5, textAlign: 'center', fontStyle: 'italic' }}>Workbench editor: system / user / assistant with variable support</figcaption>
              </figure>

              <div className="cs-editor-grid cs-full-bleed" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginTop: 24, marginBottom: 24 }}>
                {[
                  { name: 'Variables', src: '/images/projects/workbench-variables-3.jpg', noHeightCap: true },
                  { name: 'Media output', src: '/images/projects/workbench-media-2.jpg' },
                  { name: 'Model selection', src: '/images/projects/workbench-models.jpg' },
                ].map(({ name, src, noHeightCap }) => (
                  <figure key={name} style={{ margin: 0 }}>
                    <div style={{ width: '100%', aspectRatio: '1/1', background: C.surface, border: src ? `1px solid ${C.border}` : `2px dashed ${C.border}`, borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8, color: C.dim, fontSize: 13, overflow: 'hidden' }}>
                      {src ? (
                        <img src={src} alt={name} style={{ width: '80%', height: 'auto', maxHeight: noHeightCap ? undefined : '100%', objectFit: 'contain' }} />
                      ) : (
                        <>
                          <span style={{ fontSize: 24 }}>🖼️</span>
                          Add screen here
                        </>
                      )}
                    </div>
                    <figcaption style={{ fontSize: 12, color: '#111', marginTop: 10, lineHeight: 1.5, textAlign: 'center', fontStyle: 'italic' }}>{name}</figcaption>
                  </figure>
                ))}
              </div>

              <figure className="cs-img-full">
                <div style={{ width: '100%', aspectRatio: '16/9', background: '#f5f5f3', border: '1px solid #e8e8e8', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <video
                    src="/videos/workbench-runprompt.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{ height: '90%', width: 'auto', maxWidth: '100%', objectFit: 'contain', borderRadius: 0}}
                  />
                </div>
                <figcaption style={{ fontSize: 12, color: '#111', marginTop: 10, lineHeight: 1.5, textAlign: 'center', fontStyle: 'italic' }}>Run prompt</figcaption>
              </figure>

              <DecisionLabel>Decision · 02</DecisionLabel>
              <h3 style={h3Style}>version history landing page: <em style={{ fontStyle: 'italic', fontWeight: 500 }}>your prompt's full arc at a glance</em></h3>

              <figure className="cs-img-full">
                <div className="cs-2col-grid" style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div style={{ backgroundImage: 'url(/images/projects/workbench-bg-iteration.png)', backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid #e8e8e8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', gap: 16, padding: '28px 20px' }}>
                    <img src="/images/projects/workbench-iteration2-a.png" alt="History log with variable tags per version" style={{ width: '100%', height: 'auto', maxHeight: 280, objectFit: 'contain', borderRadius: 0}} />
                    <div style={{ background: '#FFF4D6', borderRadius: 0, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(-1.5deg)', width: '100%', boxSizing: 'border-box' }}>
                      <p style={{ fontFamily: 'var(--font-geist)', fontSize: 13, lineHeight: 1.55, color: 'var(--ink-2)', fontWeight: 500, fontStyle: 'normal', margin: 0 }}>
                        <strong style={{ fontWeight: 800 }}>What we did:</strong> Listed every version in the log with its variable values and timestamp shown inline, so users could scan what changed without opening each entry.
                      </p>
                    </div>
                    <div style={{ background: '#F5DCDC', borderRadius: 0, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(1.5deg)', width: '100%', boxSizing: 'border-box' }}>
                      <p style={{ fontFamily: 'var(--font-geist)', fontSize: 13, lineHeight: 1.55, color: '#7d1a1a', fontWeight: 500, fontStyle: 'normal', margin: 0 }}>
                        <strong style={{ fontWeight: 800 }}>Why we dropped it:</strong> The inline variable tags cluttered the log at a glance and competed with the commit message. That detail mattered only after a version was opened, not before.
                      </p>
                    </div>
                  </div>
                  <div style={{ backgroundImage: 'url(/images/projects/workbench-bg-iteration.png)', backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid #e8e8e8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', gap: 16, padding: '28px 20px' }}>
                    <img src="/images/projects/workbench-iteration2-b.png" alt="Log filtered to only committed prompts" style={{ width: '100%', height: 'auto', maxHeight: 280, objectFit: 'contain', borderRadius: 0}} />
                    <div style={{ background: '#FFF4D6', borderRadius: 0, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(-1.5deg)', width: '100%', boxSizing: 'border-box' }}>
                      <p style={{ fontFamily: 'var(--font-geist)', fontSize: 13, lineHeight: 1.55, color: 'var(--ink-2)', fontWeight: 500, fontStyle: 'normal', margin: 0 }}>
                        <strong style={{ fontWeight: 800 }}>What we did:</strong> Tried filtering the log down to only committed versions, hiding intermediate autosaves so the history stayed short and easy to scan.
                      </p>
                    </div>
                    <div style={{ background: '#F5DCDC', borderRadius: 0, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(1.5deg)', width: '100%', boxSizing: 'border-box' }}>
                      <p style={{ fontFamily: 'var(--font-geist)', fontSize: 13, lineHeight: 1.55, color: '#7d1a1a', fontWeight: 500, fontStyle: 'normal', margin: 0 }}>
                        <strong style={{ fontWeight: 800 }}>Why we dropped it:</strong> Hiding autosaves meant users occasionally couldn't recover a specific in-progress edit. We kept the full log and used tags to mark what was meaningful instead.
                      </p>
                    </div>
                  </div>
                </div>
              </figure>

              <p style={pStyle}>The landing page for any prompt shows all versions chronologically, each with a commit message and model details. For the first time, users could see how a prompt had evolved, and jump back to any point in that history.</p>
              <FList items={[
                { strong: 'All / Commit filter:', text: 'the log defaults to every version, with a toggle to narrow it to committed ones only. The full history stays recoverable, and the shorter view is one click away when it\'s wanted.' },
                { strong: '3-dot menu per version:', text: 'Add/Edit tag, Edit Commit: common actions without navigating away.' },
                { strong: 'Default version always marked:', text: 'no ambiguity about which version is live in production.' },
              ]} />
              <figure className="cs-img-full">
                <div style={{ width: '100%', aspectRatio: '16/9', background: '#f5f5f3', border: '1px solid #e8e8e8', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <img
                    src="/images/projects/workbench-version-history.jpg"
                    alt="Version history landing: chronological prompt evolution"
                    style={{ height: '90%', width: 'auto', maxWidth: '100%', objectFit: 'contain', borderRadius: 0}}
                  />
                </div>
                <figcaption style={{ fontSize: 12, color: '#111', marginTop: 10, lineHeight: 1.5, textAlign: 'center', fontStyle: 'italic' }}>Version history landing: chronological prompt evolution</figcaption>
              </figure>

              <DecisionLabel>Decision · 03</DecisionLabel>
              <h3 style={h3Style}>Git-style commits: <em style={{ fontStyle: 'italic', fontWeight: 500 }}>version control for people who don't use Git</em></h3>
              <p style={pStyle}>Every save prompts for a commit message, and users choose between two paths, designed to feel familiar to engineers without confusing everyone else.</p>
              <FList items={[
                { strong: 'Just Commit:', text: 'saves the version to history without changing what\'s live. Safe during active iteration.' },
                { strong: 'Commit & Add tag:', text: 'saves and promotes the default version to production. Used when a prompt is ready to ship.' },
              ]} />
              <p style={pStyle}>A tag is what makes a version addressable from outside the Workbench. <strong style={{ color: C.ink, fontWeight: 700 }}>Production</strong> is what a live application fetches, <strong style={{ color: C.ink, fontWeight: 700 }}>Staging</strong> marks a candidate being tested before promotion, and <strong style={{ color: C.ink, fontWeight: 700 }}>Default</strong> is what gets served when a caller doesn&apos;t name one.</p>
              <p style={{ ...pStyle, marginBottom: 0 }}>The rule that made this safe to design around: a tag points to exactly one version at a time. Reassigning it is instant for every application fetching by that tag, which means <strong style={{ color: C.ink, fontWeight: 700 }}>rollback isn&apos;t a separate feature</strong> — it&apos;s just moving the tag back. That collapsed the scariest action in the product into the same gesture as shipping.</p>
              <figure className="cs-img-full">
                <div style={{ width: '100%', aspectRatio: '16/9', background: '#f5f5f3', border: '1px solid #e8e8e8', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <video
                    src="/videos/workbench-saveprompt.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{ height: '90%', width: 'auto', maxWidth: '100%', objectFit: 'contain', borderRadius: 0}}
                  />
                </div>
                <figcaption style={{ fontSize: 12, color: '#111', marginTop: 10, lineHeight: 1.5, textAlign: 'center', fontStyle: 'italic' }}>Commit flow: message input, two-path save</figcaption>
              </figure>

              <DecisionLabel>Decision · 04</DecisionLabel>
              <h3 style={h3Style}>side-by-side comparison: <em style={{ fontStyle: 'italic', fontWeight: 500 }}>up to 3 versions at once</em></h3>

              <figure className="cs-img-full">
                <div style={{ backgroundImage: 'url(/images/projects/workbench-bg-iteration.png)', backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid #e8e8e8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', gap: 16, padding: '28px 20px' }}>
                  <img src="/images/projects/workbench-iteration4-a.png" alt="Three-column version comparison with shared run bar and output rows" style={{ width: '100%', maxWidth: 520, height: 'auto', objectFit: 'contain', borderRadius: 0}} />
                  <div style={{ background: '#FFF4D6', borderRadius: 0, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(-1.5deg)', width: '100%', maxWidth: 520, boxSizing: 'border-box' }}>
                    <p style={{ fontFamily: 'var(--font-geist)', fontSize: 13, lineHeight: 1.55, color: 'var(--ink-2)', fontWeight: 500, fontStyle: 'normal', margin: 0 }}>
                      <strong style={{ fontWeight: 800 }}>What we did:</strong> Laid out each version as its own column with a single shared "Run prompt" action, so all versions executed together and outputs landed in matching rows below.
                    </p>
                  </div>
                  <div style={{ background: '#F5DCDC', borderRadius: 0, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(1.5deg)', width: '100%', maxWidth: 520, boxSizing: 'border-box' }}>
                    <p style={{ fontFamily: 'var(--font-geist)', fontSize: 13, lineHeight: 1.55, color: '#7d1a1a', fontWeight: 500, fontStyle: 'normal', margin: 0 }}>
                      <strong style={{ fontWeight: 800 }}>Why we dropped it:</strong> A single run action for all columns meant users couldn't test one version in isolation without re-running the rest, which wasted time and API calls once past 2 versions.
                    </p>
                  </div>
                </div>
              </figure>

              <p style={pStyle}>Instead of browser tabs and spreadsheets, users select up to 3 prompt versions and compare them in a single view. Each column shows output tokens, time taken, and cost, so the comparison is grounded in data.</p>
              <FList items={[
                { strong: 'Sync:', text: 'mirrors the base prompt structure across comparison columns, so users can isolate the change they\'re testing without rewriting from scratch.' },
              ]} />
              <figure className="cs-img-full">
                <div style={{ width: '100%', aspectRatio: '16/9', background: '#f5f5f3', border: '1px solid #e8e8e8', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <img
                    src="/images/projects/workbench-3-versions-compare.jpg"
                    alt="3-way comparison: output + cost + eval scores per version"
                    style={{ height: '90%', width: 'auto', maxWidth: '100%', objectFit: 'contain', borderRadius: 0}}
                  />
                </div>
                <figcaption style={{ fontSize: 12, color: '#111', marginTop: 10, lineHeight: 1.5, textAlign: 'center', fontStyle: 'italic' }}>3-way comparison: output + cost + eval scores per version</figcaption>
              </figure>

            </section>

            {/* ── 07 Platform ── */}
            <section id="sec-7" style={sectionStyle}>
              <SectionLabel>06 · Platform</SectionLabel>
              <h2 style={h2Style}>workbench as <em style={{ fontStyle: 'italic', fontWeight: 500 }}>a platform primitive.</em></h2>
              <p style={pStyle}>The Workbench wasn't designed as a standalone tool. Every prompt becomes a reusable asset that connects to the rest of the FutureAGI platform, so a prompt in Workbench can be used anywhere.</p>

              <div className="cs-platform-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, margin: '24px 0' }}>
                {[
                  { Icon: IconTable, name: 'Datasets', desc: 'Run any prompt against dataset rows to generate model outputs at scale.' },
                  { Icon: IconFlask, name: 'Experiments', desc: 'Compare prompt versions on the same data before promoting to production.' },
                  { Icon: IconCircleCheck, name: 'Evaluation', desc: 'Score outputs with 70+ built-in metrics: accuracy, tone, hallucination, latency.' },
                  { Icon: IconRobotFace, name: 'Simulation', desc: 'Use prompts directly in agent simulations to test real-world scenario behaviour.' },
                  { Icon: IconDeviceDesktop, name: 'Observability', desc: 'Link a prompt to production traces and close the loop between what you write and what you ship.' },
                  { Icon: IconApi, name: 'SDK & API', desc: 'Fetch any versioned prompt programmatically, and deploy an update without touching application code.' },
                ].map(c => (
                  <div key={c.name} style={{ padding: 16, border: `1px solid ${C.border}`, borderRadius: 0}}>
                    <c.Icon style={{ display: 'block', width: 20, height: 20, color: C.ink, marginBottom: 10 }} />
                    <div style={{ fontSize: 12.5, fontWeight: 800, color: C.ink, marginBottom: 3 }}>{c.name}</div>
                    <p style={{ fontSize: 12.5, color: C.muted, margin: 0, lineHeight: 1.5 }}>{c.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── 08 Impact ── */}
            <section id="sec-8" style={sectionStyle}>
              <SectionLabel>07 · Impact</SectionLabel>
              <h2 style={h2Style}>beta results <em style={{ fontStyle: 'italic', fontWeight: 500 }}>across ~150 users.</em></h2>
              <p style={pStyle}>The Workbench shipped to beta. Across the cohort, the metrics showed users weren't just adopting the features. They were changing how they worked.</p>

              <div className="cs-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '24px 0' }}>
                {[
                  { num: '70%', label: 'of users adopted version history in the first week', tag: 'Adoption' },
                  { num: '50%', label: 'reduction in time spent recreating lost prompts', tag: 'Speed' },
                  { num: '30%', label: 'improvement in prompt experimentation satisfaction', tag: 'Satisfaction' },
                  { num: '25%', label: 'increase in prompt quality scores via eval ratings', tag: 'Quality' },
                ].map(m => (
                  <div key={m.tag} style={{ background: '#fff', padding: '24px 18px' }}>
                    <div style={{ fontSize: 34, fontWeight: 800, color: C.ink, letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 8 }}>{m.num}</div>
                    <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginBottom: 8 }}>{m.label}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, fontWeight: 700 }}>{m.tag}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── 09 Reflection ── */}
            <section id="sec-9" style={sectionStyle}>
              <SectionLabel>08 · Reflection</SectionLabel>
              <h2 style={h2Style}>what this taught me <em style={{ fontStyle: 'italic', fontWeight: 500 }}>about abstraction.</em></h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12, marginTop: 8 }}>
                {[
                  "\"Git for prompts\" is correct technically, but the mental model had to be rebuilt for users who don't think in branches and commits. The two-button commit was the simplest version that still gave engineers full control.",
                  "Users started with \"can I get my old version back?\" Getting that answer to a confident yes was what made them trust the rest of the system.",
                  "Platform integration was a multiplier. A prompt in Workbench can be tested in Datasets, evaluated, used in Simulation, and fetched via SDK. That reusability made Workbench worth maintaining.",
                  "The Sync feature in comparison mode is a good example of balancing power-user precision with everyday usability. Power users needed it for isolation testing. Casual users needed it to be invisible. Both were true at the same time, and the design had to be both things simultaneously.",
                ].map((l, i) => (
                  <div key={i} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 0, padding: '20px 22px' }}>
                    <p style={{ fontSize: 14, color: C.text, lineHeight: 1.7, margin: 0 }}>{l}</p>
                  </div>
                ))}
              </div>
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
        .cs-body h2::first-letter,
        .cs-body h3::first-letter {
          text-transform: uppercase;
        }
        .cs-img-full {
          --co: max(0px, calc((100vw - var(--cr-width, 219px) - 760px) / 2));
          margin: 36px calc(-1 * var(--co));
        }
        .cs-full-bleed {
          --co: max(0px, calc((100vw - var(--cr-width, 219px) - 760px) / 2));
          margin-left: calc(-1 * var(--co));
          margin-right: calc(-1 * var(--co));
        }
        @media (max-width: 900px) {
          .cs-hero-zone { padding-left: 0; padding-top: 28px; }
          .cs-hero-inner { padding: 0 20px 28px; }
          .cs-hero-cover { padding: 0 20px 40px; }
          .cs-body { padding: 0 20px 60px; }
        }
        @media (max-width: 700px) {
          .cs-platform-grid { grid-template-columns: 1fr 1fr !important; }
          .cs-editor-grid { grid-template-columns: 1fr 1fr !important; }
          .cs-2col-grid { grid-template-columns: 1fr !important; }
          .cs-competitor-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .cs-stats-grid { grid-template-columns: 1fr 1fr !important; }
          .cs-insight-grid { grid-template-columns: 1fr !important; }
          .cs-goals-grid { grid-template-columns: 1fr !important; }
          .cs-goals-grid > div { border-right: none !important; border-bottom: 1px solid #e5e5e5; }
          .cs-goals-grid > div:last-child { border-bottom: none; }
          .cs-platform-grid { grid-template-columns: 1fr !important; }
          .cs-editor-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 420px) {
          .cs-stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

const sectionStyle: CSSProperties = { padding: '64px 0', borderTop: '1px solid #e5e5e5' }
const h2Style: CSSProperties = { fontSize: 'clamp(22px, 3.5vw, 36px)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.1, color: '#111', marginBottom: 22 }
const h3Style: CSSProperties = { fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em', color: '#111', marginBottom: 12, marginTop: 0 }
const h4Style: CSSProperties = { fontSize: 16, fontWeight: 800, letterSpacing: '-0.01em', color: '#111', marginBottom: 16, marginTop: 0 }
const pStyle: CSSProperties = { fontSize: 15.5, color: '#444', marginBottom: 18, lineHeight: 1.75 }

function SectionLabel({ children }: { children: ReactNode }) {
  return <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', marginBottom: 14, display: 'block' }}>{children}</span>
}

function DecisionLabel({ children }: { children: ReactNode }) {
  return <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', display: 'block', marginTop: 48, marginBottom: 10 }}>{children}</span>
}

function Pullquote({ children }: { children: ReactNode }) {
  return (
    <div style={{ margin: '32px 0', padding: '24px 28px', background: '#eaf5f4', borderLeft: '3px solid #0f5f6e', borderRadius: 0}}>
      <p style={{ fontSize: 17, lineHeight: 1.55, color: '#0f5f6e', fontWeight: 800, fontStyle: 'italic', margin: 0 }}>{children}</p>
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

function Img({ label, emoji, full, src }: { label: string; emoji: string; full?: boolean; src?: string }) {
  return (
    <figure className={full ? 'cs-img-full' : undefined} style={full ? undefined : { margin: '0' }}>
      <div style={{ width: '100%', aspectRatio: '16/9', background: '#f5f5f3', border: '1px solid #e8e8e8', borderLeft: full ? 'none' : undefined, borderRight: full ? 'none' : undefined, borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        {src ? (
          <img src={src} alt={label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <span style={{ fontSize: 36, opacity: 0.35 }}>{emoji}</span>
        )}
      </div>
      <figcaption style={{ fontSize: 12, color: '#111', marginTop: 10, lineHeight: 1.5, textAlign: 'center', fontStyle: 'italic' }}>{label}</figcaption>
    </figure>
  )
}

type IconProps = { style?: CSSProperties }

function IconTable({ style }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14" />
      <path d="M3 10h18" />
      <path d="M10 3v18" />
    </svg>
  )
}

function IconFlask({ style }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M9 3l6 0" />
      <path d="M10 9l4 0" />
      <path d="M10 3v6l-4 11a.7 .7 0 0 0 .5 1h11a.7 .7 0 0 0 .5 -1l-4 -11v-6" />
    </svg>
  )
}

function IconCircleCheck({ style }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
      <path d="M9 12l2 2l4 -4" />
    </svg>
  )
}

function IconRobotFace({ style }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2" />
      <path d="M9 16c1 .667 2 1 3 1s2 -.333 3 -1" />
      <path d="M9 7l-1 -4" />
      <path d="M15 7l1 -4" />
      <path d="M9 12v-1" />
      <path d="M15 12v-1" />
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

function IconApi({ style }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M4 13h5" />
      <path d="M12 16v-8h3a2 2 0 0 1 2 2v1a2 2 0 0 1 -2 2h-3" />
      <path d="M20 8v8" />
      <path d="M9 16v-5.5a2.5 2.5 0 0 0 -5 0v5.5" />
    </svg>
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
