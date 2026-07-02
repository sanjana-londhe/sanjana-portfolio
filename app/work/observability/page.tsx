import type { Metadata } from 'next'
import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import CaseRail, { type CaseRailSection } from '@/components/layout/CaseRail'

export const metadata: Metadata = {
  title: 'Observability — Sanjana Londhe',
  description: 'Designing FutureAGI Observe — a production tracing and monitoring system that turns every AI request into an inspectable record.',
}

const SECTIONS: CaseRailSection[] = [
  { id: 'overview', label: 'overview' },
  { id: 'sec-1', num: '01', label: 'context' },
  { id: 'sec-2', num: '02', label: 'discovery' },
  { id: 'sec-3', num: '03', label: 'mental model' },
  { id: 'sec-4', num: '04', label: 'design' },
  { id: 'sec-5', num: '05', label: 'integration' },
  { id: 'sec-6', num: '06', label: 'impact' },
  { id: 'sec-7', num: '07', label: 'reflection' },
]

const C = {
  ink: '#111', text: '#444', muted: '#777', dim: '#bbb',
  border: '#e5e5e5', surface: '#f8f8f8',
}

export default function ObservabilityPage() {
  return (
    <div style={{ background: '#fff' }}>
      <div style={{ display: 'flex', background: '#fff' }}>
        <CaseRail
          title="Observability"
          role="Sole product designer"
          timeline="FutureAGI"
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
            {['Product Design', 'AI Platform', 'Observability', 'FutureAGI'].map(t => (
              <span key={t} style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: C.muted, border: `1px solid ${C.border}`, padding: '5px 14px', borderRadius: 100 }}>{t}</span>
            ))}
          </div>

          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 700, lineHeight: 1.06, letterSpacing: '-0.03em', color: C.ink, marginBottom: 18 }}>
            when your AI fails, <em style={{ fontStyle: 'italic', fontWeight: 400 }}>you need to read what it did.</em>
          </h1>

          <p style={{ fontSize: 18, lineHeight: 1.7, color: C.muted, maxWidth: 640, marginBottom: 0 }}>
            Designing FutureAGI Observe — a <strong style={{ color: C.text, fontWeight: 600 }}>production tracing and monitoring system</strong> that turns every AI request into an inspectable record, so teams stop guessing and start debugging.
          </p>
        </div>

        <div className="cs-hero-cover">
          <Img label="Observe — trace explorer, span detail, eval overlay" emoji="🔭" />
        </div>
      </header>

        <article>
          <div className="cs-body">

            {/* ── Overview ── */}
            <section id="overview" style={{ paddingTop: 48, paddingBottom: 64 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', border: `1px solid ${C.border}`, borderRadius: 12, overflow: 'hidden', margin: '0 0 40px' }}>
                {[
                  { num: '30+', desc: 'framework integrations — one line to instrument', tag: 'Coverage' },
                  { num: '3', desc: 'languages supported: Python, JS/TS, Java', tag: 'Platform' },
                  { num: '5 min', desc: 'from zero to first trace in the dashboard', tag: 'Time to value' },
                  { num: '70+', desc: 'eval metrics runnable directly on traced spans', tag: 'Quality' },
                ].map((s, i) => (
                  <div key={i} style={{ padding: '24px 20px', borderRight: i < 3 ? `1px solid ${C.border}` : 'none' }}>
                    <div style={{ fontSize: 28, fontWeight: 700, color: C.ink, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 8 }}>{s.num}</div>
                    <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginBottom: 8 }}>{s.desc}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, fontWeight: 600 }}>{s.tag}</div>
                  </div>
                ))}
              </div>

              <Snapshot rows={[
                ['Role', 'Sole product designer — end-to-end: research, information architecture, interaction design, visual design'],
                ['Team', '1 designer (me) + PM + engineering + QA'],
                ['Platform', 'FutureAGI (web app)'],
                ['What I did', 'Designed the full Observe product: trace explorer, span detail view, sessions, user tracking, eval-on-trace, alerts & monitors, voice observability, and the traceAI integration surface'],
                ['Built on', 'OpenTelemetry standard + traceAI SDK (Python, JS/TS, Java)'],
              ]} />
            </section>

            {/* ── 01 Context ── */}
            <section id="sec-1" style={sectionStyle}>
              <SectionLabel>01 · Context</SectionLabel>
              <h2 style={h2Style}>AI in production <em style={{ fontStyle: 'italic', fontWeight: 400 }}>is a black box.</em></h2>
              <p style={pStyle}>When FutureAGI's customers shipped AI features — chatbots, RAG pipelines, multi-step agents — they had almost no visibility into what was happening at runtime. An answer came back wrong. A response took 12 seconds. Token costs spiked overnight. And the only tool available was: check the logs and guess.</p>
              <p style={pStyle}>Traditional application monitoring doesn't understand LLMs. Generic APM tools can tell you a request failed — they can't tell you which model call failed, what the prompt was, how many tokens it used, whether the retrieval returned the wrong context, or which step in a 7-step agent chain went sideways.</p>
              <p style={{ ...pStyle, marginBottom: 0 }}>The problem wasn't just technical. It was a trust problem: teams couldn't confidently ship AI features if they had no way to know what those features were doing in production. Observability was the prerequisite for everything else.</p>

              <Pullquote>When an answer is wrong, slow, or expensive, you open the trace and read what happened — instead of guessing.</Pullquote>
            </section>

            {/* ── 02 Discovery ── */}
            <section id="sec-2" style={sectionStyle}>
              <SectionLabel>02 · Discovery</SectionLabel>
              <h2 style={h2Style}>four things teams <em style={{ fontStyle: 'italic', fontWeight: 400 }}>couldn't answer.</em></h2>
              <p style={pStyle}>Research sessions with engineers and PMs shipping AI products surfaced a consistent set of blind spots — not exotic edge cases, but daily operational questions that had no good answer.</p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '24px 0' }}>
                {[
                  { icon: '🕳️', title: 'Where did it fail?', body: 'Multi-step agents and RAG pipelines have many moving parts. When output was wrong, no one could point to which step — LLM call, retrieval, tool, or chain logic — caused it.' },
                  { icon: '⏱️', title: 'Why is it slow?', body: 'Latency complaints were hard to diagnose. The total request time was visible, but not which span inside it was the bottleneck. A 12-second response could be a 10-second retrieval or a 12-second LLM call — they looked the same from outside.' },
                  { icon: '💸', title: 'Where is the cost going?', body: 'Token bills arrived without context. Engineers knew the total; they didn\'t know which prompts, agents, or user sessions were responsible for the expensive calls.' },
                  { icon: '📉', title: 'Is quality degrading?', body: 'There was no continuous signal for output quality. A model update or prompt change might silently degrade answers in production for days before someone noticed a complaint.' },
                ].map(c => (
                  <div key={c.title} style={{ border: `1px solid ${C.border}`, borderRadius: 10, padding: 22, background: C.surface }}>
                    <div style={{ fontSize: 20, marginBottom: 10 }}>{c.icon}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, marginBottom: 6 }}>{c.title}</div>
                    <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, margin: 0 }}>{c.body}</p>
                  </div>
                ))}
              </div>

              <p style={{ ...pStyle, marginBottom: 0 }}>Four questions, one root cause: no structured, searchable record of what the AI application actually did. Every debugging session started from scratch.</p>
            </section>

            {/* ── 03 Mental model ── */}
            <section id="sec-3" style={sectionStyle}>
              <SectionLabel>03 · The mental model</SectionLabel>
              <h2 style={h2Style}>spans nest inside traces. <em style={{ fontStyle: 'italic', fontWeight: 400 }}>traces are what users read.</em></h2>
              <p style={pStyle}>Before any screen could be designed, the data model had to be right. LLM applications are request trees — one user request triggers multiple LLM calls, tool invocations, retrieval steps, and sub-chains. The observability data structure had to reflect that hierarchy, or the UI would flatten something that wasn't flat.</p>
              <p style={pStyle}>The answer was OpenTelemetry's span-and-trace model, extended for LLM-specific attributes. Every operation becomes a <strong style={{ color: C.ink, fontWeight: 600 }}>span</strong>. Spans nest to form a <strong style={{ color: C.ink, fontWeight: 600 }}>trace</strong>. And traces are grouped into <strong style={{ color: C.ink, fontWeight: 600 }}>sessions</strong> when they belong to the same conversation or user journey.</p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '24px 0' }}>
                {[
                  { label: 'Atomic unit', name: 'Span', body: 'One operation — an LLM call, tool invocation, retrieval, or chain step. Stores inputs, outputs, timing, token counts, cost, and error status. The smallest thing you can inspect.' },
                  { label: 'One request', name: 'Trace', body: 'All the spans for a single request, nested into a tree. Open a trace and you see every step that produced the final response — in order, with timing, and with the exact data that passed between them.' },
                  { label: 'One conversation', name: 'Session', body: 'A group of traces that belong together — every exchange in a chatbot conversation, or every request in one user\'s multi-step workflow. Gives you cost and duration for the full flow, not just individual requests.' },
                  { label: 'One person', name: 'User', body: 'All sessions and traces attributed to a single end user. Track how an individual interacts with the AI — total cost, session history, and per-user quality signals.' },
                ].map(m => (
                  <div key={m.name} style={{ border: `1px solid ${C.border}`, borderRadius: 10, padding: '24px 24px 20px' }}>
                    <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, marginBottom: 8 }}>{m.label}</div>
                    <h3 style={{ ...h3Style, fontSize: 18, marginBottom: 10 }}>{m.name}</h3>
                    <p style={{ fontSize: 14, color: C.muted, margin: 0, lineHeight: 1.6 }}>{m.body}</p>
                  </div>
                ))}
              </div>

              <p style={{ ...pStyle, marginBottom: 0 }}>This four-level hierarchy — span → trace → session → user — became the navigational spine of the entire product. Every view is a lens on the same underlying data.</p>

              <TraceWaterfall />
              <p style={{ fontSize: 13, color: C.dim, textAlign: 'center', marginTop: -16 }}>Trace waterfall — nested spans with timing, model, and token data</p>
            </section>

            {/* ── 04 Design ── */}
            <section id="sec-4" style={sectionStyle}>
              <SectionLabel>04 · Design</SectionLabel>
              <h2 style={h2Style}>six surfaces, <em style={{ fontStyle: 'italic', fontWeight: 400 }}>one answer to every production question.</em></h2>
              <p style={pStyle}>Each feature in Observe maps to one of the four questions from discovery. The design challenge was making the data legible — a trace with 30 nested spans across 6 LLM calls and 4 tool invocations needs to be understandable at a glance, not just complete.</p>

              <DecisionLabel>Decision · 01</DecisionLabel>
              <h3 style={h3Style}>the trace explorer — <em style={{ fontStyle: 'italic', fontWeight: 400 }}>production as a searchable list</em></h3>
              <p style={pStyle}>The entry point to Observe is the trace list — every production request, captured and ready to inspect. Status, latency, token count, and cost are visible per row so the expensive or slow requests surface without opening anything.</p>
              <FList items={[
                { strong: 'Filter by anything:', text: 'observation type (LLM, tool, chain, agent), time range, session, span attributes — so you can isolate "all LLM calls from this session where latency was above 3s."' },
                { strong: 'One click to the trace:', text: 'every row opens into the full span waterfall — the complete nested tree of what happened, in order, with exact inputs and outputs.' },
                { strong: 'Eval scores inline:', text: 'quality scores run on spans appear as columns in the list, so a hallucination rate or toxicity flag is visible without opening the trace.' },
              ]} />
              <Img label="Trace explorer — production requests with status, latency, tokens, cost, eval scores" emoji="📋" full />

              <DecisionLabel>Decision · 02</DecisionLabel>
              <h3 style={h3Style}>span detail — <em style={{ fontStyle: 'italic', fontWeight: 400 }}>the step that caused the problem</em></h3>
              <p style={pStyle}>Opening a trace shows the waterfall. Opening a span shows everything about that one operation: the exact prompt sent, the exact response received, timing, token breakdown, cost, model, and any errors. This is the view that replaces guessing.</p>
              <FList items={[
                { strong: 'Prompt templates + variables:', text: 'if a prompt was built from a template with runtime variables, both the template and the final rendered prompt are visible — so you can tell whether the issue was the template design or a bad runtime value.' },
                { strong: 'Error status and exceptions:', text: 'errors are surfaced with their exact exception message and stack at the span level, not buried in application logs.' },
                { strong: 'Masked attributes:', text: 'sensitive span attributes (PII, API keys) can be masked before export — visible as redacted in the UI, never stored in plaintext.' },
              ]} />
              <Img label="Span detail — inputs, outputs, timing, token breakdown, error status" emoji="🔍" full />

              <DecisionLabel>Decision · 03</DecisionLabel>
              <h3 style={h3Style}>evals on traces — <em style={{ fontStyle: 'italic', fontWeight: 400 }}>quality scoring as a lens on production data</em></h3>
              <p style={pStyle}>Tracing tells you what happened. Evaluation tells you if it was good. The key design decision was making these two things the same system, not separate tools: any traced span can be evaluated, and the scores live on the span itself — searchable, filterable, and alertable.</p>
              <FList items={[
                { strong: 'Historic batch:', text: 'run evals over a time range of existing spans — score everything from the last 7 days for hallucination, bias, or context adherence after the fact.' },
                { strong: 'Continuous monitoring:', text: 'run evals automatically on new spans as they arrive, so quality regressions surface in real time rather than in the next user complaint.' },
                { strong: 'Sampling control:', text: 'evaluate 10% of spans rather than 100% — keeps cost manageable without eliminating signal. Limit per run prevents runaway evaluation jobs.' },
                { strong: '70+ built-in metrics:', text: 'hallucination detection, bias, toxicity, context adherence, accuracy, latency — applied to the actual span output, not a synthetic dataset.' },
              ]} />
              <Img label="Eval on traces — score span outputs with continuous or batch evaluation" emoji="📐" full />

              <DecisionLabel>Decision · 04</DecisionLabel>
              <h3 style={h3Style}>sessions + users — <em style={{ fontStyle: 'italic', fontWeight: 400 }}>the conversation, not just the call</em></h3>
              <p style={pStyle}>Individual traces are atomic. But a chatbot conversation is a sequence — and the quality problem in turn 7 might have been caused by the context from turn 3. Sessions group related traces under one identifier so you can review the full exchange and drill into any turn.</p>
              <FList items={[
                { strong: 'Session-level metrics:', text: 'total duration, total cost, and total tokens for the whole conversation — not just each request. Makes it possible to identify which conversations are expensive, not just which requests.' },
                { strong: 'User view:', text: 'all sessions and traces attributed to one end user, with cumulative cost and session history. Useful for enterprise accounts wanting to understand per-customer usage.' },
                { strong: 'One-line setup:', text: 'using_session(session_id="...") tags every span created inside the block with the session ID — no per-span attribute setting needed.' },
              ]} />
              <Img label="Sessions — multi-turn conversation grouped with total cost, tokens, and drill-down per trace" emoji="💬" full />

              <DecisionLabel>Decision · 05</DecisionLabel>
              <h3 style={h3Style}>alerts &amp; monitors — <em style={{ fontStyle: 'italic', fontWeight: 400 }}>get told when something crosses a line</em></h3>
              <p style={pStyle}>The trace explorer is a reactive tool — you open it when you already suspect something is wrong. Alerts make observability proactive: define a threshold, and the system tells you when it's breached rather than waiting for you to notice.</p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, margin: '24px 0' }}>
                {[
                  { label: 'Metric type', title: 'System metrics', body: 'Error rate, API failure rate, span latency, LLM response time, token usage, daily/monthly spend. The operational layer.' },
                  { label: 'Metric type', title: 'Eval metrics', body: 'Attach any eval config — hallucination pass rate, toxicity fail rate, bias detection. Get alerted when quality drops, not just when errors spike.' },
                  { label: 'Threshold type', title: 'Static or % change', body: 'Static: fire when error rate exceeds 5%. Percentage change: fire when latency increases more than 30% from last week\'s baseline.' },
                ].map(a => (
                  <div key={a.title} style={{ border: `1px solid ${C.border}`, borderRadius: 10, padding: 20 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, marginBottom: 10 }}>{a.label}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, marginBottom: 6 }}>{a.title}</div>
                    <p style={{ fontSize: 13, color: C.muted, margin: 0, lineHeight: 1.55 }}>{a.body}</p>
                  </div>
                ))}
              </div>

              <FList items={[
                { strong: 'Email + Slack:', text: 'alerts go where the team already is — up to 5 email addresses, or a Slack webhook — with the alert name, message, and threshold in the notification.' },
                { strong: 'Mute without deleting:', text: 'silence a monitor during a planned deployment without losing its configuration for after.' },
                { strong: 'Alert history:', text: 'every triggered alert is logged — when it fired, the time window it covered, and a link to the relevant traces. Markable resolved so the team knows what\'s been actioned.' },
              ]} />
              <Img label="Alerts — metric threshold config, notification channels, alert history" emoji="🔔" full />

              <DecisionLabel>Decision · 06</DecisionLabel>
              <h3 style={h3Style}>voice observability — <em style={{ fontStyle: 'italic', fontWeight: 400 }}>realtime agents aren't text, but they still have spans</em></h3>
              <p style={pStyle}>Voice AI agents — built on LiveKit, Pipecat, or similar — have a different shape than text-based LLM calls: conversation turns, audio latency, interruptions, and streaming responses. But the underlying data model is the same: spans nested inside traces, with inputs and outputs at each step.</p>
              <FList items={[
                { strong: 'Conversation turns as spans:', text: 'each spoken exchange becomes a traceable unit with timing and the transcribed input/output, even for streaming audio.' },
                { strong: 'LiveKit + Pipecat integrations:', text: 'same one-line auto-instrumentation pattern as the text frameworks — traceAI-livekit and traceAI-pipecat.' },
                { strong: 'Same eval surface:', text: 'voice outputs can be scored with the same eval library as text — hallucination, bias, tone — applied to transcribed content.' },
              ]} />
              <Img label="Voice observability — conversation turn traces with audio latency and eval scores" emoji="🎙️" full />
            </section>

            {/* ── 05 Integration ── */}
            <section id="sec-5" style={sectionStyle}>
              <SectionLabel>05 · Integration</SectionLabel>
              <h2 style={h2Style}>one line to instrument. <em style={{ fontStyle: 'italic', fontWeight: 400 }}>thirty frameworks covered.</em></h2>
              <p style={pStyle}>The hardest adoption barrier for an observability product is the setup cost. If instrumenting an application requires significant engineering effort, teams defer it until something breaks — at which point there's no history to look at. The traceAI SDK was designed to close that gap: auto-instrumentation for 30+ frameworks with minimal code changes.</p>
              <p style={pStyle}>Install the relevant traceAI package, register a trace provider, and FutureAGI captures spans, inputs, outputs, latency, and metadata automatically — without modifying any LLM call code.</p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, margin: '24px 0' }}>
                {[
                  'OpenAI', 'Anthropic', 'AWS Bedrock', 'Vertex AI', 'Google GenAI', 'Groq', 'MistralAI', 'Ollama',
                  'LangChain', 'LangGraph', 'LlamaIndex', 'CrewAI', 'AutoGen', 'Haystack', 'DSPy', 'OpenAI Agents',
                  'Smol Agents', 'Instructor', 'Guardrails', 'MCP', 'Vercel AI SDK', 'LiteLLM', 'LiveKit', 'Pipecat',
                  'Spring Boot', 'Mastra', 'PromptFlow', 'n8n', 'Portkey', 'Together AI', 'Google ADK', '+ Java SDK',
                ].map(name => (
                  <div key={name} style={{ fontSize: 12, fontWeight: 500, color: C.muted, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, padding: '8px 12px', textAlign: 'center' }}>{name}</div>
                ))}
              </div>

              <p style={pStyle}>For teams that need more control, manual tracing is available at every level: add custom attributes, metadata, and tags; log prompt templates with their runtime variables; create tool spans explicitly; mask sensitive attributes before export; set session and user IDs in context. Auto-instrumentation handles the common case; manual tracing handles everything else.</p>

              <div style={{ display: 'flex', alignItems: 'stretch', margin: '24px 0', border: `1px solid ${C.border}`, borderRadius: 12, overflow: 'hidden' }}>
                {[
                  { icon: '🧩', name: 'Your App', desc: 'LLM calls, tools, chains, agents' },
                  { icon: '📦', name: 'traceAI SDK', desc: 'Auto-instruments your framework, creates spans' },
                  { icon: '📡', name: 'OTLP Export', desc: 'OpenTelemetry over HTTP or gRPC' },
                  { icon: '☁️', name: 'FutureAGI', desc: 'Groups spans into traces, stores by project' },
                  { icon: '🖥️', name: 'Observe', desc: 'Trace list, span detail, evals, alerts' },
                ].map((step, i, arr) => (
                  <div key={step.name} style={{ flex: 1, padding: '20px 16px', textAlign: 'center', background: C.surface, borderRight: i < arr.length - 1 ? `1px solid ${C.border}` : 'none' }}>
                    <div style={{ fontSize: 20, marginBottom: 8 }}>{step.icon}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.ink, marginBottom: 4 }}>{step.name}</div>
                    <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.4 }}>{step.desc}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* ── 06 Impact ── */}
            <section id="sec-6" style={sectionStyle}>
              <SectionLabel>06 · Impact</SectionLabel>
              <h2 style={h2Style}>visibility where <em style={{ fontStyle: 'italic', fontWeight: 400 }}>there was none.</em></h2>
              <p style={pStyle}>Observe shipped as a core platform primitive — the foundation that makes every other FutureAGI feature possible. Evaluation, simulation, alerts, and the prompt workbench all run on top of traced data. Without tracing, there is nothing to observe, score, or alert on.</p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 12, overflow: 'hidden', margin: '24px 0' }}>
                {[
                  { num: '30+', label: 'framework and provider integrations at launch', tag: 'Coverage' },
                  { num: '5 min', label: 'from zero to first trace in the dashboard', tag: 'Onboarding' },
                  { num: '4', label: 'hierarchy levels: span → trace → session → user', tag: 'Depth' },
                  { num: '70+', label: 'eval metrics runnable on production spans', tag: 'Quality' },
                ].map(m => (
                  <div key={m.tag} style={{ background: '#fff', padding: '24px 18px' }}>
                    <div style={{ fontSize: 34, fontWeight: 700, color: C.ink, letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 8 }}>{m.num}</div>
                    <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.45, marginBottom: 8 }}>{m.label}</div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.dim, fontWeight: 600 }}>{m.tag}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '24px 0' }}>
                {[
                  { icon: '🔎', name: 'Debugging without guessing', body: 'Teams can open the trace for any failed request and read exactly which span failed, with the exact input, output, and error — instead of reconstructing the failure from application logs.' },
                  { icon: '📉', name: 'Continuous quality monitoring', body: 'Evals run automatically on new spans as they arrive. Quality regressions surface as alerts, not as user complaints days later.' },
                  { icon: '💬', name: 'Conversation-level understanding', body: 'Sessions let teams see the full arc of a multi-turn conversation — total cost, where it went wrong, and which turn caused it.' },
                  { icon: '🔔', name: 'Proactive alerting', body: 'Error rate, latency, token cost, and eval scores can all trigger email or Slack alerts — so the team knows before the customer does.' },
                ].map(f => (
                  <div key={f.name} style={{ border: `1px solid ${C.border}`, borderRadius: 10, padding: '22px 24px' }}>
                    <div style={{ fontSize: 20, marginBottom: 12 }}>{f.icon}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, marginBottom: 6 }}>{f.name}</div>
                    <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, margin: 0 }}>{f.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── 07 Reflection ── */}
            <section id="sec-7" style={sectionStyle}>
              <SectionLabel>07 · Reflection</SectionLabel>
              <h2 style={h2Style}>what building observability <em style={{ fontStyle: 'italic', fontWeight: 400 }}>taught me about AI products.</em></h2>
              <ul style={{ listStyle: 'none', marginTop: 8 }}>
                {[
                  "The data model is the design. Before any screen existed, the span-and-trace hierarchy had to be correct — because every UI decision flows from it. Getting that model right (and choosing OpenTelemetry as the foundation rather than a proprietary format) was the most consequential design decision on the project, and it happened entirely in whiteboard sessions before any mockup was made.",
                  "Observability is a prerequisite, not a feature. You can't evaluate quality, run experiments, or trust simulation results if you don't have accurate traces from production. Observe isn't just another product tab — it's the layer everything else sits on. That changed how I thought about the hierarchy of the platform.",
                  "The integration surface is a design problem too. 30+ integrations is a lot to explain. The decision to build auto-instrumentation — where one package install patches the LLM client library invisibly — was as much a UX decision as an engineering one. The five-minute onboarding exists because of that pattern.",
                  "Designing for two user types at once is genuinely hard. Engineers wanted raw span data, full attribute access, and OpenTelemetry compatibility. PMs and ops teams wanted session-level views, quality scores in plain language, and Slack alerts. The same underlying data had to power radically different interfaces — and neither could compromise the other.",
                  "Connecting observability to action was the unlock. Traces alone are read-only. The decision to let teams run evals directly on traced spans — and set alerts on the results — turned observability from a debugging tool into a production quality system. The insight was that the data and the action shouldn't live in separate products.",
                ].map((l, i, arr) => (
                  <li key={i} style={{ padding: '18px 0', borderBottom: i < arr.length - 1 ? `1px solid ${C.border}` : 'none', fontSize: 15, color: C.text, lineHeight: 1.75, display: 'flex', gap: 18 }}>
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
                Next: Prompt Workbench <span style={{ color: C.ink, fontWeight: 600 }}>→</span>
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
      `}</style>
    </div>
  )
}

const sectionStyle: CSSProperties = { padding: '64px 0', borderTop: '1px solid #e5e5e5' }
const h2Style: CSSProperties = { fontSize: 'clamp(22px, 3.5vw, 36px)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.1, color: '#111', marginBottom: 22 }
const h3Style: CSSProperties = { fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em', color: '#111', marginBottom: 12, marginTop: 0 }
const pStyle: CSSProperties = { fontSize: 15.5, color: '#444', marginBottom: 18, lineHeight: 1.75 }

function SectionLabel({ children }: { children: ReactNode }) {
  return <span style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', marginBottom: 14, display: 'block' }}>{children}</span>
}

function DecisionLabel({ children }: { children: ReactNode }) {
  return <span style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#bbb', display: 'block', marginTop: 48, marginBottom: 10 }}>{children}</span>
}

function Pullquote({ children }: { children: ReactNode }) {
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
    <figure className={full ? 'cs-img-full' : undefined} style={full ? undefined : { margin: '0' }}>
      <div style={{ width: '100%', aspectRatio: '16/9', background: '#f5f5f3', border: '1px solid #e8e8e8', borderLeft: full ? 'none' : undefined, borderRight: full ? 'none' : undefined, borderRadius: full ? 0 : 12, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <span style={{ fontSize: 36, opacity: 0.35 }}>{emoji}</span>
      </div>
      <figcaption style={{ fontSize: 12, color: '#aaa', marginTop: 10, lineHeight: 1.5, textAlign: 'center', fontStyle: 'italic' }}>{label}</figcaption>
    </figure>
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

function TraceWaterfall() {
  const rows: Array<{ label: string; width: string; bar: 'root' | 'indent' | 'indent2'; meta: string }> = [
    { label: 'Trace', width: '90%', bar: 'root', meta: '1,243ms · 3 spans' },
    { label: 'LLM', width: '60%', bar: 'indent', meta: '820ms · gpt-4o · 1,104 tokens' },
    { label: 'Tool', width: '28%', bar: 'indent', meta: '320ms · search_knowledge_base' },
    { label: 'LLM', width: '18%', bar: 'indent2', meta: '210ms · gpt-4o · 312 tokens' },
  ]
  const barColor = { root: '#111', indent: '#999', indent2: '#ccc' }
  const barMargin = { root: 0, indent: 24, indent2: 48 }
  return (
    <div style={{ margin: '32px 0', border: '1px solid #e5e5e5', borderRadius: 12, overflow: 'hidden' }}>
      {rows.map((r, i) => (
        <div key={i} style={{ display: 'flex', borderBottom: i < rows.length - 1 ? '1px solid #e5e5e5' : 'none' }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#bbb', background: '#f8f8f8', padding: '12px 18px', minWidth: 100, borderRight: '1px solid #e5e5e5', display: 'flex', alignItems: 'center' }}>{r.label}</div>
          <div style={{ flex: 1, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ height: 10, borderRadius: 100, background: barColor[r.bar], width: r.width, marginLeft: barMargin[r.bar] }} />
            <div style={{ fontSize: 12, color: '#bbb' }}>{r.meta}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
