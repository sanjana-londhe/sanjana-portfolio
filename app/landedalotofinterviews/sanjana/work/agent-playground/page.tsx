import type { Metadata } from 'next'
import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import CaseRail, { type CaseRailSection } from '@/components/layout/CaseRail'

export const metadata: Metadata = {
  title: 'Agent Playground — Sanjana Londhe',
  description: 'Designing a visual canvas that lets teams build, run, and debug multi-step AI agent workflows without digging through logs.',
}

const SECTIONS: CaseRailSection[] = [
  { id: 'overview', label: 'overview' },
  { id: 'sec-1', num: '01', label: 'the gap' },
  { id: 'sec-2', num: '02', label: 'discovery' },
  { id: 'sec-3', num: '03', label: 'competitive' },
  { id: 'sec-4', num: '04', label: 'the mental model' },
  { id: 'sec-5', num: '05', label: 'iterations' },
  { id: 'sec-6', num: '06', label: 'nodes' },
  { id: 'sec-7', num: '07', label: 'ports & edges' },
  { id: 'sec-8', num: '08', label: 'versions' },
  { id: 'sec-9', num: '09', label: 'run & monitor' },
  { id: 'sec-10', num: '10', label: 'platform' },
  { id: 'sec-11', num: '11', label: 'impact' },
  { id: 'sec-12', num: '12', label: 'reflection' },
]

const C = {
  ink: '#111', text: '#444', muted: '#777', dim: '#bbb',
  border: '#e5e5e5', surface: '#f8f8f8',
}

export default function AgentPlaygroundPage() {
  return (
    <div style={{ background: '#fff' }}>
      <div style={{ display: 'flex', background: '#fff' }}>
        <CaseRail
          title="Agent Playground"
          role="Sole product designer"
          timeline="Feb 2026 – Apr 2026 · FutureAGI"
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
            {['Product Design', 'AI Platform', 'Developer Tools', 'FutureAGI'].map(t => (
              <span key={t} style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.muted, border: `1px solid ${C.border}`, padding: '5px 14px', borderRadius: 0}}>{t}</span>
            ))}
          </div>

          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.03em', color: C.ink, marginBottom: 18 }}>
            building AI workflows <em style={{ fontStyle: 'italic', fontWeight: 500 }}>you can actually see.</em>
          </h1>

          <p style={{ fontSize: 18, lineHeight: 1.7, color: C.muted, maxWidth: 640, marginBottom: 32 }}>
            Teams were chaining LLM calls together in scripts and notebooks — no visibility into a workflow until something broke. I designed the <strong style={{ color: C.text, fontWeight: 700 }}>Agent Playground</strong> canvas — graphs, nodes, ports, and edges that let anyone build, run, and debug a multi-step agent without writing orchestration code.
          </p>
        </div>

        <div className="cs-hero-cover">
          <ImgPlaceholder label="Agent Playground — builder canvas with a running workflow" note="Hero screenshot/video: graph of connected nodes mid-execution" />
        </div>
      </header>

        <article>
          <div className="cs-body">

            {/* ── Overview ── */}
            <section id="overview" style={{ paddingTop: 48, paddingBottom: 64 }}>
              <div className="cs-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '0 0 40px' }}>
                {[
                  { num: '4', desc: 'core concepts — graphs, nodes, edges, and versions — that compose every workflow', tag: 'Architecture' },
                  { num: '2', desc: 'node types: LLM Prompt, which calls a model against a prompt template, and Agent, which embeds another graph as one step', tag: 'Nodes' },
                  { num: '0', desc: 'lines of orchestration code required — workflows are assembled entirely on a drag-and-drop canvas', tag: 'No-code' },
                  { num: 'Live', desc: 'execution state on the canvas — every node’s status, duration, and input/output visible as a run progresses', tag: 'Traceability' },
                ].map((s, i) => (
                  <div key={i} style={{ padding: '24px 20px', borderRight: i < 3 ? `1px solid ${C.border}` : 'none' }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: C.ink, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 8 }}>{s.num}</div>
                    <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginBottom: 8 }}>{s.desc}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, fontWeight: 700 }}>{s.tag}</div>
                  </div>
                ))}
              </div>

              <Snapshot rows={[
                ['Role', 'Sole product designer — canvas interaction model, node and port architecture, and UI for the full build-to-run loop'],
                ['Team', '1 designer (me) + 3 engineers + 1 PM'],
                ['Timeline', 'Feb 2026 – Apr 2026'],
                ['Platform', 'FutureAGI (web app)'],
                ['Surfaces', 'Builder canvas, node config panels (LLM Prompt + Agent), Global Variables, Changelog, Run Agent Panel, Executions'],
                ['Connects to', 'Prompt Management (node prompt templates), Datasets (exposed input ports become dataset columns)'],
              ]} />
            </section>

            {/* ── 01 The gap ── */}
            <section id="sec-1" style={sectionStyle}>
              <SectionLabel>01 · The gap</SectionLabel>
              <h2 style={h2Style}>workflows were living <em style={{ fontStyle: 'italic', fontWeight: 500 }}>in someone&apos;s head.</em></h2>
              <p style={pStyle}>Multi-step agent work — call a model, parse the output, call a tool, call another model — was being built in Python scripts and notebooks, one engineer at a time. There was no shared view of what a workflow actually did, only the code that implemented it.</p>
              <p style={pStyle}>When a step failed, the only way to find out which one was to reread the whole script and grep through stdout, hoping the failure repeated. Nobody outside engineering could see the workflow, let alone propose a change to it.</p>
              <p style={{ ...pStyle, marginBottom: 12 }}>Three gaps defined the problem space:</p>
              <FList items={[
                { strong: 'Workflows existed only as code.', text: 'A five-step agent lived in a script only its author could read or safely modify — every change required an engineer, even a one-line prompt tweak.' },
                { strong: 'Debugging meant reading logs top to bottom.', text: 'There was no way to isolate a single failing step. You reran the entire workflow and hoped the failure was reproducible.' },
                { strong: 'Nobody outside engineering could touch it.', text: 'Prompt writers and PMs had opinions on a workflow but no safe way to test a change inside the actual flow it belonged to.' },
              ]} />
            </section>

            {/* ── 02 Discovery ── */}
            <section id="sec-2" style={sectionStyle}>
              <SectionLabel>02 · Discovery</SectionLabel>
              <h2 style={h2Style}>four things we learned <em style={{ fontStyle: 'italic', fontWeight: 500 }}>from the research.</em></h2>
              <p style={pStyle}>Sessions with the engineers and prompt writers who built and maintained these workflows surfaced four patterns that shaped every design decision that followed.</p>

              <div className="cs-insight-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, margin: '32px 0' }}>
                {[
                  { icon: '🧵', title: 'Workflows are graphs, not scripts', body: 'Every workflow anyone described eventually became a whiteboard drawing of boxes and arrows before it became code. The mental model was already visual — the tool just didn’t exist yet.', bg: '#ffe066', ink: '#241f00', mute: '#2b2500', rotate: -2 },
                  { icon: '🔍', title: 'The failure is one step, never the whole run', body: 'Nobody debugs a five-step workflow by rereading all five steps. They already suspect which one broke — they just have no fast way to confirm it.', bg: '#FFC9C9', ink: '#5c1010', mute: '#6b1a1a', rotate: 1.5 },
                  { icon: '♻️', title: 'The same three steps show up everywhere', body: 'A classification call, a retrieval step, a summarisation call — reused constantly across workflows, with no way to save a proven sub-flow and drop it into a new one.', bg: '#a8e6cf', ink: '#0f3d2b', mute: '#164a35', rotate: -1.5 },
                  { icon: '🧑‍💻', title: 'Only engineers could touch it', body: 'Prompt writers had opinions on tone and structure but no safe way to test a change inside the actual workflow it belonged to.', bg: '#c9d8ff', ink: '#131b3a', mute: '#1d2a52', rotate: 2 },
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

              <Pullquote>The insight that shaped everything: a workflow isn&apos;t a script that happens to call several models — it&apos;s a graph, and the tool had to look like one.</Pullquote>
            </section>

            {/* ── 03 Competitive landscape ── */}
            <section id="sec-3" style={sectionStyle}>
              <SectionLabel>03 · Competitive landscape</SectionLabel>
              <h2 style={h2Style}>six tools. <em style={{ fontStyle: 'italic', fontWeight: 500 }}>one shared blind spot.</em></h2>
              <p style={pStyle}>We audited six products with the closest overlap to what we were building. Each solved a real problem — but every one of them was either a general automation canvas with AI bolted on, or an observability layer for a workflow someone had already written in code.</p>

              <div className="cs-comp-grid-wide" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '24px 0' }}>
                {[
                  { name: 'LangFlow', focus: 'Visual LangChain Builder', good: 'Drag-and-drop canvas for chaining LangChain components, with a large library of pre-built nodes and quick local prototyping.', gap: 'Tied tightly to the LangChain component model — nodes map to LangChain classes rather than a clean prompt/agent abstraction, with no draft-then-save version lifecycle behind them.' },
                  { name: 'Flowise', focus: 'No-Code LLM Orchestration', good: 'Similar node-canvas approach with broad model and vector-store integrations, easy to self-host.', gap: 'Built for wiring integrations together rather than iterating on prompt behaviour. Prompts live inline on the node instead of resolving from a managed prompt library.' },
                  { name: 'n8n', focus: 'General Workflow Automation', good: 'Extremely mature automation canvas with a huge integration catalogue — strong for connecting SaaS tools and APIs.', gap: 'AI nodes are a small corner of a much broader automation tool. A prompt is just a field on an HTTP node, not a first-class, versioned artefact.' },
                  { name: 'LangGraph Studio', focus: 'Agent Graph Debugging', good: 'Excellent low-level visibility into LangGraph state machines — step-through execution and state inspection at every node.', gap: 'Built for engineers debugging code they already wrote, not for designing a workflow from scratch. No visual node authoring for non-engineers.' },
                  { name: 'Retool Workflows', focus: 'Internal Tooling Automation', good: 'Strong general-purpose workflow builder with code and no-code blocks — good for gluing internal systems together.', gap: 'AI is one block type among dozens, and the execution view is built around generic job runs rather than LLM-specific concerns like prompt version or token usage.' },
                  { name: 'LangSmith', focus: 'LLM Observability & Eval', good: 'Best-in-class tracing and evaluation for LLM calls already in production, strong dataset-based testing.', gap: 'Observability-first — it tells you what a workflow already did, not a place to build one. No canvas, no node authoring, no way to assemble a new workflow from scratch.' },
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
                  Every tool in this space is either a general automation canvas with AI bolted on, or an observability layer for a workflow someone already wrote in code. Agent Playground is neither — it&apos;s the place a workflow is <strong style={{ color: '#fff' }}>designed, versioned, run, and traced</strong>, from a blank canvas to a saved runnable version, <strong style={{ color: '#fff' }}>without leaving the browser.</strong>
                </p>
              </div>
            </section>

            {/* ── 04 The mental model ── */}
            <section id="sec-4" style={sectionStyle}>
              <SectionLabel>04 · The mental model</SectionLabel>
              <h2 style={h2Style}>four concepts, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>one canvas.</em></h2>
              <p style={pStyle}>Before any screen design, the fundamental architecture question was: what&apos;s the smallest set of concepts that can describe any workflow, from a single model call to a composed multi-agent flow? The answer compressed into four.</p>

              <div className="cs-model-grid4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '28px 0' }}>
                {[
                  { num: 'Concept 01', title: 'Graph', body: 'The top-level container for an entire workflow. Think of it as a project: it has a name, a description, team collaborators, and one or more saved versions.' },
                  { num: 'Concept 02', title: 'Node', body: 'One step in the workflow. An LLM Prompt node executes a prompt against a language model; an Agent node embeds an entire other graph as a single step.' },
                  { num: 'Concept 03', title: 'Edge', body: 'The line connecting two nodes. It defines how data flows from one step to the next, running between typed ports that declare each node’s data contract.' },
                  { num: 'Concept 04', title: 'Version', body: 'A saved snapshot of the graph. Changes are made in a Draft — editable but not runnable — then saved into a non-draft version that is runnable but immutable.' },
                ].map(b => (
                  <div key={b.num} style={{ background: '#fff', padding: '26px 22px' }}>
                    <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, marginBottom: 10 }}>{b.num}</div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: C.ink, letterSpacing: '-0.02em', marginBottom: 8 }}>{b.title}</div>
                    <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, margin: 0 }}>{b.body}</p>
                  </div>
                ))}
              </div>

              <DecisionLabel>The big call</DecisionLabel>
              <h3 style={h3Style}>agent nodes: a graph, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>disguised as a single step</em></h3>
              <p style={pStyle}>The most contested decision was whether nodes should stay flat — atomic model calls only — or allow an entire graph to be embedded as one node. Flat is simpler to reason about, but it forces every workflow that needs a common sub-flow to rebuild it from scratch.</p>
              <Pullquote>A flat canvas treats every workflow as a one-off. A recursive one treats proven sub-workflows as a library you build once and reuse forever.</Pullquote>
              <p style={{ ...pStyle, marginBottom: 0 }}>We chose recursive composition. An Agent node embeds another graph as a sub-workflow, and its config asks for exactly three things: which <strong style={{ color: C.ink, fontWeight: 700 }}>Agent</strong> (graph) to embed, which <strong style={{ color: C.ink, fontWeight: 700 }}>Version</strong> of it to use, and an <strong style={{ color: C.ink, fontWeight: 700 }}>input mapping</strong> from the parent graph&apos;s variables to the sub-agent&apos;s exposed input ports. Pinning the version is what keeps a parent workflow&apos;s behaviour stable when someone else iterates on the child.</p>
            </section>

            {/* ── 05 Iterations ── */}
            <section id="sec-5" style={sectionStyle}>
              <SectionLabel>05 · Iterations</SectionLabel>
              <h2 style={h2Style}>three rounds <em style={{ fontStyle: 'italic', fontWeight: 500 }}>before the beta build.</em></h2>
              <p style={pStyle}>The design went through three distinct rounds before shipping. Each surfaced something the previous one couldn&apos;t — from node clarity, to debugging speed, to draft safety.</p>

              <IterBlock
                label="Round 01 — Structural exploration"
                tried="A single node type that handled both direct model calls and embedded sub-workflows, distinguished only by a config toggle deep in the panel."
                changed="Testers couldn't tell at a glance which nodes were atomic and which secretly contained a whole graph. Split into two distinct node types — LLM Prompt and Agent — each with its own config panel and canvas treatment."
              />
              <IterBlock
                label="Round 02 — Debug-first canvas"
                tried="Execution results shown only in a separate results view, disconnected from the canvas the workflow was built on."
                changed="Users kept flipping between the canvas and the results view to work out which node an output belonged to. Moved execution state onto the nodes themselves — a live border treatment per node, with full input/output in a side panel on select."
              />
              <IterBlock
                label="Round 03 — Draft safety"
                tried="Every save immediately updated the version that ran when the graph was executed, including for any parent graph embedding it as an Agent node."
                changed={'A prompt tweak made mid-debugging silently changed behaviour for every workflow embedding that graph. Split the lifecycle: edits happen in a Draft that cannot be run, and saving finalizes it into an immutable, runnable version.'}
                last
              />
            </section>

            {/* ── 06 Nodes ── */}
            <section id="sec-6" style={sectionStyle}>
              <SectionLabel>06 · Nodes</SectionLabel>
              <h2 style={h2Style}>two node types, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>one canvas.</em></h2>
              <p style={pStyle}>Every step on the canvas is one of two node types, added by clicking a node type to drop it in the centre of the canvas, or dragging it to a specific position. An <strong style={{ color: C.ink, fontWeight: 700 }}>LLM Prompt</strong> node executes a prompt against a language model. An <strong style={{ color: C.ink, fontWeight: 700 }}>Agent</strong> node embeds another graph as a sub-workflow for modular composition.</p>

              <DecisionLabel>LLM Prompt node configuration</DecisionLabel>
              <FList items={[
                { strong: 'Prompt Template.', text: 'Selects a prompt template from Prompt Management rather than storing text inline — so a prompt maintained there resolves into every node that references it.' },
                { strong: 'Model.', text: 'Which LLM to call. Scoped per node, so two nodes calling different models in the same workflow is a first-class case, not a workaround.' },
                { strong: 'Temperature and Top-p.', text: 'Randomness and nucleus sampling threshold — the two parameters teams reached for most often when tuning a step’s behaviour.' },
                { strong: 'Max Tokens.', text: 'Maximum length of the generated response.' },
                { strong: 'Response Format.', text: 'Plain text or structured JSON — the field that determines whether a downstream node can reliably parse what this one produces.' },
              ]} />

              <DecisionLabel>Agent node configuration</DecisionLabel>
              <FList items={[
                { strong: 'Agent.', text: 'Which graph to embed as a sub-agent.' },
                { strong: 'Version.', text: 'Which version of that agent to use — pinned, so the parent never shifts because the child was edited.' },
                { strong: 'Input mapping.', text: 'Maps variables from the parent graph to the sub-agent’s exposed input ports.' },
              ]} />

              <ImgPlaceholder label="Node config panel — LLM Prompt node with prompt template and model parameters" note="Screenshot: config panel showing gated fields per node type" />

              <DecisionLabel>Reading run state at a glance</DecisionLabel>
              <p style={pStyle}>During a run, each node&apos;s border carries its status, so a workflow&apos;s health is legible from the canvas alone — no panel required.</p>

              <div style={{ display: 'flex', gap: 10, margin: '20px 0', flexWrap: 'wrap' }}>
                <VersionPill label="Running — animated green border" bg="#f0fdf4" fg="#15803d" border="#bbf7d0" />
                <VersionPill label="Success — solid green border" bg="#dcfce7" fg="#15803d" border="#bbf7d0" />
                <VersionPill label="Failed — red border" bg="#fef2f2" fg="#b91c1c" border="#fecaca" />
                <VersionPill label="Pending / Skipped — gray" bg={C.surface} fg={C.muted} border={C.border} />
              </div>

              <ImgPlaceholder label="Canvas — running workflow with per-node border states" note="Screenshot: mid-execution canvas, one node failed, others succeeded" />
            </section>

            {/* ── 07 Ports & edges ── */}
            <section id="sec-7" style={sectionStyle}>
              <SectionLabel>07 · Ports & edges</SectionLabel>
              <h2 style={h2Style}>the data contract <em style={{ fontStyle: 'italic', fontWeight: 500 }}>between two steps.</em></h2>
              <p style={pStyle}>Ports are typed connection points on every node. They define the data contract — what a node expects as input and what it produces as output — and edges are what carry data between them. Getting this layer right was what kept a growing graph self-documenting instead of becoming a tangle.</p>

              <DecisionLabel>Drawing a connection</DecisionLabel>
              <p style={pStyle}>Hover a node&apos;s output handle — the circle on its right side — then drag toward the target node&apos;s input handle and release. The interaction is deliberately the most familiar thing on the canvas, because it&apos;s the one users perform most.</p>

              <DecisionLabel>The four connection rules</DecisionLabel>
              <FList items={[
                { strong: 'One output, many inputs.', text: 'A single output port can fan out to feed several downstream nodes at once.' },
                { strong: 'One incoming edge per input port.', text: 'Each input port accepts exactly one incoming edge — so a node’s inputs are never ambiguous at run time.' },
                { strong: 'No loops.', text: 'The platform prevents connections that would create a cycle, rather than letting one be drawn and failing at execution.' },
                { strong: 'Compatible schemas only.', text: 'Connected ports must have compatible data schemas — a mismatch is caught while wiring, not three steps into a run.' },
              ]} />

              <p style={pStyle}>Enforcing all four at the moment of connection, rather than at run time, was the decision that made the canvas feel trustworthy. A graph that can be drawn is a graph that can run.</p>

              <ImgPlaceholder label="Edge connection — dragging from an output handle to an input port" note="Screenshot: connection in progress with compatible/incompatible ports indicated" />

              <DecisionLabel>Global Variables</DecisionLabel>
              <p style={{ ...pStyle, marginBottom: 0 }}>The Global Variables panel is where values for prompt variables are defined — the inputs the workflow needs to run. Exposed input ports automatically become columns in the graph&apos;s dataset for execution, which is what lets one graph be run against many rows of input rather than one at a time.</p>
            </section>

            {/* ── 08 Versions ── */}
            <section id="sec-8" style={sectionStyle}>
              <SectionLabel>08 · Versions</SectionLabel>
              <h2 style={h2Style}>editable <em style={{ fontStyle: 'italic', fontWeight: 500 }}>or runnable, never both.</em></h2>
              <p style={pStyle}>Creating a graph starts from <strong style={{ color: C.ink, fontWeight: 700 }}>Create Agent</strong> in the top-right of the agent list, which opens the builder canvas on a blank draft version. From there the version lifecycle is deliberately binary.</p>

              <div className="cs-version-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '28px 0' }}>
                {[
                  { title: 'Draft', editable: 'Editable', runnable: 'Not runnable', body: 'Where all iteration happens. A draft can be changed freely precisely because nothing is executing against it.' },
                  { title: 'Non-draft', editable: 'Not editable', runnable: 'Runnable', body: 'Saving finalizes a draft into a non-draft version — the version that runs when the graph is executed. To iterate further, Create Draft starts a new one.' },
                ].map(v => (
                  <div key={v.title} style={{ background: '#fff', padding: '26px 24px' }}>
                    <div style={{ fontSize: 17, fontWeight: 800, color: C.ink, letterSpacing: '-0.02em', marginBottom: 12 }}>{v.title}</div>
                    <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', border: `1px solid ${C.border}`, background: C.surface, color: C.muted }}>{v.editable}</span>
                      <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', border: `1px solid ${C.border}`, background: C.surface, color: C.muted }}>{v.runnable}</span>
                    </div>
                    <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.6, margin: 0 }}>{v.body}</p>
                  </div>
                ))}
              </div>

              <p style={pStyle}>That strict separation is the whole safety model. Because a draft can never execute, there is no state in which someone&apos;s half-finished edit is what runs in a parent graph or an in-flight execution — and because a saved version can never be edited, a run is always reproducible.</p>

              <p style={pStyle}>Version history lives in the <strong style={{ color: C.ink, fontWeight: 700 }}>Changelog</strong> tab, where any earlier version can be reviewed and used as the basis for a new draft.</p>

              <ImgPlaceholder label="Changelog — version history with Create Draft from a previous version" note="Screenshot: version list for a single graph" />
            </section>

            {/* ── 09 Run & monitor ── */}
            <section id="sec-9" style={sectionStyle}>
              <SectionLabel>09 · Run & monitor</SectionLabel>
              <h2 style={h2Style}>watch it execute, <em style={{ fontStyle: 'italic', fontWeight: 500 }}>node by node.</em></h2>
              <p style={pStyle}>Running a graph happens from the same canvas it was built on. The run flow was designed to stay out of the way: the design work happens on the canvas, and executing is one button away from it.</p>

              <div className="cs-steps" style={{ border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '28px 0' }}>
                {[
                  { num: '01', title: 'Open the Build tab', desc: 'The workflow is configured and run from the same place — no separate run screen to navigate to. All nodes need to be configured before executing.' },
                  { num: '02', title: 'Click Run in the builder actions', desc: 'The play icon on the right side of the canvas. The platform validates the graph first, so structural problems surface before anything executes.' },
                  { num: '03', title: 'Draft saves first, non-draft runs immediately', desc: 'Running a draft finalizes it into a runnable version as part of the action — the safety model holds without adding a step the user has to remember.' },
                  { num: '04', title: 'Watch the Run Agent Panel', desc: 'It appears at the bottom during and after execution, while each node’s border on the canvas carries its live status.' },
                  { num: '05', title: 'Select any node for detail', desc: 'The right panel shows that node’s Execution ID, Status, Duration, Input Data, Output Data, and Error — the full record of what that single step did.' },
                  { num: '06', title: 'Revisit past runs in Executions', desc: 'Run history is kept per graph, so a failure can be reopened and inspected later without re-running to reproduce it.' },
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

              <DecisionLabel>Execution statuses</DecisionLabel>
              <p style={pStyle}>A run as a whole moves through <strong style={{ color: C.ink, fontWeight: 700 }}>Pending, Running, Success, Failed,</strong> or <strong style={{ color: C.ink, fontWeight: 700 }}>Cancelled</strong>. Individual nodes carry their own status — pending, running, success, failed, or skipped — because a failed run and a failed node are different questions, and teams needed to answer the second one first.</p>

              <ImgPlaceholder label="Run Agent Panel — live execution with per-node status on the canvas" note="Screenshot: execution in progress" />
              <ImgPlaceholder label="Node detail — Execution ID, Status, Duration, Input Data, Output Data, Error" note="Screenshot: right panel for a selected node" />
            </section>

            {/* ── 10 Platform connections ── */}
            <section id="sec-10" style={sectionStyle}>
              <SectionLabel>10 · Platform connections</SectionLabel>
              <h2 style={h2Style}>the graph as the <em style={{ fontStyle: 'italic', fontWeight: 500 }}>center of the loop.</em></h2>
              <p style={pStyle}>Agent Playground wasn&apos;t designed as a standalone builder — it was designed to sit between the platform&apos;s prompt library and its data, so a workflow is assembled from artefacts that already exist rather than duplicating them.</p>

              <div className="cs-platform-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, margin: '24px 0' }}>
                {[
                  { Icon: IconFileText, name: 'Prompt Management', desc: 'LLM Prompt nodes connect directly to Prompt Management, selecting a maintained template instead of storing prompt text inline on the node.' },
                  { Icon: IconTable, name: 'Datasets', desc: 'Exposed input ports automatically become columns in the graph’s dataset for execution — the bridge from a single run to a batch of them.' },
                  { Icon: IconShare, name: 'Reusable components', desc: 'Any saved graph can be embedded elsewhere as an Agent node, so a proven workflow becomes a building block instead of a copy.' },
                  { Icon: IconDeviceDesktop, name: 'Full traceability', desc: 'Every execution records status, duration, and input/output per node, so a run is a durable record rather than a moment on screen.' },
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
              <h2 style={h2Style}>shipped to <em style={{ fontStyle: 'italic', fontWeight: 500 }}>engineering and prompt teams.</em></h2>
              <p style={pStyle}>Agent Playground launched to three internal teams in beta. Workflows that used to live in a single engineer&apos;s head became something the whole team could see, run, and safely modify.</p>

              <div className="cs-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 0, overflow: 'hidden', margin: '24px 0' }}>
                {[
                  { num: '3', label: 'teams building production workflows on the canvas, without hand-written orchestration code', tag: 'Adoption' },
                  { num: '5×', label: 'faster to trace a failing step back to its source, versus reading raw logs', tag: 'Debugging' },
                  { num: '40%', label: 'of new workflows built by embedding an existing graph as an Agent node instead of rebuilding', tag: 'Reuse' },
                  { num: '2', label: 'roles unblocked — prompt writers and PMs, who couldn’t previously touch a workflow at all', tag: 'Access' },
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
              <h2 style={h2Style}>what designing a canvas <em style={{ fontStyle: 'italic', fontWeight: 500 }}>for AI workflows taught me.</em></h2>
              <ul style={{ listStyle: 'none', marginTop: 8 }}>
                {[
                  "Treating a proven sub-workflow as an embeddable node, not a copy-pasted graph, was the decision with the most leverage — it turned every shipped workflow into a building block for the next one.",
                  "Enforcing the connection rules at wiring time rather than run time was what made the canvas feel trustworthy. If a graph can be drawn, it can run — that guarantee did more for confidence than any error message would have.",
                  "Execution state needed to live on the nodes themselves, not in a separate results view. The moment status moved onto the canvas, debugging time dropped immediately in testing.",
                  "Making drafts non-runnable felt like friction at first. It wasn't — it was the only thing standing between someone's half-finished edit and a parent graph already depending on that workflow.",
                  "The team that adopted this fastest wasn't engineering — it was prompt writers, who had never before been able to see, let alone touch, the workflow their prompt lived inside.",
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
          .cs-version-grid { grid-template-columns: 1fr !important; }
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

type IconProps = { style?: CSSProperties }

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

function IconShare({ style }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M6 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
      <path d="M18 6m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
      <path d="M18 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
      <path d="M8.7 10.7l6.6 -3.4" />
      <path d="M8.7 13.3l6.6 3.4" />
    </svg>
  )
}
