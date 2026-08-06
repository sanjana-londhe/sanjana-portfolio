import type { Metadata } from 'next'
import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import CaseRail, { type CaseRailSection } from '@/components/layout/CaseRail'

export const metadata: Metadata = {
  title: 'Agent Simulation — Sanjana Londhe',
  description: 'Designing a test harness that lets teams stress-test voice and chat AI agents before production — catching failures no one knew to look for.',
}

const SECTIONS: CaseRailSection[] = [
  { id: 'overview', label: 'overview' },
  { id: 'sec-1', num: '01', label: 'the gap' },
  { id: 'sec-2', num: '02', label: 'discovery' },
  { id: 'sec-3', num: '03', label: 'competitive' },
  { id: 'sec-4', num: '04', label: 'the mental model' },
  { id: 'sec-5', num: '05', label: 'iterations' },
  { id: 'sec-6', num: '06', label: 'agent definition' },
  { id: 'sec-7', num: '07', label: 'scenarios' },
  { id: 'sec-8', num: '08', label: 'personas' },
  { id: 'sec-9', num: '09', label: 'running a test' },
  { id: 'sec-10', num: '10', label: 'platform' },
  { id: 'sec-11', num: '11', label: 'impact' },
  { id: 'sec-12', num: '12', label: 'reflection' },
]

const C = {
  ink: '#111', text: '#444', muted: '#777', dim: '#bbb',
  border: '#e5e5e5', surface: '#f8f8f8',
}

export default function AgentSimulationPage() {
  return (
    <div style={{ background: '#fff' }}>
      <div style={{ display: 'flex', background: '#fff' }}>
        <CaseRail
          title="Agent Simulation"
          role="Sole product designer"
          timeline="Dec 2025 – Jan 2026 · FutureAGI"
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
            {['Product Design', 'AI Platform', '0 → 1 Feature', 'FutureAGI'].map(t => (
              <span key={t} style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.muted, border: `1px solid ${C.border}`, padding: '5px 14px', borderRadius: 0}}>{t}</span>
            ))}
          </div>

          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.03em', color: C.ink, marginBottom: 18 }}>
            testing AI agents <em style={{ fontStyle: 'italic', fontWeight: 500 }}>before a single call goes live.</em>
          </h1>

          <p style={{ fontSize: 18, lineHeight: 1.7, color: C.muted, maxWidth: 640, marginBottom: 32 }}>
            AI teams were deploying voice and chat agents to real users and learning from live failures. I designed the <strong style={{ color: C.text, fontWeight: 700 }}>Simulation creation flow</strong> — three independent building blocks that let teams stress-test agents against realistic customers, in every scenario, before production.
          </p>

          <a
            href="https://www.figma.com/proto/t9nTxfQXrWF9OhKFj6hsSw/Casestudy?node-id=323-4236&p=f&t=q28oNCePdbHQNOPA-1&scaling=scale-down&content-scaling=fixed&page-id=323%3A4131&starting-point-node-id=323%3A4236"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-block', fontSize: 13, fontWeight: 600, color: C.ink, border: `1px solid ${C.border}`, padding: '10px 20px', borderRadius: 0, textDecoration: 'none' }}
          >
            View presentation ↗
          </a>
        </div>

        <div className="cs-hero-cover">
          <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden', borderRadius: 0, border: `1px solid ${C.border}` }}>
            <img
              src="/images/agent-simulation-bg.jpg"
              alt=""
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <video
              src="/videos/agent-simulation-hero.mp4"
              poster="/images/agent-simulation-bg.jpg"
              autoPlay muted loop playsInline
              style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', height: '90%', width: 'auto', objectFit: 'contain', borderRadius: 0, boxShadow: '0 24px 48px -16px rgba(0,0,0,.45)' }}
            />
          </div>
        </div>
      </header>

        <article>
          <div className="cs-body">

            {/* ── Overview ── */}
            <section id="overview" style={{ paddingTop: 48, paddingBottom: 64 }}>
              <div className="cs-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '0 0 40px' }}>
                {[
                  { num: '3', desc: 'independent building blocks — Agent Definition, Scenarios, Personas — composed freely at run time', tag: 'Architecture' },
                  { num: '4', desc: 'scenario types: Graph, Dataset, Script, SOP — covering manual, structured, and AI-generated test cases', tag: 'Scenarios' },
                  { num: '18', desc: 'pre-built personas out of the box, plus fully configurable custom personas for voice and chat', tag: 'Personas' },
                  { num: '2', desc: 'agent channels supported — voice (phone) and chat — each with channel-specific configuration', tag: 'Channels' },
                ].map((s, i) => (
                  <div key={i} style={{ padding: '24px 20px', borderRight: i < 3 ? `1px solid ${C.border}` : 'none' }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: C.ink, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 8 }}>{s.num}</div>
                    <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginBottom: 8 }}>{s.desc}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, fontWeight: 700 }}>{s.tag}</div>
                  </div>
                ))}
              </div>

              <Snapshot rows={[
                ['Role', 'Sole product designer — end-to-end creation flow, concept architecture, and UI for all three building blocks'],
                ['Team', '1 designer (me) + 2 ML engineers + 1 PM'],
                ['Timeline', 'Dec 2025 – Jan 2026'],
                ['Platform', 'FutureAGI (web app)'],
                ['Surfaces', 'Agent Definition, Scenarios (4 types), Personas, Run Simulation — every screen in the simulation setup flow'],
                ['Connects to', 'Evaluation (scoring), Observability (replay), Fix My Agent (diagnostics), Datasets (scenario sourcing)'],
              ]} />
            </section>

            {/* ── 01 The gap ── */}
            <section id="sec-1" style={sectionStyle}>
              <SectionLabel>01 · The gap</SectionLabel>
              <h2 style={h2Style}>AI agents were shipping <em style={{ fontStyle: 'italic', fontWeight: 500 }}>untested.</em></h2>
              <p style={pStyle}>Teams building voice and chat agents on FutureAGI had no systematic way to test them before going live. They ran a few manual chats, declared the agent &quot;tested,&quot; and shipped — hoping production traffic wouldn&apos;t surface something they&apos;d missed.</p>
              <p style={pStyle}>It always did. Edge cases hit users first. By the time a failure was caught, it had already happened in production, and there was no way to reproduce the exact conditions that caused it.</p>
              <p style={{ ...pStyle, marginBottom: 12 }}>Three gaps defined the problem space:</p>
              <FList items={[
                { strong: 'Only the happy path was tested.', text: 'Teams validated the scenario where everything worked. The moments where things went wrong — ambiguous input, unexpected tool calls, mid-conversation failures — never got tested.' },
                { strong: 'Only the final answer was graded.', text: "If the agent's last response was correct, it passed. Nobody was looking at what happened in between." },
                { strong: 'Failures hit production before they were caught.', text: 'There was no pre-production environment for agent behaviour, only real users experiencing real failures.' },
              ]} />
            </section>

            {/* ── 02 Discovery ── */}
            <section id="sec-2" style={sectionStyle}>
              <SectionLabel>02 · Discovery</SectionLabel>
              <h2 style={h2Style}>four things we learned <em style={{ fontStyle: 'italic', fontWeight: 500 }}>from the research.</em></h2>
              <p style={pStyle}>Sessions with ML engineers, PMs, and QA teams who built and maintained agents revealed four patterns that shaped every design decision that followed.</p>

              <div className="cs-insight-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, margin: '32px 0' }}>
                {[
                  { icon: '🤖', title: "Agents aren't chatbots", body: "An agent makes tool calls, branches on intermediate outputs, and handles multi-turn logic. Testing it like a chatbot — one input, one output — misses 90% of what can go wrong.", bg: '#ffe066', ink: '#241f00', mute: '#2b2500', rotate: -2 },
                  { icon: '💀', title: 'Failure lives in the messy middle', body: 'The final answer could be correct even when the reasoning path was broken. Grading only the output let entire categories of failure go undetected.', bg: '#FFC9C9', ink: '#5c1010', mute: '#6b1a1a', rotate: 1.5 },
                  { icon: '🔁', title: "Can't reproduce bad calls", body: "When something went wrong in production, teams had no way to replay the exact conversation state that caused it — every debug attempt was starting from scratch.", bg: '#a8e6cf', ink: '#0f3d2b', mute: '#164a35', rotate: -1.5 },
                  { icon: '🧪', title: '"Tested" meant a few manual chats', body: 'The bar for "done testing" was three or four conversations where the agent happened to work. Nobody called this inadequate — it was just how it was done.', bg: '#c9d8ff', ink: '#131b3a', mute: '#1d2a52', rotate: 2 },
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

              <Pullquote>The insight that unlocked the design: testing an agent isn&apos;t testing a response — it&apos;s testing a decision tree. The tool had to reflect that.</Pullquote>
            </section>

            {/* ── 03 Competitive landscape ── */}
            <section id="sec-3" style={sectionStyle}>
              <SectionLabel>03 · Competitive landscape</SectionLabel>
              <h2 style={h2Style}>seven tools. <em style={{ fontStyle: 'italic', fontWeight: 500 }}>all missing the same thing.</em></h2>
              <p style={pStyle}>We audited seven products with the closest overlap to what we were building — including the two closest direct competitors, Cekura and Maxim. Each solved a real problem — but every one of them stopped at the boundary where pre-production simulation should have started.</p>

              <div className="cs-comp-grid-wide" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '24px 0' }}>
                {[
                  { name: 'Cekura', focus: 'Voice & Chat Agent QA', good: 'Runs automated test calls against live voice/chat agents, simulating callers across scripted scenarios, and monitors production conversations for regressions with pass/fail scorecards.', gap: 'Built around call-center-style QA workflows rather than a composable test system. No independent, reusable agent-definition versioning or persona library — scenarios and personas stay tied to a single test setup instead of being mixed and matched across runs.' },
                  { name: 'Maxim AI', focus: 'Agent Eval, Simulation & Observability', good: 'A broad "agent quality" suite — offline evals, simulation, and observability together, with dashboards for tracking regressions across prompt and agent versions.', gap: "Simulation is one module inside a larger eval suite, so scenario authoring is evaluation-config-first rather than a dedicated builder. No equivalent to graph / dataset / script / SOP scenario types for non-technical teams to author branching conversations on their own." },
                  { name: 'Portkey', focus: 'LLM Gateway & Observability', good: 'Routes LLM calls across providers, handles caching and load balancing, logs production traffic with cost tracking.', gap: 'Infrastructure-layer tool. Tells you what happened in production — not what will happen before you ship. No simulation, no synthetic conversations, no pre-deployment testing.' },
                  { name: 'Claude Workbench', focus: 'Prompt Playground (Anthropic)', good: 'Side-by-side prompt comparison, parameter tuning, model switching. Excellent for iterating on a single prompt quickly.', gap: 'Single-turn, single-prompt focus. No way to test multi-turn agent behaviour, branching logic, or realistic customer conversations at scale.' },
                  { name: 'Braintrust', focus: 'Eval, Tracing & Logging', good: 'Strong tracing and logging for post-hoc analysis. Dataset management and eval scoring for captured production data.', gap: "Observability-first, not simulation-first. Catches failures after they've hit users — not before. No synthetic persona system, no pre-production test runs." },
                  { name: 'PromptLayer', focus: 'Prompt Versioning & Analytics', good: 'Version control for prompts, A/B testing across prompt versions, usage analytics and cost monitoring across deployments.', gap: "Prompt management, not agent testing. Tracks what changed between versions but can't simulate how an agent behaves in a real conversation once deployed." },
                  { name: 'Galileo AI', focus: 'LLM Quality & Safety Monitoring', good: 'Hallucination detection, RAG quality evaluation, output scoring across safety and quality dimensions for production traffic.', gap: 'Evaluation-first, production-focused. Monitors quality of outputs that have already been generated — no simulation layer for testing agent behaviour before deployment.' },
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
                  Every tool in this space answers the question <strong style={{ color: '#fff' }}>&quot;what happened?&quot;</strong> — after deployment, after failures, after users were affected. FutureAGI Simulation answers a different question: <strong style={{ color: '#fff' }}>&quot;what will happen?&quot;</strong> — before a single real call goes live. Synthetic customers, realistic scenarios, pre-production stress testing, and a failure → diagnosis → fix loop that non-technical users can run <strong style={{ color: '#fff' }}>without writing a line of code.</strong>
                </p>
              </div>
            </section>

            {/* ── 04 The mental model ── */}
            <section id="sec-4" style={sectionStyle}>
              <SectionLabel>04 · The mental model</SectionLabel>
              <h2 style={h2Style}>three questions, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>three building blocks.</em></h2>
              <p style={pStyle}>Before any screen design, the fundamental architecture question was: what do you actually need to specify to run a realistic simulation? The answer compressed into three distinct questions — and three independent, reusable building blocks.</p>

              <div className="cs-model-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '28px 0' }}>
                {[
                  { num: 'Block 01', title: 'Agent Definition', body: 'What AI agent is being tested? How does the platform connect to it? Voice or chat, which provider, which system prompt — and which version of all of the above.' },
                  { num: 'Block 02', title: 'Scenarios', body: 'What will the simulated customer want or do? What conversation paths, objections, edge cases, and expected outcomes should the agent be tested against?' },
                  { num: 'Block 03', title: 'Personas', body: "Who is the simulated customer? Their age, location, communication style, speech speed, emotional tone — the behavioural traits that make each test conversation feel real." },
                ].map(b => (
                  <div key={b.num} style={{ background: '#fff', padding: '26px 24px' }}>
                    <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, marginBottom: 10 }}>{b.num}</div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: C.ink, letterSpacing: '-0.02em', marginBottom: 8 }}>{b.title}</div>
                    <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, margin: 0 }}>{b.body}</p>
                  </div>
                ))}
              </div>

              <p style={pStyle}>The key architectural decision was to keep these three blocks <strong style={{ color: C.ink, fontWeight: 700 }}>independent and reusable</strong>. A team could create one agent definition, five scenarios, and eight personas — then compose them freely across any number of test runs. Nothing was locked to a single run.</p>

              <DecisionLabel>The big call</DecisionLabel>
              <h3 style={h3Style}>scenarios as a graph, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>not a flat list</em></h3>
              <p style={pStyle}>The most contested decision inside &quot;Scenarios&quot; was structural: a flat list of test cases is simple, familiar, and easy to build — but it assumes every test starts from the same place. Real conversations branch. An ambiguous user input in step 2 changes everything that happens in steps 3 through 7.</p>
              <Pullquote>A flat list of scenarios treats an agent like a function. A scenario graph treats it like what it actually is — a decision tree with branching paths and compounding failures.</Pullquote>
              <p style={{ ...pStyle, marginBottom: 0 }}>We chose the scenario graph as the core object. Each node is a conversation state; edges represent branches. <strong style={{ color: C.ink, fontWeight: 700 }}>Global nodes</strong> — reachable from anywhere in a conversation, for error handling or emergency exits — could be defined once and referenced everywhere, instead of duplicated in every branch.</p>
            </section>

            {/* ── 05 Iterations ── */}
            <section id="sec-5" style={sectionStyle}>
              <SectionLabel>05 · Iterations</SectionLabel>
              <h2 style={h2Style}>three rounds <em style={{ fontStyle: 'italic', fontWeight: 500 }}>before the beta build.</em></h2>
              <p style={pStyle}>The design went through three distinct rounds before shipping. Each surfaced something the previous one couldn&apos;t — from structure, to legibility, to the failure-to-fix handoff.</p>

              <IterBlock
                label="Round 01 — Structural exploration"
                tried="A flat list of test cases as the primary scenario structure — one input, one expected output per row. Familiar format borrowed from unit testing."
                changed="Teams couldn't model branching conversations. A single ambiguous input in step 2 changed everything after — the list couldn't capture that. Moved to a scenario graph with global nodes."
              />
              <IterBlock
                label="Round 02 — Graph + persona pairing"
                tried="Scenario graph as a standalone visualisation, with personas selected separately before running. Two-step flow: build the graph, then pick who runs it."
                changed="Users lost the connection between who the persona was and how the graph read. Merged persona context into the run configuration so the agent's audience was always visible alongside the scenarios."
              />
              <IterBlock
                label="Round 03 — Failure to fix handoff"
                tried="Eval results page showed pass/fail scores with trace logs accessible via a side panel. Users could read what failed, then manually navigate back to agent config to fix it."
                changed={'The gap between diagnosis and action was too wide. Added the "Fix my agent" CTA — one click from a failed run to the exact config field that caused the failure. Became the most-loved feature in beta.'}
                last
              />
            </section>

            {/* ── 06 Agent Definition ── */}
            <section id="sec-6" style={sectionStyle}>
              <SectionLabel>06 · Agent definition</SectionLabel>
              <h2 style={h2Style}>connecting the platform <em style={{ fontStyle: 'italic', fontWeight: 500 }}>to any agent.</em></h2>
              <p style={pStyle}>The Agent Definition is the configuration record for a single AI agent in Simulate. It answers: which agent are we testing, and how do we reach it? The design had to accommodate voice agents (phone-based, with provider integrations like Vapi and Retell) and chat agents (text-based) — with meaningfully different configuration for each.</p>

              <DecisionLabel>Core configuration fields</DecisionLabel>
              <FList items={[
                { strong: 'Agent type — Voice or Chat.', text: 'This choice gates which downstream fields appear. Voice surfaces phone number, connection direction, and language. Chat surfaces text-based connection details.' },
                { strong: 'Provider + Assistant ID + API key.', text: 'How the platform reaches the agent. For outbound voice agents, these are required; the platform calls the agent on behalf of the simulated customer. Custom or WebSocket agents connect via URL and headers instead.' },
                { strong: 'System prompt and model.', text: "The agent's behaviour definition, snapshotted into each version. Teams using Vapi or Retell can sync this directly from their provider dashboard — the platform fetches the existing prompt and fills the field automatically." },
                { strong: 'Knowledge base (optional).', text: "Attaching a KB lets evaluations check whether the agent's responses match the organisation's actual content — catching wrong answers and off-policy responses a generic quality check would miss." },
                { strong: 'Observability provider (optional).', text: "Enable to auto-create a project in Observe under the agent's name. All simulation traces flow there for replay and debugging." },
              ]} />

              <ImgPlaceholder label="Agent Definition — voice/chat config screen with provider-specific fields" note="Screenshot: full config panel showing the agent-type toggle and gated fields" />

              <DecisionLabel>Versioning — why it matters</DecisionLabel>
              <p style={pStyle}>Agent definitions support full versioning. Every save creates a snapshot of the configuration — a deliberate decision, since teams needed to run simulations against <em>a specific version</em>, compare performance across versions, and roll back if a prompt change made things worse.</p>

              <div style={{ display: 'flex', gap: 10, margin: '20px 0', flexWrap: 'wrap' }}>
                <VersionPill label="Active" bg="#dcfce7" fg="#15803d" border="#bbf7d0" />
                <VersionPill label="Draft" bg={C.surface} fg={C.muted} border={C.border} />
                <VersionPill label="Archived" bg={C.surface} fg={C.dim} border={C.border} />
                <VersionPill label="Deprecated" bg="#fef2f2" fg="#b91c1c" border="#fecaca" />
              </div>

              <p style={pStyle}>Only one version is Active at a time — the default for new run tests. All other versions remain in the list, viewable and restorable. Commit messages (e.g. &quot;Updated system prompt for support flow&quot;) keep the history readable as the agent evolves.</p>

              <ImgPlaceholder label="Version history list — status pills, commit messages, restore action" note="Screenshot: version log for a single agent definition" />
            </section>

            {/* ── 07 Scenarios ── */}
            <section id="sec-7" style={sectionStyle}>
              <SectionLabel>07 · Scenarios</SectionLabel>
              <h2 style={h2Style}>four ways to define <em style={{ fontStyle: 'italic', fontWeight: 500 }}>what the agent faces.</em></h2>
              <p style={pStyle}>A scenario is a structured test case that simulates the real-world interactions an agent will face: what the customer wants, what circumstances they&apos;re in, what a successful outcome looks like. Different teams had different starting points — some had existing scripts, some had data, some had SOPs, some had nothing. Four scenario types were designed to meet them where they were.</p>

              <div className="cs-scenario-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '28px 0' }}>
                {[
                  { badge: 'Type 01', name: 'Graph', body: 'A visual conversation flow built with branching nodes: Conversation (purple), End call (red), Transfer call (orange). Can be auto-generated from a description or built manually.', when: 'you want full control over branching and edge cases, or want to auto-generate a suite and refine it.' },
                  { badge: 'Type 02', name: 'Dataset', body: 'Upload a CSV or Excel file, use a sample dataset, or generate synthetic data (demographics, objection patterns, insurance types, etc.). Each row becomes one test case.', when: 'you already have structured customer data, or want many varied test cases with controlled attributes.' },
                  { badge: 'Type 03', name: 'Script', body: 'Paste or upload a call script with Customer: and Agent: lines. The platform parses it into a graph and generates personas, situations, and outcomes automatically.', when: 'you have an existing script — compliance scripts, QA playbooks, training materials — and want to turn it directly into a test.' },
                  { badge: 'Type 04', name: 'SOP', body: 'Enter a Standard Operating Procedure as numbered steps (Greeting → Verification → Incident details → Resolution). The platform converts it into a graph and scenario rows.', when: 'you have documented procedures and want to verify the agent follows them correctly across varied inputs.' },
                ].map(s => (
                  <div key={s.name} style={{ border: `1px solid ${C.border}`, borderRadius: 0, padding: 22 }}>
                    <span style={{ display: 'inline-block', fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, border: `1px solid ${C.border}`, padding: '3px 10px', borderRadius: 0, marginBottom: 12, background: C.surface }}>{s.badge}</span>
                    <div style={{ fontSize: 16, fontWeight: 800, color: C.ink, marginBottom: 8 }}>{s.name}</div>
                    <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, marginBottom: 10 }}>{s.body}</p>
                    <div style={{ fontSize: 12, color: C.dim }}><strong style={{ color: C.muted, fontWeight: 700 }}>Best when:</strong> {s.when}</div>
                    <ImgPlaceholder label={`${s.name} scenario — builder screen`} compact />
                  </div>
                ))}
              </div>

              <DecisionLabel>The simulator prompt</DecisionLabel>
              <p style={pStyle}>Every scenario has a simulator prompt — the instruction that tells the simulated customer how to behave during the test. Variables from the scenario table are injected using <code>{'{{column_name}}'}</code> syntax, so each row gets a personalised interaction. A colour system in the editor (green = column exists, red = column missing) makes mismatches immediately visible before a test runs.</p>

              <ImgPlaceholder label="Scenario editor — simulator prompt with green/red variable highlighting" note="Screenshot: prompt textarea showing a resolved (green) and missing (red) variable" />

              <DecisionLabel>Adding rows three ways</DecisionLabel>
              <FList items={[
                { strong: 'From existing dataset or experiment:', text: 'import rows from any dataset in the platform, with column mapping to align field names.' },
                { strong: 'Generate using AI:', text: 'describe what kinds of test cases you want; the platform generates rows automatically.' },
                { strong: 'Add empty rows manually:', text: 'fill in each row by hand for precision control over specific test cases.' },
              ]} />
            </section>

            {/* ── 08 Personas ── */}
            <section id="sec-8" style={sectionStyle}>
              <SectionLabel>08 · Personas</SectionLabel>
              <h2 style={h2Style}>who the simulated customer <em style={{ fontStyle: 'italic', fontWeight: 500 }}>actually is.</em></h2>
              <p style={pStyle}>A persona defines the &quot;customer&quot; side of every simulated conversation — not just what they want (that&apos;s the scenario) but <em>who they are</em>: how they speak, how fast, how emotionally, how formally. Without personas, every simulation conversation feels identical. With them, the agent gets tested against the full range of users it will actually encounter.</p>
              <p style={pStyle}>Teams start with <strong style={{ color: C.ink, fontWeight: 700 }}>18 pre-built personas</strong> — covering a range of demographics, communication styles, and emotional states — or create custom ones. Voice and chat personas are configured separately, since the behavioural attributes that matter differ meaningfully between the two channels. Early concepts kept the scenario graph and persona picker as two separate steps; user sessions showed people lost the connection between who the persona was and how the graph read, so persona context was merged directly into the run configuration instead.</p>

              <div className="cs-persona-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, margin: '28px 0' }}>
                <PersonaColumn
                  channel="Voice persona"
                  rows={[
                    ['Accent', 'American, Australian, Indian, Neutral'],
                    ['Speech speed', 'Very slow → Very fast'],
                    ['Background noise', 'On / off — adds realism to call testing'],
                    ['Interrupt sensitivity', 'How easily the persona interrupts or can be interrupted'],
                    ['Personality traits', 'Configurable; drives emotional tone in conversation'],
                  ]}
                />
                <PersonaColumn
                  channel="Chat persona"
                  rows={[
                    ['Tone', 'Formal, Casual, Neutral'],
                    ['Verbosity', 'Brief, Balanced, Detailed'],
                    ['Punctuation style', 'Clean, Minimal, Expressive, Erratic'],
                    ['Emoji usage', 'Never, Light, Regular, Heavy'],
                    ['Slang + typos', 'Frequency controls; makes chat feel human'],
                  ]}
                />
              </div>

              <div className="cs-persona-img-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, margin: '0 0 28px' }}>
                <ImgPlaceholder label="Voice persona builder — accent, speed, noise, interrupt sliders" />
                <ImgPlaceholder label="Chat persona builder — tone, verbosity, punctuation, emoji controls" />
              </div>

              <p style={{ ...pStyle, marginBottom: 0 }}>Both persona types share the same basic profile fields — name, description, gender, age range, location — plus a <strong style={{ color: C.ink, fontWeight: 700 }}>custom properties</strong> section for attributes not covered by predefined fields (e.g. <code>insurance_type</code>, <code>objection_pattern</code>). Custom properties can be referenced directly in scenario simulator prompts, binding the persona&apos;s traits to the conversation flow.</p>
            </section>

            {/* ── 09 Running a test ── */}
            <section id="sec-9" style={sectionStyle}>
              <SectionLabel>09 · Running a test</SectionLabel>
              <h2 style={h2Style}>three blocks, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>one run.</em></h2>
              <p style={pStyle}>Once an Agent Definition, Scenarios, and Personas exist, running a simulation is the composition step — selecting which of each to combine, attaching evaluations to score every conversation, and launching. The run flow was designed to be brief: the setup work happens in the three building blocks, not here.</p>

              <div className="cs-steps" style={{ border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '28px 0' }}>
                {[
                  { num: '01', title: 'Navigate to Simulate → Tests → Create Test', desc: 'The starting point for every run. All prior setup (agent, scenarios, personas) was done independently and is selected here.' },
                  { num: '02', title: 'Add simulation details and select agent version', desc: 'Name the test run. Select the agent definition and which version to test — each run is tied to a specific version snapshot, so comparing runs across prompt iterations stays clean.' },
                  { num: '03', title: 'Choose scenarios', desc: 'Search and select one or more scenarios. Each scenario row generates one simulated conversation; selecting multiple gives the agent broader coverage in a single run.' },
                  { num: '04', title: 'Select evaluations', desc: 'Add evaluation configs that score every conversation automatically: CSAT, task completion, hallucination detection, tool call accuracy.' },
                  { num: '05', title: 'Review and create', desc: 'A summary shows the full test configuration before launch: agent version, scenario count, evaluation metrics. Create runs every conversation, records transcripts, scores results, and surfaces analytics.' },
                  { num: '06', title: 'Monitor and iterate', desc: 'Progress is visible in real time from the test detail page. On completion, results flow into View Results and Fix My Agent.' },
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

              <ImgPlaceholder label="Choose scenarios — searchable multi-select with coverage preview" note="Screenshot: step 3 of the run flow" />
              <ImgPlaceholder label="Test detail page — live progress, then results and Fix My Agent entry points" note="Screenshot: run monitoring + completed-state results summary" />
            </section>

            {/* ── 10 Platform connections ── */}
            <section id="sec-10" style={sectionStyle}>
              <SectionLabel>10 · Platform connections</SectionLabel>
              <h2 style={h2Style}>simulation as the <em style={{ fontStyle: 'italic', fontWeight: 500 }}>center of the loop.</em></h2>
              <p style={pStyle}>Simulation wasn&apos;t designed as a standalone feature — it was designed as the engine that makes every other FutureAGI platform surface more valuable. Each completed run feeds four downstream systems.</p>

              <div className="cs-platform-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, margin: '24px 0' }}>
                {[
                  { Icon: IconCircleCheck, name: 'Evaluation', desc: 'Every conversation is scored automatically against attached evals — CSAT, hallucination rate, task completion, tool call accuracy.' },
                  { Icon: IconDeviceDesktop, name: 'Observability', desc: 'Traces flow into Observe so teams can replay any conversation and debug turn-by-turn without reconstructing the call from logs.' },
                  { Icon: IconWrench, name: 'Fix My Agent', desc: "One click from a failed run surfaces the exact conversation state that caused it and jumps to the relevant config field — the most-loved feature in beta." },
                  { Icon: IconTable, name: 'Datasets', desc: 'Scenario rows can be generated from datasets, and results exported back for further analysis — closing the loop within the platform.' },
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
              <h2 style={h2Style}>shipped to beta. <em style={{ fontStyle: 'italic', fontWeight: 500 }}>working as intended.</em></h2>
              <p style={pStyle}>The simulation product launched to three internal teams in beta. Edge-case failures stopped leaking to production, and PMs and QA — not just ML engineers — could run simulations independently, without writing code.</p>

              <div className="cs-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '24px 0' }}>
                {[
                  { num: '3', label: 'teams running simulations in beta without engineering support', tag: 'Adoption' },
                  { num: '60–70%', label: 'reduction in testing effort through automated scenario generation', tag: 'Efficiency' },
                  { num: '50%', label: 'cut in pre-production validation time', tag: 'Speed' },
                  { num: '2×', label: 'faster issue detection before launch', tag: 'Quality' },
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
              <h2 style={h2Style}>what designing a test environment <em style={{ fontStyle: 'italic', fontWeight: 500 }}>for AI taught me.</em></h2>
              <ul style={{ listStyle: 'none', marginTop: 8 }}>
                {[
                  "The three-block separation was the most important design decision. Early concepts combined agent, scenario, and persona into a single long form — confusing, slow, unreusable. Splitting them into independent, reusable concepts made the system feel smaller and faster.",
                  "Four scenario types sounds like too many. It isn't. Teams came to simulation with radically different starting points — a script, a spreadsheet, an SOP, or a blank canvas. Meeting each team where they were removed a setup barrier that would have killed adoption for three out of four user types.",
                  "Voice and chat personas needed to be genuinely different, not the same form with different labels. Accent and interrupt sensitivity mean nothing in chat; punctuation style and emoji usage mean nothing on a phone call. Designing them as separate entities produced richer, more useful configurations.",
                  "\"Fix my agent\" wasn't in the original brief — it came from watching a PM try to action a failed result and realising there was no clear next step. Sometimes the most impactful design work is noticing what's missing from the spec.",
                  "Non-technical users were the unlock. The brief was written for ML engineers, but beta success came from PMs and QA running simulations independently, because the graph visualisation made agent behaviour understandable without reading the code.",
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
              <Link href="/landedalotofinterviews/sanjana/work/workbench" style={{ fontSize: 14, color: C.muted, textDecoration: 'none' }}>
                Next: Workbench <span style={{ color: C.ink, fontWeight: 700 }}>→</span>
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
          .cs-model-grid { grid-template-columns: 1fr !important; }
          .cs-scenario-grid { grid-template-columns: 1fr !important; }
          .cs-persona-grid { grid-template-columns: 1fr !important; }
          .cs-persona-img-grid { grid-template-columns: 1fr !important; }
          .cs-platform-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .cs-stats-grid { grid-template-columns: 1fr 1fr !important; }
          .cs-insight-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 420px) {
          .cs-stats-grid { grid-template-columns: 1fr !important; }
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
        <div style={{ backgroundImage: 'url(/images/projects/workbench-bg-iteration.png)', backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid #e8e8e8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', gap: 16, padding: '28px 20px' }}>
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

function PersonaColumn({ channel, rows }: { channel: string; rows: [string, string][] }) {
  return (
    <div style={{ border: '1px solid #e5e5e5', borderRadius: 0, overflow: 'hidden' }}>
      <div style={{ padding: '13px 20px', background: '#f8f8f8', borderBottom: '1px solid #e5e5e5' }}>
        <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', marginBottom: 2 }}>Channel</div>
        <div style={{ fontSize: 15, fontWeight: 800, color: '#111' }}>{channel}</div>
      </div>
      {rows.map(([k, v], i) => (
        <div key={k} style={{ padding: '12px 20px', borderBottom: i < rows.length - 1 ? '1px solid #e5e5e5' : 'none', fontSize: 13, display: 'flex', gap: 12 }}>
          <div style={{ color: '#bbb', minWidth: 118, flexShrink: 0, fontWeight: 600 }}>{k}</div>
          <div style={{ color: '#777' }}>{v}</div>
        </div>
      ))}
    </div>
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
