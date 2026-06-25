import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Agent Simulation — Sanjana Londhe',
  description: "Building FutureAGI's scenario-based agent simulation system from scratch.",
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

export default function AgentSimulationCaseStudy() {
  return (
    <article style={{ background: COLORS.bg, color: '#555', fontSize: 17, lineHeight: 1.75 }}>
      <div className="as-content">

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
            <span className="as-label">FutureAGI</span>
            <span style={{ fontSize: 11, color: COLORS.textDim }}>/</span>
            <span className="as-label">Dec 2025 – Jan 2026</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 400,
            lineHeight: 1.15,
            letterSpacing: '-0.025em',
            color: COLORS.ink,
            marginBottom: 20,
          }}>
            Building FutureAGI&rsquo;s scenario-based agent simulation system from scratch
          </h1>

          <p style={{ fontSize: 17, color: COLORS.textMuted, marginBottom: 36, lineHeight: 1.6 }}>
            Enabling teams to rehearse AI agents against real-world edge cases and diverse personas before they ship — so failures happen in testing, not in front of paying customers.
          </p>

          <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
            <span className="as-tag">Product Design</span>
            <span className="as-tag">0 → 1 Feature</span>
            <span className="as-tag">Sole Designer</span>
            <span className="as-tag">Chat &amp; Voice</span>
          </div>

          <div style={{ marginBottom: 48 }}>
            <a
              href="https://www.figma.com/proto/t9nTxfQXrWF9OhKFj6hsSw/Casestudy?node-id=323-4236&p=f&t=q28oNCePdbHQNOPA-1&scaling=scale-down&content-scaling=fixed&page-id=323%3A4131&starting-point-node-id=323%3A4236"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-pill secondary"
            >
              View project ↗
            </a>
          </div>

          <p style={{
            fontSize: 17,
            color: '#666',
            lineHeight: 1.75,
            borderTop: `1px solid ${COLORS.border}`,
            paddingTop: 40,
          }}>
            Led end-to-end design for Agent Simulation — a 0→1 feature on FutureAGI, an AI lifecycle platform for enterprises. Working as the sole product designer alongside 2 ML engineers and 1 PM, I designed the full loop: define an agent, build scenarios with personas, simulate at scale, evaluate every conversation, and diagnose what to fix.
          </p>

          <div style={{
            position: 'relative',
            margin: '32px 0',
            aspectRatio: '16 / 9',
            borderRadius: 0,
            border: `1px solid ${COLORS.border}`,
            overflow: 'hidden',
            background: `url('/images/agent-simulation-hero.jpg') center / cover`,
          }}>
            <video
              src="/videos/agent-simulation-hero.mp4"
              autoPlay
              muted
              loop
              playsInline
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '80%',
                maxHeight: '80%',
                objectFit: 'contain',
                transform: 'translate(-50%, -50%)',
                borderRadius: 8,
                boxShadow: '0 24px 48px -16px rgba(0,0,0,.35)',
              }}
            />
          </div>
        </section>

        {/* ── TL;DR ── */}
        <Section label="TL;DR" title="The case study in four lines">
          <div className="as-tldr-grid">
            <TldrCell label="Situation">
              Teams shipped voice and chat AI agents built on happy-path conversations. Agents that <strong>demoed well broke the moment real users hit an edge case.</strong>
            </TldrCell>
            <TldrCell label="My role">
              I led design for Agent Simulation end to end (MVP). Sole product designer, working across 2 ML engineers and 1 PM.
            </TldrCell>
            <TldrCell label="The design">
              A system to rehearse an agent before launch: <strong>design personas and scenarios, simulate conversations at scale, score every one, and diagnose exactly what to fix.</strong>
            </TldrCell>
            <TldrCell label="The impact">
              In beta, teams catch agent failures pre-production and run hundreds of parallel conversations. Testing moved from a research task to a whole-team workflow.
            </TldrCell>
          </div>
        </Section>

        {/* ── Challenge ── */}
        <Section label="Challenge" title="It works in the demo, but will it behave with real users?">
          <p>
            FutureAGI helps teams evaluate, observe and improve LLM applications. But AI agents are multi-turn and non-deterministic — most teams shipped them on the strength of a few good demos. Three gaps showed up everywhere:
          </p>

          <div className="as-problem-cards">
            <ProblemCard num="01" title="Only the happy path">
              Agents were checked with a few manual conversations. The edge cases were never rehearsed.
            </ProblemCard>
            <ProblemCard num="02" title="Only the final answer">
              Testing graded the end result, not the path. Agents that reached a fine answer by interrupting, looping or skipping a step still passed.
            </ProblemCard>
            <ProblemCard num="03" title="Failures hit production">
              The first time an agent met a real edge case, it failed in front of a paying customer.
            </ProblemCard>
          </div>
        </Section>

        {/* ── Discovery ── */}
        <Section label="Discovery" title="How teams really test their agents">
          <p>
            I looked at 3 teams on the platform whose agents were live, took interviews, checked support calls, and reviewed the test setups they&rsquo;d done. Four patterns stood out.
          </p>

          <div className="as-disc-grid">
            <DiscCard title="Agents aren’t chatbots">
              An agent branches, calls tools and holds state across turns. Testing a single prompt or reply misses everything that actually makes it an agent.
            </DiscCard>
            <DiscCard title="The failure is in the messy middle">
              Agents rarely fail on the final answer. They fail mid-conversation — interrupting, looping, missing an escalation where no one was looking.
            </DiscCard>
            <DiscCard title="A bad call couldn’t be reproduced">
              When something broke, there was no way to re-run that exact conversation and see why. The lesson was lost with the call.
            </DiscCard>
            <DiscCard title="“Tested” meant a few manual chats">
              Coverage depended entirely on what one person happened to think to try. The dangerous cases were the ones nobody imagined.
            </DiscCard>
          </div>
        </Section>

        {/* ── Approach ── */}
        <Section label="Approach" title="A cycle to iterate and test agents">
          <p>
            Agent Simulation runs an agent through conversations it hasn&rsquo;t seen yet — in a loop of five connected stages, with the scenario graph at the centre.
          </p>

          <div className="as-loop-steps">
            <LoopStep n={1} name="Define">Connect the agent; design scenarios and personas.</LoopStep>
            <LoopStep n={2} name="Simulate">Run hundreds of conversations in parallel.</LoopStep>
            <LoopStep n={3} name="Evaluate">Score every call on the metrics that matter.</LoopStep>
            <LoopStep n={4} name="Diagnose">Fix My Agent surfaces a prioritised fix list.</LoopStep>
            <LoopStep n={5} name="Iterate">Apply fixes, re-run, compare to the baseline.</LoopStep>
          </div>

          <div className="as-loop-note">
            It&rsquo;s a loop, not a checklist. Each run sharpens the next. The agent rehearses, gets diagnosed, improves, and rehearses again before launch.
          </div>
        </Section>

        {/* ── Chapter 01 ── */}
        <Section chapter="Chapter 01" title="Finding the right testing model">
          <p>
            Before designing a single screen, I explored three fundamentally different answers to one question: where do the test conversations come from?
          </p>

          <div className="as-direction-cards">
            <DirectionCard img="Log replay flow" badge="rejected" title="Direction A: Replay production logs">
              Upload logs → Run evals. No edge cases, only ML teams can run it, limited test coverage.
            </DirectionCard>
            <DirectionCard img="Script writing flow" badge="rejected" title="Direction B: Hand-written scripts">
              Write conversations manually → Run evals. Still no edge cases, still engineer-only, and a difficult process to maintain.
            </DirectionCard>
            <DirectionCard img="Persona-driven simulation" badge="chosen" title="Direction C: Persona-driven simulation">
              Add personas → AI generates scenarios → Run simulation. Opens testing to the whole team and surfaces cases nobody imagined.
            </DirectionCard>
          </div>

          <h3 style={asH3}>Two refinements that made it real</h3>
          <p>Direction C was right in principle but rough in practice. Two structural changes did the most work:</p>

          <div className="as-before-after">
            <BeforeAfter
              after="From a flat list to a scenario graph"
              before="Each persona ran straight down a single script. One starting point, one path."
              afterText="Rebuilt as a branching graph. One scenario covers willing, hardship, dispute and hostile paths from a single starting point."
            />
            <BeforeAfter
              after="From “anything can happen” to exact nodes"
              before="Critical moments (self-harm mentions, hostile callers, escalation requests) had to be redrawn on every branch."
              afterText="Added global nodes: defined once, triggerable from anywhere in the flow. One definition covers all branches."
            />
          </div>

          <h3 style={asH3}>The big call: scenario graph as the core object</h3>
          <p>
            I made the scenario graph — not a flat list of test cases — the core object of the product. Branching paths, global safety nodes, and persona variety all hang off it. One scenario covers many real conversations.
          </p>
        </Section>

        {/* ── Chapter 02 ── */}
        <Section chapter="Chapter 02" title="Getting the navigation structure right">
          <p>
            The agent simulation flow has three phases: define an agent, create a scenario, run a simulation. I explored two structural approaches before landing on the final model.
          </p>

          <div className="as-disc-grid">
            <DiscCard title="Three-step linear flow — rejected">
              Grouped the entire setup into three sequential steps. But forcing users through a linear sequence made the flow feel heavy, especially for returning users who needed to edit one thing.
            </DiscCard>
            <DiscCard title="Separate sections in side nav — rejected">
              Broke the three phases apart with their own entry points. Worked well for returning users, but during first-time creation, clicking back to the sidenav after each step broke the flow entirely.
            </DiscCard>
          </div>

          <p>
            <strong>Solution: side nav structure with a continuous creation flow.</strong> Three sections stay separate — so returning users can jump directly to what they need. But during first-time setup, the experience is uninterrupted: once a user starts, the flow continues through scenario creation and into simulation without any manual navigation.
          </p>

          <Placeholder emoji="📐" label="Navigation structure sketches & final layout" />
        </Section>

        {/* ── Chapter 03 ── */}
        <Section chapter="Chapter 03" title="Final design — five surfaces, one loop">
          <DesignBlock num="Final Design · 01" title="Agent definition: 2 steps">
            <p>
              The agent creation flow is a two-step modal. Step one (Basic Info) captures the agent&rsquo;s name, type (voice or chat), language, and system prompt — the instructions that define how it behaves.
            </p>
            <p>
              Step two (Configuration) connects the agent to real infrastructure. FutureAGI supports four providers: Custom, ElevenLabs, Retell AI, and Vapi. For voice agents using ElevenLabs, setup involves linking an API key and Assistant ID, then pointing a webhook at FutureAGI&rsquo;s tracer endpoint — this is what streams live call events and traces into the platform for evaluation.
            </p>
            <Placeholder emoji="⚙️" label="Agent definition modal — Basic Info & Configuration steps" />
          </DesignBlock>

          <DesignBlock num="Final Design · 02" title="Scenario creation to cover edge cases">
            <p>
              A scenario is the test harness for your agent. It defines the customer profiles, conversation flows, and situational context the agent will encounter during simulation.
            </p>
            <p>
              Step 1 (Basic info): name the scenario, write a short description, set the number of test runs, and optionally upload real call recordings (MP3, WAV, text, PDF). The upload option means teams can ground simulations in actual historical calls rather than hypothetical ones. The scenario count (defaulting to 10) controls how many scenarios get generated across personas, giving statistical spread rather than a single anecdotal result.
            </p>
            <Placeholder emoji="📋" label="Scenario creation — basic info & upload" />

            <h3 style={{ ...asH3, marginTop: 40 }}>Personas to understand how the agent deals with people</h3>
            <p>
              Step 2: add personas. Personas are synthetic user profiles that simulated callers will embody. FutureAGI ships a library of pre-built ones with defined gender, age, location, personality, communication style, accent, and background noise level. Teams can also add custom personas.
            </p>
            <p>
              The reasoning: the same agent prompt behaves differently depending on who it&rsquo;s talking to. Personas force the agent to be evaluated across the actual diversity of your user base — not just against the average caller your team imagined when writing the prompt.
            </p>
            <Placeholder emoji="👥" label="Persona library — pre-built & custom profiles" />
          </DesignBlock>

          <DesignBlock num="Final Design · 03" title="Review scenarios before running — to cut the cost of errors">
            <p>
              Before running, we show the user exactly what they&rsquo;re about to simulate. The flow graph visualises the agent&rsquo;s decision tree: which node triggers which transition, what the prompts say at each branch. A table below maps each persona to a specific situation and the expected outcome.
            </p>
            <p>
              This review step exists because simulation is expensive and errors compound. If the flow graph shows the wrong branching logic, or a persona&rsquo;s situation doesn&rsquo;t match what you&rsquo;re testing, catching it here costs nothing. Catching it after 10 simulation runs means re-running everything.
            </p>
            <Placeholder emoji="🌲" label="Scenario review — flow graph & persona–situation table" />
          </DesignBlock>

          <DesignBlock num="Final Design · 04 & 05" title="Run simulation & evaluate results">
            <p>
              The final setup step is choosing what to measure. The team names the simulation run, opens the eval picker, and selects evaluations. The eval library is organised into three categories — Chat, Audio, and Quality — so teams aren&rsquo;t wading through voice-specific metrics when testing a chatbot, or ignoring hallucination checks on a voice agent. Custom evaluations can be added for anything the built-in library doesn&rsquo;t cover.
            </p>
            <p>
              Once the simulation completes, results surface in a single view. The run distribution bar shows how calls resolved at a glance. Systemic metrics like latency and cost sit alongside evaluation scores, so the team can see both how the agent performed and how it behaved. Each individual call is clickable so users can spot patterns across failures rather than just reading aggregates. The &ldquo;Fix my agent&rdquo; CTA sits at the top, making iteration the obvious next step.
            </p>
            <Placeholder emoji="📊" label="Simulation results — run distribution, systemic & evaluation metrics, call details" />
          </DesignBlock>
        </Section>

        {/* ── Impact ── */}
        <Section label="Impact" title="What changed once Simulation shipped">
          <div className="as-impact-grid">
            <ImpactCol label="For users" items={[
              'PMs and QA can test agents without writing code or building evals.',
              'Failures are caught before a paying customer sees them.',
              'Every bad call is easy to inspect and find where it broke.',
            ]} />
            <ImpactCol label="For the business" items={[
              '3 teams now run simulations before shipping an agent in beta.',
              'Edge-case failures are caught pre-production.',
              'Testing hundreds of calls made it faster to iterate and ship.',
            ]} />
            <ImpactCol label="From the team" items={[
              'The scenario graph became a shared testing primitive across the platform.',
              'Shifted the org from "demo it and ship" to "simulate it first."',
              'Opened agent testing beyond the ML team to product, QA and support.',
            ]} />
          </div>
        </Section>

        {/* ── Learnings ── */}
        <Section label="Learnings">
          <ul className="as-conclusion-list">
            <li>The scenario graph being the core object — not a flat list of test cases — was the decision that made everything else work. Branching paths and global safety nodes meant one scenario could cover far more ground than anyone could write by hand.</li>
            <li>Making non-engineers the primary user unlocked adoption. Once PMs and QA could run simulations without touching code, testing became a team habit rather than an ML-team bottleneck.</li>
            <li>The review step before running saved real cost. Simulation is expensive — catching a broken flow graph before 10 parallel runs is fundamentally different from catching it after.</li>
            <li>Designing for iteration, not just first use. The &ldquo;Fix my agent&rdquo; CTA wasn&rsquo;t a nice-to-have — it made the loop feel closed and gave teams a clear next action after every result.</li>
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
        .as-content { max-width: 760px; margin: 0 auto; padding: 0 24px; }
        .as-label { font-size: 11px; font-weight: 500; color: ${COLORS.textMuted}; letter-spacing: 0.08em; text-transform: uppercase; }
        .as-tag { font-size: 11px; font-weight: 500; letter-spacing: 0.07em; text-transform: uppercase; color: ${COLORS.textMuted}; border: 1px solid ${COLORS.border}; padding: 5px 12px; border-radius: 100px; }

        .as-tldr-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: ${COLORS.border}; border: 1px solid ${COLORS.border}; border-radius: 0; overflow: hidden; margin: 40px 0; }
        .as-tldr-cell { background: ${COLORS.bg}; padding: 28px 24px; }
        .as-tldr-label { font-size: 10px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: ${COLORS.textDim}; margin-bottom: 12px; }
        .as-tldr-cell p { font-size: 15px; color: #555; margin: 0; line-height: 1.65; }
        .as-tldr-cell strong { color: ${COLORS.ink}; font-weight: 600; }

        .as-problem-cards { display: grid; grid-template-columns: 1fr; gap: 1px; background: ${COLORS.border}; border: 1px solid ${COLORS.border}; border-radius: 0; overflow: hidden; margin: 32px 0; }
        .as-problem-card { background: ${COLORS.bg}; padding: 24px 28px; display: flex; gap: 20px; align-items: flex-start; }
        .as-problem-num { font-size: 11px; font-weight: 600; color: ${COLORS.textDim}; letter-spacing: 0.06em; min-width: 20px; padding-top: 2px; }
        .as-problem-title { font-size: 13px; font-weight: 600; color: ${COLORS.ink}; letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 8px; }
        .as-problem-card p { font-size: 15px; margin: 0; }

        .as-disc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 32px 0; }
        .as-disc-card { background: ${COLORS.surface}; border: 1px solid ${COLORS.border}; border-radius: 0; padding: 24px; }
        .as-disc-card-title { font-size: 15px; font-weight: 600; color: ${COLORS.ink}; margin-bottom: 10px; }
        .as-disc-card p { font-size: 14px; margin: 0; line-height: 1.65; }

        .as-loop-steps { display: flex; flex-direction: column; gap: 0; margin: 32px 0; border: 1px solid ${COLORS.border}; border-radius: 0; overflow: hidden; }
        .as-loop-step { display: flex; align-items: flex-start; gap: 20px; padding: 22px 24px; border-bottom: 1px solid ${COLORS.border}; background: ${COLORS.bg}; }
        .as-loop-step:last-child { border-bottom: none; }
        .as-loop-step-num { width: 28px; height: 28px; background: ${COLORS.surface2}; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; color: ${COLORS.textMuted}; flex-shrink: 0; }
        .as-loop-step-name { font-size: 12px; font-weight: 600; letter-spacing: 0.07em; text-transform: uppercase; color: ${COLORS.textMuted}; margin-bottom: 4px; }
        .as-loop-step-desc { font-size: 15px; color: #555; line-height: 1.55; margin: 0; }
        .as-loop-note { margin-top: 20px; padding: 20px 24px; background: ${COLORS.surface}; border: 1px solid ${COLORS.border}; border-radius: 0; font-size: 15px; color: #555; font-style: italic; }

        .as-direction-cards { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin: 32px 0; }
        .as-direction-card { border: 1px solid ${COLORS.border}; border-radius: 0; overflow: hidden; }
        .as-direction-card.chosen { border-color: ${COLORS.accent}; }
        .as-direction-card-img { background: ${COLORS.surface2}; aspect-ratio: 4/3; display: flex; align-items: center; justify-content: center; font-size: 11px; color: #aaa; border-bottom: 1px solid ${COLORS.border}; text-align: center; padding: 8px; }
        .as-direction-card-body { padding: 16px; }
        .as-direction-card-title { font-size: 13px; font-weight: 600; color: ${COLORS.ink}; margin-bottom: 8px; }
        .as-direction-card.chosen .as-direction-card-title { color: ${COLORS.accent}; }
        .as-direction-card p { font-size: 13px; margin: 0; line-height: 1.5; color: #777; }
        .as-direction-badge { display: inline-block; font-size: 10px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; padding: 3px 8px; border-radius: 4px; margin-bottom: 8px; }
        .as-badge-rejected { background: #feeaea; color: #c0392b; }
        .as-badge-chosen { background: #eaeefd; color: ${COLORS.accent}; }

        .as-before-after { display: flex; flex-direction: column; gap: 12px; margin: 32px 0; }
        .as-ba-row { display: flex; gap: 12px; }
        .as-ba-item { flex: 1; border: 1px solid ${COLORS.border}; border-radius: 0; overflow: hidden; }
        .as-ba-header { padding: 10px 16px; font-size: 11px; font-weight: 600; letter-spacing: 0.07em; text-transform: uppercase; border-bottom: 1px solid ${COLORS.border}; }
        .as-ba-header.before { background: #feeaea; color: #c0392b; }
        .as-ba-header.after { background: #eafaf1; color: #27ae60; }
        .as-ba-body { padding: 16px; font-size: 14px; color: #555; line-height: 1.6; }

        .as-design-block { margin-top: 56px; padding-top: 48px; border-top: 1px solid ${COLORS.border}; }
        .as-design-block:first-of-type { border-top: none; padding-top: 0; }
        .as-design-block-num { font-size: 11px; font-weight: 500; color: ${COLORS.textDim}; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 8px; }

        .as-impact-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1px; background: ${COLORS.border}; border: 1px solid ${COLORS.border}; border-radius: 0; overflow: hidden; margin: 32px 0; }
        .as-impact-col { background: ${COLORS.bg}; padding: 28px 24px; }
        .as-impact-col-label { font-size: 10px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: ${COLORS.textDim}; margin-bottom: 20px; }
        .as-impact-col ul { list-style: none; display: flex; flex-direction: column; gap: 14px; }
        .as-impact-col li { font-size: 14px; color: #555; line-height: 1.6; padding-left: 16px; position: relative; }
        .as-impact-col li::before { content: '—'; position: absolute; left: 0; color: ${COLORS.textDim}; }

        .as-conclusion-list { list-style: none; margin-top: 8px; }
        .as-conclusion-list li { padding: 18px 0; border-bottom: 1px solid ${COLORS.border}; font-size: 16px; line-height: 1.7; display: flex; gap: 16px; }
        .as-conclusion-list li:last-child { border-bottom: none; }
        .as-conclusion-list li::before { content: '—'; color: ${COLORS.textDim}; flex-shrink: 0; margin-top: 1px; }

        @media (max-width: 680px) {
          .as-disc-grid, .as-tldr-grid, .as-impact-grid { grid-template-columns: 1fr !important; }
          .as-direction-cards { grid-template-columns: 1fr !important; }
          .as-ba-row { flex-direction: column; }
        }
      `}</style>
    </article>
  )
}

const asH3: React.CSSProperties = { fontSize: 16, fontWeight: 600, color: '#111111', marginBottom: 10, marginTop: 40 }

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
        </div>
      )}
      {title && (
        <h2 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 400, color: COLORS.text, letterSpacing: '-0.02em', lineHeight: 1.25, marginBottom: 32 }}>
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
    <div className="as-tldr-cell">
      <div className="as-tldr-label">{label}</div>
      <p>{children}</p>
    </div>
  )
}

function ProblemCard({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <div className="as-problem-card">
      <span className="as-problem-num">{num}</span>
      <div>
        <div className="as-problem-title">{title}</div>
        <p>{children}</p>
      </div>
    </div>
  )
}

function DiscCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="as-disc-card">
      <div className="as-disc-card-title">{title}</div>
      <p>{children}</p>
    </div>
  )
}

function LoopStep({ n, name, children }: { n: number; name: string; children: React.ReactNode }) {
  return (
    <div className="as-loop-step">
      <div className="as-loop-step-num">{n}</div>
      <div>
        <div className="as-loop-step-name">{name}</div>
        <p className="as-loop-step-desc">{children}</p>
      </div>
    </div>
  )
}

function DirectionCard({ img, badge, title, children }: { img: string; badge: 'rejected' | 'chosen'; title: string; children: React.ReactNode }) {
  return (
    <div className={`as-direction-card ${badge === 'chosen' ? 'chosen' : ''}`}>
      <div className="as-direction-card-img">{img}</div>
      <div className="as-direction-card-body">
        <span className={`as-direction-badge as-badge-${badge}`}>{badge === 'chosen' ? 'Chosen' : 'Rejected'}</span>
        <div className="as-direction-card-title">{title}</div>
        <p>{children}</p>
      </div>
    </div>
  )
}

function BeforeAfter({ before, after, afterText }: { before: string; after: string; afterText: string }) {
  return (
    <div className="as-ba-row">
      <div className="as-ba-item">
        <div className="as-ba-header before">Before</div>
        <div className="as-ba-body">{before}</div>
      </div>
      <div className="as-ba-item">
        <div className="as-ba-header after">After — {after}</div>
        <div className="as-ba-body">{afterText}</div>
      </div>
    </div>
  )
}

function DesignBlock({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <div className="as-design-block">
      <div className="as-design-block-num">{num}</div>
      <h3 style={{ ...asH3, marginTop: 0, fontSize: 20, fontWeight: 500 }}>{title}</h3>
      {children}
    </div>
  )
}

function ImpactCol({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="as-impact-col">
      <div className="as-impact-col-label">{label}</div>
      <ul>
        {items.map(it => <li key={it}>{it}</li>)}
      </ul>
    </div>
  )
}
