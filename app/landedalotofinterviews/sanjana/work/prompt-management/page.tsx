import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Prompt Workbench: Sanjana Londhe',
  description: "Building FutureAGI's version control system for AI prompt engineering.",
}

const COLORS = {
  bg: '#ffffff',
  text: '#1a1a1a',
  textMuted: '#888888',
  textDim: '#bbbbbb',
  ink: '#111111',
  border: '#e8e8e8',
  surface: '#f7f7f7',
  surface2: '#f2f2f2',
  accent: '#2B3E8C',
}

export default function PromptWorkbenchCaseStudy() {
  return (
    <article style={{ background: COLORS.bg, color: '#555', fontSize: 17, lineHeight: 1.75 }}>
      <div className="wb-content">

        {/* breadcrumb */}
        <div style={{ paddingTop: 48 }}>
          <Link href="/landedalotofinterviews/sanjana/work" style={{
            fontSize: 11,
            fontWeight: 600,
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
            <span className="wb-label">FutureAGI</span>
            <span style={{ fontSize: 11, color: COLORS.textDim }}>/</span>
            <span className="wb-label">June 2025</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 500,
            lineHeight: 1.15,
            letterSpacing: '-0.025em',
            color: COLORS.ink,
            marginBottom: 20,
          }}>
            Building the Prompt Workbench: version control for AI prompt engineering
          </h1>

          <p style={{ fontSize: 17, color: COLORS.textMuted, marginBottom: 36, lineHeight: 1.6 }}>
            Turning an ad-hoc, overwrite-prone prompt workflow into a structured, versioned, collaborative system, so AI teams can experiment with confidence.
          </p>

          <div style={{ display: 'flex', gap: 8, marginBottom: 48, flexWrap: 'wrap' }}>
            <span className="wb-tag">Product Design</span>
            <span className="wb-tag">0 → 1 Feature</span>
            <span className="wb-tag">Beta · ~150 Users</span>
            <span className="wb-tag">Prompt Management</span>
          </div>

          <p style={{
            fontSize: 17,
            color: '#666',
            lineHeight: 1.75,
            borderTop: `1px solid ${COLORS.border}`,
            paddingTop: 40,
          }}>
            Led end-to-end design for Prompt Workbench, FutureAGI&rsquo;s dedicated prompt management system, working alongside a PM, 2 engineers, and QA. The product shipped to beta and became the central hub for prompt creation, versioning, comparison, and evaluation across the platform.
          </p>

          <Placeholder emoji="✏️" label="Prompt Workbench: full interface" />
        </section>

        {/* ── TL;DR ── */}
        <Section label="TL;DR" title="The case study in four lines">
          <div className="wb-tldr-grid">
            <TldrCell label="Situation">
              Prompts lived hardcoded in application logic. Teams <strong>overwrote working versions accidentally</strong>, had no way to track how a prompt evolved, and couldn&rsquo;t compare iterations before deploying.
            </TldrCell>
            <TldrCell label="My role">
              Sole product designer. Worked with a PM, 2 engineers, and QA across research, design, and beta rollout, June 2025.
            </TldrCell>
            <TldrCell label="The design">
              A versioned prompt workspace with <strong>Git-style commits, side-by-side comparison of up to 3 versions, variable support, and integrated evaluation</strong>, all in one continuous flow.
            </TldrCell>
            <TldrCell label="The impact">
              70% of beta users adopted version history. Teams reported a 50% reduction in time spent recreating lost prompts and a 25% improvement in prompt quality scores.
            </TldrCell>
          </div>
        </Section>

        {/* ── Challenge ── */}
        <Section label="Challenge" title="Prompt engineering without guardrails">
          <p>
            As AI-assisted workflows matured at FutureAGI, power users and enterprise teams were iterating heavily on prompt design, tweaking structure, variables, tone, and model parameters to squeeze out better outputs.
          </p>
          <p>
            But there was no systematic way to track that evolution. Prompts ended up hardcoded in application logic, buried in Notion docs, or duplicated across spreadsheets. Changes were hard to track, previous versions were impossible to recover, and there was no consistent way to measure which version actually performed better.
          </p>
          <p>
            The goal: make prompt engineering <strong>repeatable, measurable, and collaborative</strong>, and turn Workbench into the central hub for AI experimentation on the platform.
          </p>
        </Section>

        {/* ── Discovery ── */}
        <Section label="Discovery" title="What user sessions revealed">
          <p>
            Through sessions with AI engineers and prompt creators actively using the platform, four sharp patterns emerged that shaped the entire design direction.
          </p>

          <div className="wb-insight-grid">
            <InsightCard icon="😬" title="Accidental overwrites were common">
              Users regularly destroyed working prompts by editing without saving a copy first. There was no safety net, no undo, no history, no fallback.
            </InsightCard>
            <InsightCard icon="🕳️" title="No visibility into prompt evolution">
              Teams had no way to see how a prompt changed over time. The reasoning behind a tweak was gone the moment the page refreshed.
            </InsightCard>
            <InsightCard icon="⚖️" title="Side-by-side comparison was manual">
              Comparing two prompt versions meant opening multiple browser tabs and copying outputs into a spreadsheet. Nobody wanted to do it, so most decisions were gut-feel.
            </InsightCard>
            <InsightCard icon="🧑‍💻" title="Users wanted Git: but simpler">
              Engineers recognised the pattern immediately: &ldquo;This is just version control for prompts.&rdquo; Non-technical users wanted the same safety, without the Git mental model.
            </InsightCard>
          </div>

          <p>
            These four insights locked in the three design pillars: <strong>versioning, comparison, and evaluation.</strong>
          </p>
        </Section>

        {/* ── Design Goals ── */}
        <Section label="Design goals" title="Four principles to design toward">
          <div className="wb-goals">
            <GoalRow num="01" title="Clarity">
              Visualise prompt evolution and version history so users always know where they are and where they&rsquo;ve been.
            </GoalRow>
            <GoalRow num="02" title="Control">
              Let users save, revert, and mark defaults confidently, without fear of destroying something that was working.
            </GoalRow>
            <GoalRow num="03" title="Continuity">
              Keep users in flow while editing, testing, and comparing, no context-switching between separate tools or tabs.
            </GoalRow>
            <GoalRow num="04" title="Scalability">
              Support models, parameters, tools, and variables within the same workspace so the product grows with advanced users.
            </GoalRow>
          </div>
        </Section>

        {/* ── Chapter 01 ── */}
        <Section chapter="Chapter 01" title="Five surfaces, one unified workspace">
          <p>
            Each design decision maps directly to a pain point from research. Rather than building a feature list, the design was structured as a continuous workflow, from landing on a prompt, to editing, committing, comparing, and evaluating, with no dead ends.
          </p>

          <DesignBlock num="Decision · 01" title="Prompt landing page: your version history at a glance">
            <p>
              The landing page for any prompt shows all versions chronologically, each with a commit message and model details. This directly addressed the &ldquo;no visibility into evolution&rdquo; problem; for the first time, users could see the full arc of a prompt&rsquo;s history in one view.
            </p>
            <FeatureRow>Quick actions via a 3-dot menu per version: Rename, Save, Add Commit, common tasks without navigating away.</FeatureRow>
            <FeatureRow>Default versions are visually marked, so there&rsquo;s never ambiguity about which version is live.</FeatureRow>
            <Placeholder emoji="📜" label="Prompt landing page: version history chronology" />
          </DesignBlock>

          <DesignBlock num="Decision · 02" title="The Workbench: edit, run, and test in one place">
            <p>
              The core editing interface supports system, user, and assistant message roles, editable inline with support for media attachments. This mirrors the actual multi-turn structure of real AI conversations, not a simplified single-box editor.
            </p>
            <FeatureRow>Variables via <code className="wb-code">{'{{variable_name}}'}</code> syntax, dynamic inputs at runtime without re-opening the editor.</FeatureRow>
            <FeatureRow>Dynamic input validation ensures at least one user message before running, preventing silent errors and wasted API calls.</FeatureRow>
            <FeatureRow>Multimodal support: image and audio output types can be generated and previewed directly in the Workbench.</FeatureRow>
            <Placeholder emoji="⚡" label="Workbench editor: system / user / assistant message structure with variables" />
          </DesignBlock>

          <DesignBlock num="Decision · 03" title="Version control and commits: Git, but for everyone">
            <p>
              The commit flow was designed to feel familiar to engineers without alienating non-technical users. Every save prompts for a commit message, and users choose between two actions:
            </p>
            <FeatureRow><strong>Just Commit</strong>: saves the version to history without changing what&rsquo;s live. Safe to use during active iteration.</FeatureRow>
            <FeatureRow><strong>Commit &amp; Set as Default</strong>: saves and immediately promotes this version to production. Used when a prompt is ready to ship.</FeatureRow>
            <p>
              Visual feedback confirms the save and version tagging, an important trust signal for users who had previously lost work with no warning.
            </p>
            <Placeholder emoji="💾" label="Commit flow: message input, Just Commit vs Commit & Set as Default" />
          </DesignBlock>

          <DesignBlock num="Decision · 04" title="Side-by-side comparison: up to 3 versions at once">
            <p>
              Instead of manually copying outputs to a spreadsheet, users can select up to 3 prompt versions and compare them in a single view. Each column shows output tokens, time taken, and cost, so the comparison is grounded in data, not just text vibes.
            </p>
            <FeatureRow><strong>Sync feature</strong>: mirrors the base prompt structure across comparison columns, so users can isolate the change they&rsquo;re testing without rewriting from scratch.</FeatureRow>
            <FeatureRow>Evaluation scores sit inline next to outputs, no separate tab needed to see how each version performed.</FeatureRow>
            <Placeholder emoji="⚖️" label="Version comparison: 3 columns, output + cost + eval scores" />
          </DesignBlock>

          <DesignBlock num="Decision · 05" title="Prompt evaluation: score before you ship">
            <p>
              After running a prompt, users can test it against built-in evaluation metrics: accuracy, relevance, tone, hallucination rate, latency. The eval library is organised into Chat, Audio, and Quality categories so users only see what&rsquo;s relevant to their agent type.
            </p>
            <FeatureRow>Row-level re-runs let users test specific variable combinations without re-running the entire prompt.</FeatureRow>
            <FeatureRow>Eval results are comparable across versions, making the decision of &ldquo;which version to promote&rdquo; evidence-based rather than intuition-driven.</FeatureRow>
            <Placeholder emoji="📐" label="Prompt evaluation: metric picker, row-level re-run, results table" />
          </DesignBlock>
        </Section>

        {/* ── Chapter 02 ── */}
        <Section chapter="Chapter 02" title="Workbench as a platform primitive">
          <p>
            The Workbench wasn&rsquo;t designed as a standalone tool, every prompt becomes a reusable asset that connects to the rest of the FutureAGI platform. This was a deliberate architectural decision: if a prompt lives in Workbench, it can be referenced anywhere.
          </p>

          <div className="wb-connections">
            <ConnectionCard icon="📊" name="Datasets">
              Run any prompt against dataset rows to generate model outputs at scale, batch testing without leaving the platform.
            </ConnectionCard>
            <ConnectionCard icon="🧪" name="Experiments">
              Compare prompt versions side-by-side on the same data to measure which performs better before promoting.
            </ConnectionCard>
            <ConnectionCard icon="🔬" name="Evaluation">
              Score prompt outputs with 70+ built-in metrics, accuracy, tone, hallucination, latency, to measure quality systematically.
            </ConnectionCard>
            <ConnectionCard icon="🤖" name="Simulation">
              Use prompts directly in agent simulations, test how your prompt behaves when an AI agent runs it against real-world scenarios.
            </ConnectionCard>
            <ConnectionCard icon="📈" name="Observability">
              Link a prompt to production traces and see exactly how it performs on real traffic, closing the loop between what you write and what you ship.
            </ConnectionCard>
            <ConnectionCard icon="⚙️" name="SDK & API">
              Fetch any versioned prompt programmatically at runtime, deploy a prompt update without touching application code.
            </ConnectionCard>
          </div>
        </Section>

        {/* ── Impact ── */}
        <Section label="Impact" title="Beta results across ~150 users">
          <p>
            The Prompt Workbench shipped to beta with ~150 users. Across that cohort, the metrics we tracked showed the design was working, users weren&rsquo;t just adopting the features, they were changing their workflow.
          </p>

          <div className="wb-metrics">
            <MetricCell num="70%" label="of users adopted version history" />
            <MetricCell num="50%" label="reduction in time recreating lost prompts" />
            <MetricCell num="30%" label="improvement in prompt experimentation satisfaction" />
            <MetricCell num="25%" label="increase in prompt quality scores via eval ratings" />
          </div>
        </Section>

        {/* ── Learnings ── */}
        <Section label="Learnings">
          <ul className="wb-conclusion-list">
            <li>The hardest design challenge wasn&rsquo;t the features, it was finding the right abstraction. &ldquo;Git for prompts&rdquo; is correct technically, but the mental model had to be rebuilt for users who don&rsquo;t think in branches and commits. The two-button commit (Just Commit vs Commit &amp; Set as Default) was the simplest version of that abstraction that still gave engineers full control.</li>
            <li>Designing for loss aversion first unlocked adoption. Users didn&rsquo;t start with comparison or evaluation, they started with &ldquo;can I get my old version back?&rdquo; Getting that answer to a confident yes was what made them trust the rest of the system.</li>
            <li>Platform integration was a multiplier, not a feature. A prompt that lives in Workbench can be tested in Datasets, evaluated, fed into Optimization, used in Simulation, and fetched via SDK. That reusability made Workbench worth maintaining, not just worth building.</li>
            <li>Balancing power-user needs with everyday usability was the core tension throughout. The Sync feature in comparison mode is a good example: power users needed it for precision testing, but it had to be invisible enough that casual users weren&rsquo;t confused by it.</li>
          </ul>
        </Section>

        <div style={{
          marginTop: 80,
          paddingTop: 32,
          paddingBottom: 64,
          borderTop: `1px solid ${COLORS.border}`,
        }}>
          <Link href="/landedalotofinterviews/sanjana/work" style={{
            fontSize: 12,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            fontWeight: 600,
            color: COLORS.textMuted,
          }}>
            ← Back to all work
          </Link>
        </div>
      </div>

      <style>{`
        .wb-content { max-width: 760px; margin: 0 auto; padding: 0 24px; }
        .wb-label { font-size: 11px; font-weight: 600; color: ${COLORS.textMuted}; letter-spacing: 0.08em; text-transform: uppercase; }
        .wb-tag { font-size: 11px; font-weight: 600; letter-spacing: 0.07em; text-transform: uppercase; color: ${COLORS.textMuted}; border: 1px solid ${COLORS.border}; padding: 5px 12px; border-radius: 0; }

        .wb-tldr-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: ${COLORS.border}; border: 1px solid ${COLORS.border}; overflow: hidden; margin: 40px 0; }
        .wb-tldr-cell { background: ${COLORS.bg}; padding: 28px 24px; }
        .wb-tldr-label { font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: ${COLORS.textDim}; margin-bottom: 12px; }
        .wb-tldr-cell p { font-size: 15px; color: #555; margin: 0; line-height: 1.65; }
        .wb-tldr-cell strong { color: ${COLORS.ink}; font-weight: 700; }

        .wb-insight-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 32px 0; }
        .wb-insight-card { background: ${COLORS.surface}; border: 1px solid ${COLORS.border}; border-radius: 0; padding: 24px; }
        .wb-insight-icon { font-size: 20px; margin-bottom: 10px; }
        .wb-insight-title { font-size: 14px; font-weight: 700; color: ${COLORS.ink}; margin-bottom: 8px; }
        .wb-insight-card p { font-size: 14px; margin: 0; line-height: 1.6; }

        .wb-goals { display: flex; flex-direction: column; gap: 0; margin: 32px 0; border: 1px solid ${COLORS.border}; border-radius: 0; overflow: hidden; }
        .wb-goal { display: flex; gap: 20px; align-items: flex-start; padding: 20px 24px; border-bottom: 1px solid ${COLORS.border}; background: ${COLORS.bg}; }
        .wb-goal:last-child { border-bottom: none; }
        .wb-goal-num { font-size: 11px; font-weight: 700; color: ${COLORS.textDim}; min-width: 24px; padding-top: 2px; letter-spacing: 0.04em; }
        .wb-goal-title { font-size: 14px; font-weight: 700; color: ${COLORS.ink}; margin-bottom: 4px; }
        .wb-goal p { font-size: 14px; margin: 0; color: #666; line-height: 1.6; }

        .wb-design-block { margin-top: 56px; padding-top: 48px; border-top: 1px solid ${COLORS.border}; }
        .wb-design-block:first-of-type { margin-top: 32px; }
        .wb-design-block-num { font-size: 11px; font-weight: 600; color: ${COLORS.textDim}; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 8px; }

        .wb-feature-row { display: flex; gap: 16px; align-items: flex-start; margin: 12px 0; padding: 16px; background: ${COLORS.surface}; border-radius: 0; border: 1px solid ${COLORS.border}; }
        .wb-feature-dot { width: 6px; height: 6px; border-radius: 50%; background: ${COLORS.textDim}; margin-top: 8px; flex-shrink: 0; }
        .wb-feature-text { font-size: 15px; color: #555; line-height: 1.6; }
        .wb-code { font-family: 'SF Mono', 'Fira Code', monospace; font-size: 13px; background: #f0f0f0; border: 1px solid #ddd; padding: 2px 8px; border-radius: 0; color: #444; }

        .wb-connections { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 32px 0; }
        .wb-connection { display: flex; gap: 14px; padding: 16px; border: 1px solid ${COLORS.border}; border-radius: 0; align-items: flex-start; }
        .wb-connection-icon { font-size: 18px; flex-shrink: 0; }
        .wb-connection-name { font-size: 13px; font-weight: 700; color: ${COLORS.ink}; margin-bottom: 4px; }
        .wb-connection p { font-size: 13px; color: #777; margin: 0; line-height: 1.5; }

        .wb-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: ${COLORS.border}; border: 1px solid ${COLORS.border}; border-radius: 0; overflow: hidden; margin: 32px 0; }
        .wb-metric { background: ${COLORS.bg}; padding: 24px 20px; }
        .wb-metric-num { font-size: 28px; font-weight: 600; color: ${COLORS.ink}; letter-spacing: -0.02em; line-height: 1.1; margin-bottom: 6px; }
        .wb-metric-label { font-size: 12px; color: ${COLORS.textMuted}; line-height: 1.4; }

        .wb-conclusion-list { list-style: none; margin-top: 8px; }
        .wb-conclusion-list li { color: #555; padding: 18px 0; border-bottom: 1px solid ${COLORS.border}; font-size: 16px; line-height: 1.7; display: flex; gap: 16px; }
        .wb-conclusion-list li:last-child { border-bottom: none; }
        .wb-conclusion-list li::before { content: '·'; color: ${COLORS.textDim}; flex-shrink: 0; margin-top: 1px; }

        @media (max-width: 680px) {
          .wb-tldr-grid, .wb-insight-grid, .wb-connections, .wb-metrics { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </article>
  )
}

function Section({
  label, chapter, title, children,
}: { label?: string; chapter?: string; title?: string; children: React.ReactNode }) {
  return (
    <section style={{ padding: '80px 0', borderTop: `1px solid ${COLORS.border}` }}>
      {label && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
          <span style={{ fontSize: 13, color: COLORS.textDim }}>/</span>
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555' }}>{label}</span>
        </div>
      )}
      {chapter && (
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.textDim, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
            {chapter}
          </div>
        </div>
      )}
      {title && (
        <h2 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 500, color: COLORS.text, letterSpacing: '-0.02em', lineHeight: 1.25, marginBottom: 32 }}>
          {title}
        </h2>
      )}
      {children}
    </section>
  )
}

function Placeholder({ emoji, label, ratio = '16 / 9' }: { emoji: string; label: string; ratio?: string }) {
  return (
    <div style={{
      margin: '32px 0',
      aspectRatio: ratio,
      background: COLORS.surface2,
      borderRadius: 0,
      border: `1px solid ${COLORS.border}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: 8,
      color: '#aaa',
      fontSize: 13,
      textAlign: 'center',
      padding: 16,
    }}>
      <span style={{ fontSize: 24 }}>{emoji}</span>
      {label}
    </div>
  )
}

function TldrCell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="wb-tldr-cell">
      <div className="wb-tldr-label">{label}</div>
      <p>{children}</p>
    </div>
  )
}

function InsightCard({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <div className="wb-insight-card">
      <div className="wb-insight-icon">{icon}</div>
      <div className="wb-insight-title">{title}</div>
      <p>{children}</p>
    </div>
  )
}

function GoalRow({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <div className="wb-goal">
      <span className="wb-goal-num">{num}</span>
      <div>
        <div className="wb-goal-title">{title}</div>
        <p>{children}</p>
      </div>
    </div>
  )
}

function DesignBlock({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <div className="wb-design-block">
      <div className="wb-design-block-num">{num}</div>
      <h3 style={{ fontSize: 20, fontWeight: 600, color: COLORS.ink, marginBottom: 10, marginTop: 0 }}>{title}</h3>
      {children}
    </div>
  )
}

function FeatureRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="wb-feature-row">
      <div className="wb-feature-dot" />
      <div className="wb-feature-text">{children}</div>
    </div>
  )
}

function ConnectionCard({ icon, name, children }: { icon: string; name: string; children: React.ReactNode }) {
  return (
    <div className="wb-connection">
      <div className="wb-connection-icon">{icon}</div>
      <div>
        <div className="wb-connection-name">{name}</div>
        <p>{children}</p>
      </div>
    </div>
  )
}

function MetricCell({ num, label }: { num: string; label: string }) {
  return (
    <div className="wb-metric">
      <div className="wb-metric-num">{num}</div>
      <div className="wb-metric-label">{label}</div>
    </div>
  )
}
