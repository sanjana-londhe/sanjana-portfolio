import type { Metadata } from 'next'
import Link from 'next/link'
import CaseRail, { type CaseRailSection } from '@/components/layout/CaseRail'

export const metadata: Metadata = {
  title: 'Agent Simulation — Sanjana Londhe',
  description: 'Designing a test harness that lets teams stress-test AI agents before production — catching failures no one knew to look for.',
}

const SECTIONS: CaseRailSection[] = [
  { id: 'overview', label: 'overview' },
  { id: 'sec-1', num: '01', label: 'the gap' },
  { id: 'sec-2', num: '02', label: 'discovery' },
  { id: 'sec-3', num: '03', label: 'competitive' },
  { id: 'sec-4', num: '04', label: 'the big call' },
  { id: 'sec-5', num: '05', label: 'the loop' },
  { id: 'sec-6', num: '06', label: 'iterations and design' },
  { id: 'sec-8', num: '07', label: 'impact' },
  { id: 'sec-9', num: '08', label: 'reflection' },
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
            <Link href="/work" style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted, textDecoration: 'none' }}>
              ← All work
            </Link>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
            {['Product Design', 'AI Platform', '0 → 1 Feature', 'FutureAGI'].map(t => (
              <span key={t} style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.muted, border: `1px solid ${C.border}`, padding: '5px 14px', borderRadius: 100 }}>{t}</span>
            ))}
          </div>

          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 700, lineHeight: 1.06, letterSpacing: '-0.03em', color: C.ink, marginBottom: 18 }}>
            a simulation loop for AI agents.
          </h1>

          <p style={{ fontSize: 18, lineHeight: 1.7, color: C.muted, maxWidth: 640, marginBottom: 32 }}>
            Designing a test harness that lets teams <strong style={{ color: C.text, fontWeight: 600 }}>stress-test AI agents before they hit production</strong> — catching the failures no one knew to look for, before real users found them.
          </p>

          <a
            href="https://www.figma.com/proto/t9nTxfQXrWF9OhKFj6hsSw/Casestudy?node-id=323-4236&p=f&t=q28oNCePdbHQNOPA-1&scaling=scale-down&content-scaling=fixed&page-id=323%3A4131&starting-point-node-id=323%3A4236"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-block', fontSize: 13, fontWeight: 500, color: C.ink, border: `1px solid ${C.border}`, padding: '10px 20px', borderRadius: 6, textDecoration: 'none' }}
          >
            View presentation ↗
          </a>
        </div>

        <div className="cs-hero-cover">
          <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden', borderRadius: 12, border: `1px solid ${C.border}` }}>
            <img
              src="/images/agent-simulation-bg.jpg"
              alt=""
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <video
              src="/videos/agent-simulation-hero.mp4"
              poster="/images/agent-simulation-bg.jpg"
              autoPlay muted loop playsInline
              style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', height: '90%', width: 'auto', objectFit: 'contain', borderRadius: 8, boxShadow: '0 24px 48px -16px rgba(0,0,0,.45)' }}
            />
          </div>
        </div>
      </header>

        <article>
          <div className="cs-body">

            {/* ── Overview ── */}
            <section id="overview" style={{ paddingTop: 48, paddingBottom: 64 }}>
              <div className="cs-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', border: `1px solid ${C.border}`, borderRadius: 12, overflow: 'hidden', margin: '0 0 40px' }}>
                {[
                  { num: '3', desc: 'teams running simulations in beta', tag: 'Coverage' },
                  { num: '0', desc: 'edge-case failures leaked to production', tag: 'Impact' },
                  { num: '5', desc: 'stage simulation loop designed', tag: 'The loop' },
                  { num: '2mo', desc: 'concept to beta rollout', tag: 'Timeline' },
                ].map((s, i) => (
                  <div key={i} style={{ padding: '24px 20px', borderRight: i < 3 ? `1px solid ${C.border}` : 'none' }}>
                    <div style={{ fontSize: 28, fontWeight: 700, color: C.ink, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 8 }}>{s.num}</div>
                    <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginBottom: 8 }}>{s.desc}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, fontWeight: 600 }}>{s.tag}</div>
                  </div>
                ))}
              </div>

              <Snapshot rows={[
                ['Role', 'Sole product designer'],
                ['Team', '1 designer (me) + 2 ML engineers + 1 PM'],
                ['Timeline', 'Dec 2025 – Jan 2026'],
                ['Platform', 'FutureAGI (web app)'],
                ['What I did', 'End-to-end design for the full simulation product: agent definition, scenario creation, persona library, run flow, and evaluation results'],
                ['Impact', '3 teams testing in beta; edge-case failures caught pre-production; PMs and QA can now simulate without writing code'],
              ]} />
            </section>

            {/* ── 01 The gap ── */}
            <section id="sec-1" style={sectionStyle}>
              <SectionLabel>01 · The gap</SectionLabel>
              <h2 style={h2Style}>AI agents were shipping <em style={{ fontStyle: 'italic', fontWeight: 400 }}>untested.</em></h2>
              <p style={pStyle}>Teams building AI agents on FutureAGI had no systematic way to test them before going live. They ran a few manual chats, declared the agent "tested," and shipped — hoping production traffic wouldn't surface something they'd missed.</p>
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
              <h2 style={h2Style}>four things we learned <em style={{ fontStyle: 'italic', fontWeight: 400 }}>from the research.</em></h2>
              <p style={pStyle}>Sessions with ML engineers, PMs, and QA teams who built and maintained agents revealed four patterns that shaped every design decision that followed.</p>

              <div className="cs-insight-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '24px 0' }}>
                {[
                  { icon: '🤖', title: "Agents aren't chatbots", body: "An agent makes tool calls, branches on intermediate outputs, and handles multi-turn logic. Testing it like a chatbot — one input, one output — misses 90% of what can go wrong." },
                  { icon: '💀', title: 'Failure lives in the messy middle', body: 'The final answer could be correct even when the reasoning path was broken. Grading only the output let entire categories of failure go undetected.' },
                  { icon: '🔁', title: "Can't reproduce bad calls", body: "When something went wrong in production, teams had no way to replay the exact conversation state that caused it — every debug attempt was starting from scratch." },
                  { icon: '🧪', title: '"Tested" meant a few manual chats', body: 'The bar for "done testing" was three or four conversations where the agent happened to work. Nobody called this inadequate — it was just how it was done.' },
                ].map(c => (
                  <div key={c.title} style={{ border: `1px solid ${C.border}`, borderRadius: 10, padding: 22, background: C.surface }}>
                    <div style={{ fontSize: 20, marginBottom: 10 }}>{c.icon}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, marginBottom: 6 }}>{c.title}</div>
                    <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, margin: 0 }}>{c.body}</p>
                  </div>
                ))}
              </div>

              <Pullquote>The insight that unlocked the design: testing an agent isn't testing a response — it's testing a decision tree. The tool had to reflect that.</Pullquote>
            </section>

            {/* ── 03 Competitive landscape ── */}
            <section id="sec-3" style={sectionStyle}>
              <SectionLabel>03 · Competitive landscape</SectionLabel>
              <h2 style={h2Style}>five tools. <em style={{ fontStyle: 'italic', fontWeight: 400 }}>all missing the same thing.</em></h2>
              <p style={pStyle}>We audited five products with the closest overlap to what we were building. Each solved a real problem — but every one of them stopped at the boundary where pre-production simulation should have started.</p>

              <div className="cs-comp-grid-wide" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '24px 0' }}>
                {[
                  { name: 'Portkey', focus: 'LLM Gateway & Observability', good: 'Routes LLM calls across providers, handles caching and load balancing, logs production traffic with cost tracking.', gap: 'Infrastructure-layer tool. Tells you what happened in production — not what will happen before you ship. No simulation, no synthetic conversations, no pre-deployment testing.' },
                  { name: 'Claude Workbench', focus: 'Prompt Playground (Anthropic)', good: 'Side-by-side prompt comparison, parameter tuning, model switching. Excellent for iterating on a single prompt quickly.', gap: 'Single-turn, single-prompt focus. No way to test multi-turn agent behaviour, branching logic, or realistic customer conversations at scale.' },
                  { name: 'Braintrust', focus: 'Eval, Tracing & Logging', good: 'Strong tracing and logging for post-hoc analysis. Dataset management and eval scoring for captured production data.', gap: "Observability-first, not simulation-first. Catches failures after they've hit users — not before. No synthetic persona system, no pre-production test runs." },
                  { name: 'PromptLayer', focus: 'Prompt Versioning & Analytics', good: 'Version control for prompts, A/B testing across prompt versions, usage analytics and cost monitoring across deployments.', gap: "Prompt management, not agent testing. Tracks what changed between versions but can't simulate how an agent behaves in a real conversation once deployed." },
                  { name: 'Galileo AI', focus: 'LLM Quality & Safety Monitoring', good: 'Hallucination detection, RAG quality evaluation, output scoring across safety and quality dimensions for production traffic.', gap: 'Evaluation-first, production-focused. Monitors quality of outputs that have already been generated — no simulation layer for testing agent behaviour before deployment.' },
                ].map(c => (
                  <div key={c.name} style={{ border: `1px solid ${C.border}`, borderRadius: 10, padding: 22 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.ink, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: C.dim, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>{c.focus}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, fontWeight: 600, marginBottom: 4 }}>What it does well</div>
                    <p style={{ fontSize: 13, color: C.muted, margin: 0, marginBottom: 14, lineHeight: 1.6 }}>{c.good}</p>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.dim, fontWeight: 600, marginBottom: 4 }}>The gap</div>
                    <p style={{ fontSize: 13, color: C.muted, margin: 0, lineHeight: 1.6 }}>{c.gap}</p>
                  </div>
                ))}
              </div>

              <div style={{ background: C.ink, borderRadius: 12, padding: 32, margin: '28px 0 0' }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', marginBottom: 12 }}>What we do differently</div>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, lineHeight: 1.65, margin: 0 }}>
                  Every tool in this space answers the question <strong style={{ color: '#fff' }}>"what happened?"</strong> — after deployment, after failures, after users were affected. FutureAGI Simulation answers a different question: <strong style={{ color: '#fff' }}>"what will happen?"</strong> — before a single real call goes live. Synthetic customers, realistic scenarios, pre-production stress testing, and a failure → diagnosis → fix loop that non-technical users can run <strong style={{ color: '#fff' }}>without writing a line of code.</strong>
                </p>
              </div>
            </section>

            {/* ── 04 The big call ── */}
            <section id="sec-4" style={sectionStyle}>
              <SectionLabel>04 · The big call</SectionLabel>
              <h2 style={h2Style}>scenarios as a graph, <em style={{ fontStyle: 'italic', fontWeight: 400 }}>not a flat list.</em></h2>
              <p style={pStyle}>The most important design decision came early: how should a scenario be structured?</p>
              <p style={pStyle}>The obvious answer was a flat list of test cases. Simple, familiar, easy to build. But a flat list assumes every test starts from the same place — and agent behaviour doesn't work that way. Real conversations branch. An ambiguous user input in step 2 changes everything that happens in steps 3 through 7.</p>
              <Pullquote>A flat list of scenarios treats an agent like a function. A scenario graph treats it like what it actually is — a decision tree with branching paths and compounding failures.</Pullquote>
              <p style={pStyle}>We chose the scenario graph as the core object. Each node is a conversation state. Edges represent branches — what the agent does next, depending on what happened before. This let teams model the full shape of an agent's behaviour, not just a checklist of expected inputs and outputs.</p>
              <p style={{ ...pStyle, marginBottom: 0 }}>The second big call: global nodes. Some scenarios need to be reachable from anywhere in a conversation — error handling, unexpected input, emergency exits. Rather than duplicating them in every branch, global nodes could be defined once and referenced everywhere.</p>
            </section>

            {/* ── 05 The loop ── */}
            <section id="sec-5" style={sectionStyle}>
              <SectionLabel>05 · The loop</SectionLabel>
              <h2 style={h2Style}>five stages. <em style={{ fontStyle: 'italic', fontWeight: 400 }}>one continuous cycle.</em></h2>
              <p style={pStyle}>The simulation product wasn't a single screen or tool — it was a full workflow. Every stage fed the next, and the whole loop was designed to be repeatable without engineering involvement.</p>

              <div className="cs-loop-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 12, overflow: 'hidden', margin: '24px 0' }}>
                {[
                  { num: '01', name: 'Define', desc: 'Set up the agent, its configuration, and the scenarios to test' },
                  { num: '02', name: 'Simulate', desc: 'Run scenarios against personas — real synthetic conversations' },
                  { num: '03', name: 'Evaluate', desc: 'Score outcomes against defined metrics — not just the final answer' },
                  { num: '04', name: 'Diagnose', desc: 'Trace exactly where and why the agent failed' },
                  { num: '05', name: 'Iterate', desc: 'Fix the agent, re-run the same scenario, confirm the patch held' },
                ].map(step => (
                  <div key={step.num} style={{ background: '#fff', padding: '20px 14px', textAlign: 'center' }}>
                    <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, marginBottom: 8 }}>{step.num}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 6 }}>{step.name}</div>
                    <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.5 }}>{step.desc}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── 06 Iterations and Design ── */}
            <section id="sec-6" style={sectionStyle}>
              <SectionLabel>06 · Iterations and Design</SectionLabel>
              <h2 style={h2Style}>three rounds, <em style={{ fontStyle: 'italic', fontWeight: 400 }}>five screens.</em></h2>
              <p style={pStyle}>The design went through three distinct rounds before the beta build. Each round surfaced something the previous one couldn't — from structure to legibility to the failure-to-fix handoff. What follows is where those rounds landed: the five screens that made up the full simulation experience.</p>

              <IterBlock
                label="Round 01 — Structural exploration"
                tried="Flat list of test cases as the primary scenario structure — one input, one expected output per row. Familiar format borrowed from unit testing."
                changed="Teams couldn't model branching conversations. A single ambiguous input in step 2 changed everything after — the list couldn't capture that. Moved to a scenario graph."
              />
              <IterBlock
                label="Round 02 — Graph + persona pairing"
                tried="Scenario graph as a standalone visualisation, with personas selected separately before running. Two-step flow: build graph, then pick who runs it."
                changed={"Users lost the connection between who the persona was and how the graph read. Merged persona context into the run configuration so the agent's \"audience\" was always visible alongside the scenarios."}
              />
              <IterBlock
                label="Round 03 — Failure to fix handoff"
                tried="Eval results page showed pass/fail scores with trace logs accessible via a side panel. Users could read what failed, then manually navigate back to agent config to fix it."
                changed={'The gap between diagnosis and action was too wide. Added the "Fix my agent" CTA — one click from a failed run to the exact config field that caused the failure. Became the most-loved feature in beta.'}
                last
              />

              <DecisionLabel>Screen · 01</DecisionLabel>
              <h3 style={h3Style}>agent definition — two-step modal, one clear mental model</h3>
              <p style={pStyle}>Setting up an agent for simulation required two distinct types of information: what the agent is (basic info) and how it runs (configuration). These were split into a two-step modal to reduce cognitive overload on a first-time setup.</p>
              <FList items={[
                { strong: 'Step 1 · Basic Info:', text: 'agent name, description, and the system prompt that defines its behaviour.' },
                { strong: 'Step 2 · Configuration:', text: 'voice provider selection — ElevenLabs, Retell AI, Vapi, or Custom — with provider-specific fields revealed dynamically.' },
              ]} />
              <Img label="Agent definition — basic info + configuration modal" emoji="🧱" full />

              <DecisionLabel>Screen · 02</DecisionLabel>
              <h3 style={h3Style}>scenario creation — upload or build, persona library always on hand</h3>
              <p style={pStyle}>Teams could either upload existing scenario files or build from scratch. The persona library — with controls for gender, age, accent, and personality type — was accessible at every point in scenario creation so teams could assign the right synthetic user to each branch.</p>
              <Img label="Scenario builder + persona library" emoji="🗺️" full />

              <DecisionLabel>Screen · 03</DecisionLabel>
              <h3 style={h3Style}>review flow — the graph before you run it</h3>
              <p style={pStyle}>Before launching a simulation, teams saw a full-page review: the scenario graph visualised as a flow, and a table mapping each persona to the situation it would encounter. This screen served a critical function — it made implicit assumptions explicit before they ran 200 synthetic conversations on a broken setup.</p>
              <Img label="Review screen — scenario graph + persona-situation table" emoji="🔍" full />

              <DecisionLabel>Screen · 04</DecisionLabel>
              <h3 style={h3Style}>run simulation — named, tracked, repeatable</h3>
              <p style={pStyle}>Every simulation run was given a name and linked to a saved evaluation set. That made runs referenceable — not just "the run we did on Tuesday" but a named, versioned artifact you could return to, compare against, and discuss with the team.</p>
              <Img label="Run simulation — name input + evaluation picker" emoji="▶️" full />

              <DecisionLabel>Screen · 05</DecisionLabel>
              <h3 style={h3Style}>results & eval library — from score to fix in one view</h3>
              <p style={pStyle}>Results surfaced a distribution bar showing how runs performed across the full score range — not just an average that hid the outliers. The eval library organised metrics into Chat, Audio, and Quality categories so teams only saw what was relevant to their agent type.</p>
              <FList items={[
                { strong: 'Distribution bar:', text: 'shows the shape of results across all runs, making outliers visible without burying them in a mean.' },
                { strong: 'Fix my agent CTA:', text: 'from any failed run, one click surfaces the exact conversation state that caused the failure and jumps directly to the relevant agent config.' },
              ]} />
              <Img label="Eval results — run distribution + Fix my agent" emoji="📊" full />
            </section>

            {/* ── 07 Impact ── */}
            <section id="sec-8" style={sectionStyle}>
              <SectionLabel>07 · Impact</SectionLabel>
              <h2 style={h2Style}>shipped to beta. <em style={{ fontStyle: 'italic', fontWeight: 400 }}>working as intended.</em></h2>
              <p style={pStyle}>The simulation product launched to three internal teams in beta. The early signals confirmed the core design decisions held up under real use.</p>

              <div className="cs-stats-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 12, overflow: 'hidden', margin: '24px 0' }}>
                {[
                  { num: '3', label: 'teams running simulations in beta without engineering support', tag: 'Adoption' },
                  { num: '0', label: 'edge-case failures leaked to production after simulation was introduced', tag: 'Reliability' },
                  { num: '100%', label: 'of beta testers — PMs and QA — could run simulations without code', tag: 'Accessibility' },
                ].map(m => (
                  <div key={m.tag} style={{ background: '#fff', padding: '24px 20px' }}>
                    <div style={{ fontSize: 34, fontWeight: 700, color: C.ink, letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 8 }}>{m.num}</div>
                    <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginBottom: 8 }}>{m.label}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, fontWeight: 600 }}>{m.tag}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── 08 Reflection ── */}
            <section id="sec-9" style={sectionStyle}>
              <SectionLabel>08 · Reflection</SectionLabel>
              <h2 style={h2Style}>what designing for AI taught me <em style={{ fontStyle: 'italic', fontWeight: 400 }}>about design.</em></h2>
              <ul style={{ listStyle: 'none', marginTop: 8 }}>
                {[
                  "The hardest part wasn't the UI — it was the mental model. Before a single screen could be designed, there had to be agreement on what a \"scenario\" actually was. Getting to \"a scenario is a graph, not a list\" took three rounds of working sessions with the ML team. The design only worked because the model did.",
                  "Designing for failure is different from designing for success. Most product design is about making the happy path fast and clear. Simulation design is the opposite — every surface has to make failure legible, reproducible, and actionable. That requires different instincts.",
                  "The \"Fix my agent\" CTA was the most-loved feature in beta — and it wasn't in the original brief. It came from watching a PM try to action a failed result and realising there was no clear next step. Sometimes the most impactful design work is noticing what's missing from the spec.",
                  "Non-technical users were the unlock. The brief was for ML engineers. But the beta success came from PMs and QA running simulations independently — because the graph visualisation made the agent's behaviour understandable without reading the code. Designing for the person who doesn't have the context is harder, and more valuable.",
                ].map((l, i) => (
                  <li key={i} style={{ padding: '18px 0', borderBottom: i < 3 ? `1px solid ${C.border}` : 'none', fontSize: 15, color: C.text, lineHeight: 1.75, display: 'flex', gap: 18 }}>
                    <span style={{ color: C.dim, flexShrink: 0 }}>—</span>
                    {l}
                  </li>
                ))}
              </ul>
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
          .cs-loop-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .cs-comp-grid { grid-template-columns: 1fr !important; }
          .cs-comp-grid-wide { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .cs-stats-grid { grid-template-columns: 1fr 1fr !important; }
          .cs-stats-grid-3 { grid-template-columns: 1fr !important; }
          .cs-insight-grid { grid-template-columns: 1fr !important; }
          .cs-loop-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 420px) {
          .cs-stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

const sectionStyle: React.CSSProperties = { padding: '64px 0', borderTop: '1px solid #e5e5e5' }
const h2Style: React.CSSProperties = { fontSize: 'clamp(22px, 3.5vw, 36px)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.1, color: '#111', marginBottom: 22 }
const h3Style: React.CSSProperties = { fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em', color: '#111', marginBottom: 12, marginTop: 0 }
const pStyle: React.CSSProperties = { fontSize: 15.5, color: '#444', marginBottom: 18, lineHeight: 1.75 }

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <span style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', marginBottom: 14, display: 'block' }}>{children}</span>
}

function DecisionLabel({ children }: { children: React.ReactNode }) {
  return <span style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', display: 'block', marginTop: 48, marginBottom: 10 }}>{children}</span>
}

function Pullquote({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ margin: '32px 0', padding: '24px 28px', background: '#f8f8f8', borderLeft: '3px solid #111', borderRadius: '0 10px 10px 0' }}>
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
          <span><strong style={{ color: '#555', fontWeight: 600 }}>{item.strong}</strong> {item.text}</span>
        </li>
      ))}
    </ul>
  )
}

function Img({ label, emoji, full }: { label: string; emoji: string; full?: boolean }) {
  return (
    <figure className={full ? 'cs-img-full' : undefined} style={full ? undefined : { margin: '36px 0' }}>
      <div style={{ width: '100%', aspectRatio: '16/9', background: '#f5f5f3', border: '1px solid #e8e8e8', borderLeft: full ? 'none' : undefined, borderRight: full ? 'none' : undefined, borderRadius: full ? 0 : 12, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <span style={{ fontSize: 36, opacity: 0.35 }}>{emoji}</span>
      </div>
      <figcaption style={{ fontSize: 12, color: '#aaa', marginTop: 10, lineHeight: 1.5, textAlign: 'center', fontStyle: 'italic' }}>{label}</figcaption>
    </figure>
  )
}

function IterBlock({ label, tried, changed, last }: { label: string; tried: string; changed: string; last?: boolean }) {
  return (
    <div style={{ marginBottom: last ? 0 : 48, paddingBottom: last ? 0 : 48, borderBottom: last ? 'none' : '1px solid #e5e5e5' }}>
      <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', marginBottom: 14, display: 'block' }}>{label}</span>
      <figure className="cs-img-full" style={{ margin: 0 }}>
        <div style={{ backgroundImage: 'url(/images/projects/workbench-bg-iteration.png)', backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid #e8e8e8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', gap: 16, padding: '28px 20px' }}>
          <div style={{ width: '100%', maxWidth: 560, aspectRatio: '16/9', background: '#f8f8f8', border: '2px dashed #e0e0e0', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8, color: '#bbb', fontSize: 13 }}>
            <span style={{ fontSize: 22 }}>🖼️</span>
            Add screens here
          </div>
          <div style={{ background: '#FFF4D6', borderRadius: 2, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(-1.5deg)', width: '100%', maxWidth: 560, boxSizing: 'border-box' }}>
            <p style={{ fontFamily: 'var(--font-inter), "Inter", sans-serif', fontSize: 13, lineHeight: 1.55, color: '#3a3110', fontWeight: 400, margin: 0 }}>
              <strong style={{ fontWeight: 700 }}>What we tried:</strong> {tried}
            </p>
          </div>
          <div style={{ background: '#F5DCDC', borderRadius: 2, padding: '12px 16px', boxShadow: '3px 6px 12px rgba(0,0,0,0.16)', transform: 'rotate(1.5deg)', width: '100%', maxWidth: 560, boxSizing: 'border-box' }}>
            <p style={{ fontFamily: 'var(--font-inter), "Inter", sans-serif', fontSize: 13, lineHeight: 1.55, color: '#7d1a1a', fontWeight: 400, margin: 0 }}>
              <strong style={{ fontWeight: 700 }}>Why it changed:</strong> {changed}
            </p>
          </div>
        </div>
      </figure>
    </div>
  )
}

function Snapshot({ rows }: { rows: [string, string][] }) {
  return (
    <div style={{ border: '1px solid #e5e5e5', borderRadius: 12, overflow: 'hidden', margin: '0 0 0' }}>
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
