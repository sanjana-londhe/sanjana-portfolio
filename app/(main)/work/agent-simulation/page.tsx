import type { Metadata } from 'next'
import Link from 'next/link'
import { Band, Rows, Section, Box, MetricRows } from '../../parts'
import LightboxImage from '../../LightboxImage'

export const metadata: Metadata = {
  title: 'Agent Simulation — Sanjana Londhe',
  description: 'Simulate real-world conversations to uncover agent failures before deployment.',
}

const TAGS = ['Product Design', 'AI Platform', 'Voice & Chat', 'FutureAGI']

const HEADLINE_STATS = [
  { v: '3',  d: 'independent building blocks — Agent Definition, Scenarios, Personas — composed freely at run time', t: 'Architecture' },
  { v: '4',  d: 'scenario types: Graph, Dataset, Script, SOP — covering manual, structured, and AI-generated test cases', t: 'Scenarios' },
  { v: '18', d: 'pre-built personas out of the box, plus fully configurable custom personas for voice and chat', t: 'Personas' },
  { v: '2',  d: 'agent channels supported — voice (phone) and chat — each with channel-specific configuration', t: 'Channels' },
]

const SNAPSHOT = [
  { title: 'Role',       kind: 'Sole product designer — end-to-end creation flow, concept architecture, and UI for all three building blocks' },
  { title: 'Surfaces',   kind: 'Agent Definition, Scenarios (4 types), Personas, Run Simulation — every screen in the simulation setup flow' },
  { title: 'Connects to', kind: 'Evaluation (scoring), Observability (replay), Fix My Agent (diagnostics), Datasets (scenario sourcing)' },
  { title: 'Platform',   kind: 'FutureAGI (web app)' },
]

const PATTERNS = [
  { n: '01', t: 'An agent is not a chatbot', b: 'An agent makes tool calls, branches on intermediate outputs, and handles multi-turn logic. Testing it like a chatbot — one input, one output — misses 90% of what can go wrong.' },
  { n: '02', t: 'Failure lives in the messy middle', b: 'The final answer could be correct even when the reasoning path was broken. Grading only the output let entire categories of failure go undetected.' },
  { n: '03', t: 'Production failures were unreproducible', b: 'When something went wrong in production, teams had no way to replay the exact conversation state that caused it — every debug attempt was starting from scratch.' },
  { n: '04', t: '“Tested” meant a few manual chats', b: 'The bar for “done testing” was three or four conversations where the agent happened to work. Nobody called this inadequate — it was just how it was done.' },
]

const BLOCKS = [
  { n: 'Block 01', t: 'Agent Definition', b: 'What AI agent is being tested? How does the platform connect to it? Voice or chat, which provider, which system prompt — and which version of all of the above.' },
  { n: 'Block 02', t: 'Scenarios',        b: 'What will the simulated customer want or do? What conversation paths, objections, edge cases, and expected outcomes should the agent be tested against?' },
  { n: 'Block 03', t: 'Personas',         b: 'Who is the simulated customer? Their age, location, communication style, speech speed, emotional tone — the behavioural traits that make each test conversation feel real.' },
]

const SCENARIO_TYPES = [
  { title: 'Graph',   kind: 'A visual conversation flow built with branching nodes: Conversation, End call, Transfer call. Can be auto-generated from a description or built manually.' },
  { title: 'Dataset', kind: 'Upload a CSV or Excel file, use a sample dataset, or generate synthetic data (demographics, objection patterns, insurance types). Each row becomes one test case.' },
  { title: 'Script',  kind: 'For teams who already have call scripts — bring the existing artefact rather than rebuilding it.' },
  { title: 'SOP',     kind: 'For teams whose process lives in a standard operating procedure document, turned into structured test cases.' },
]

const RUN_STEPS = [
  { title: 'Navigate to Simulate → Tests → Create Test', kind: 'The starting point for every run. All prior setup (agent, scenarios, personas) was done independently and is selected here.', right: '01' },
  { title: 'Add details and select agent version', kind: 'Name the test run. Select the agent definition and which version to test — each run is tied to a specific version snapshot, so comparing runs across prompt iterations stays clean.', right: '02' },
  { title: 'Choose scenarios', kind: 'Search and select one or more scenarios. Each scenario row generates one simulated conversation; selecting multiple gives the agent broader coverage in a single run.', right: '03' },
  { title: 'Select evaluations', kind: 'Add evaluation configs that score every conversation automatically: CSAT, task completion, hallucination detection, tool call accuracy.', right: '04' },
  { title: 'Review and create', kind: 'A summary shows the full test configuration before launch: agent version, scenario count, evaluation metrics. Create runs every conversation, records transcripts, scores results, and surfaces analytics.', right: '05' },
  { title: 'Monitor and iterate', kind: 'Progress is visible in real time from the test detail page. On completion, results flow into View Results and Fix My Agent.', right: '06' },
]

const PLATFORM = [
  { title: 'Evaluation',    kind: 'Every conversation is scored automatically against attached evals — CSAT, hallucination rate, task completion, tool call accuracy.' },
  { title: 'Observability', kind: 'Traces flow into Observe so teams can replay any conversation and debug turn-by-turn without reconstructing the call from logs.' },
  { title: 'Datasets',      kind: 'Scenario rows can be generated from datasets, and results exported back for further analysis — closing the loop within the platform.' },
  { title: 'Fix My Agent',  kind: 'Failed results hand off into diagnostics, so a failing run has a clear next step rather than a dead end.' },
]

const IMPACT = [
  { v: '3',      l: 'teams running simulations in beta without engineering support', t: 'Adoption' },
  { v: '60–70%', l: 'reduction in testing effort through automated scenario generation', t: 'Effort' },
  { v: '50%',    l: 'cut in pre-production validation time', t: 'Speed' },
  { v: '2×',     l: 'faster issue detection before launch', t: 'Quality' },
]

const LESSONS = [
  'The three-block separation was the most important design decision. Early concepts combined agent, scenario, and persona into a single long form — confusing, slow, unreusable. Splitting them into independent, reusable concepts made the system feel smaller and faster.',
  'Four scenario types sounds like too many. It isn’t. Teams came to simulation with radically different starting points — a script, a spreadsheet, an SOP, or a blank canvas. Meeting each team where they were removed a setup barrier that would have killed adoption for three out of four user types.',
  'Voice and chat personas needed to be genuinely different, not the same form with different labels. Accent and interrupt sensitivity mean nothing in chat; punctuation style and emoji usage mean nothing on a phone call. Designing them as separate entities produced richer, more useful configurations.',
  'Fix My Agent wasn’t in the original brief — it came from watching a PM try to action a failed result and realising there was no clear next step. Sometimes the most impactful design work is noticing what’s missing from the spec.',
  'Non-technical users were the unlock. The brief was written for ML engineers, but beta success came from PMs and QA running simulations independently, because the graph visualisation made agent behaviour understandable without reading the code.',
]

export default function AgentSimulationCase() {
  return (
    <>
      <Link href="/work" className="cs-back">
        <span className="arrow">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 6l-6 6l6 6" />
          </svg>
        </span>
        All work
      </Link>

      <div className="cs-date">2025</div>

      <div className="cs-titlerow">
        <h2>Simulation for chat and voice agents</h2>
        <div className="cs-byline"><b>Sanjana Londhe</b>Sole product designer · FutureAGI</div>
      </div>

      <Band id="overview" className="cs-hero" pad={false}>
        <div className="cs-tags">
          {TAGS.map(t => <span key={t} className="pill">{t}</span>)}
        </div>

        <p className="cs-lede">
          A test environment for AI agents — simulate real-world conversations and{' '}
          <span className="ink-link">uncover failures before a single call goes live</span>.
        </p>

        <div className="cta">
          <a
            href="https://www.figma.com/proto/t9nTxfQXrWF9OhKFj6hsSw/Casestudy?node-id=323-4236&p=f&t=q28oNCePdbHQNOPA-1&scaling=scale-down&content-scaling=fixed&page-id=323%3A4131&starting-point-node-id=323%3A4236"
            target="_blank" rel="noopener noreferrer" className="btn solid brk"
          >
            View prototype <kbd>↗</kbd>
          </a>
        </div>
      </Band>

      <div className="media">
        <LightboxImage src="/images/projects/simulation-cover-figma.webp" alt="Agent simulation interface" />
        <span className="tagline">◆ Simulate — agent, scenarios and personas</span>
      </div>

      <MetricRows items={HEADLINE_STATS.map(s => ({ v: s.v, label: s.t, note: s.d }))} />

      <div className="band-head">
        <h2>Snapshot</h2>
        <span className="count mono">FutureAGI</span>
      </div>
      <Rows rows={SNAPSHOT} />

      <Section id="context" kicker="01 · The gap" title="AI agents were shipping untested" ticks={false}>
        <p>
          Teams building voice and chat agents on FutureAGI had no systematic way to test them before
          going live. They ran a few manual chats, declared the agent “tested,” and shipped — hoping
          production traffic wouldn’t surface something they’d missed.
        </p>
        <p>
          It always did. Edge cases hit users first. By the time a failure was caught, it had already
          happened in production, and there was no way to reproduce the exact conditions that caused
          it.
        </p>
      </Section>

      <Section
        id="discovery"
        kicker="02 · Discovery and the competitive landscape"
        title="Four things we learned, and where seven tools stopped"
        count="4 patterns · 7 tools"
      >
        <p>
          Sessions with ML engineers, PMs, and QA teams who built and maintained agents revealed four
          patterns that shaped every design decision that followed.
        </p>

        <div className="cs-grid-2">
          {PATTERNS.map(pt => (
            <Box key={pt.n}>
              <span className="n mono">{pt.n}</span>
              <h4>{pt.t}</h4>
              <p>{pt.b}</p>
            </Box>
          ))}
        </div>

        <h3>Seven products, one shared boundary</h3>
        <p>
          We audited seven products with the closest overlap to what we were building — including the
          two closest direct competitors, Cekura and Maxim. Each solved a real problem, but every one
          of them stopped at the boundary where pre-production simulation should have started.
        </p>
      </Section>

      <Section
        id="model"
        kicker="03 · The mental model"
        title="Three questions, three building blocks"
        count="3 blocks"
      >
        <p>
          Before any screen design, the fundamental architecture question was: what do you actually
          need to specify to run a realistic simulation? The answer compressed into three distinct
          questions — and three independent, reusable building blocks.
        </p>

        <div className="cs-grid-3">
          {BLOCKS.map(b => (
            <Box key={b.n}>
              <span className="n mono">{b.n}</span>
              <h4>{b.t}</h4>
              <p>{b.b}</p>
            </Box>
          ))}
        </div>

        <Box className="is-tint">
          <p>
            The key architectural decision was to keep these three blocks{' '}
            <b>independent and reusable</b>, composed freely at run time rather than locked into a
            single long form.
          </p>
        </Box>
      </Section>

      <Section id="iterations" kicker="04 · Iterations" title="Scenarios as a graph, not a list">
        <p>
          The design went through three distinct rounds before shipping. Each surfaced something the
          previous one couldn’t — from structure, to legibility, to the failure-to-fix handoff.
        </p>
        <p>
          The most contested decision inside Scenarios was structural: a flat list of test cases is
          simple, familiar, and easy to build — but it assumes every test starts from the same place.
          Real conversations branch. An ambiguous user input in step 2 changes everything that happens
          in steps 3 through 7.
        </p>
        <Box className="is-accent">
          <div className="cs-box-label mono">The decision</div>
          <p>
            We chose the <b>scenario graph</b> as the core object. Each node is a conversation state;
            edges represent branches.
          </p>
        </Box>
      </Section>

      <Section
        id="agent"
        kicker="05 · Agent definition"
        title="Four ways to define what is being tested"
      >
        <p>
          The Agent Definition is the configuration record for a single AI agent in Simulate. It
          answers: which agent are we testing, and how do we reach it? The design had to accommodate
          voice agents (phone-based, with provider integrations like Vapi and Retell) and chat agents
          (text-based) — with meaningfully different configuration for each.
        </p>
        <p>
          Agent definitions support full versioning. Every save creates a snapshot of the
          configuration — a deliberate decision, since teams needed to run simulations against a fixed
          point in time.
        </p>
        <Box className="is-tint">
          <p>
            Only one version is Active at a time — the default for new run tests. All other versions
            remain in the list, viewable and restorable. Commit messages (e.g. “Updated system prompt
            for support flow”) keep the history readable as the agent evolves.
          </p>
        </Box>
      </Section>

      <Section
        id="scenarios"
        kicker="06 · Scenarios"
        title="Four scenario types, meeting teams where they were"
        count="4 types"
      >
        <p>
          A scenario is a structured test case that simulates the real-world interactions an agent
          will face: what the customer wants, what circumstances they’re in, what a successful outcome
          looks like. Different teams had different starting points — some had existing scripts, some
          had data, some had SOPs, some had nothing.
        </p>
        <div className="cs-grid-2">
          {SCENARIO_TYPES.map(t => (
            <Box key={t.title}>
              <h4>{t.title}</h4>
              <p>{t.kind}</p>
            </Box>
          ))}
        </div>
      </Section>

      <Section id="personas" kicker="07 · Personas" title="Who the simulated customer actually is">
        <p>
          Both persona types share the same basic profile fields — name, description, gender, age
          range, location — plus a channel-specific layer. Voice personas carry accent, speech speed
          and interrupt sensitivity; chat personas carry punctuation style, typing speed and emoji
          usage.
        </p>
        <p>
          Designing them as separate entities rather than one form with swapped labels produced richer
          configurations, because the traits that make a phone call feel real have nothing in common
          with the ones that make a chat feel real.
        </p>
      </Section>

      <Section
        id="running"
        kicker="08 · Running a test"
        title="Composition, not configuration"
        count="6 steps"
      >
        <p>
          Once an Agent Definition, Scenarios, and Personas exist, running a simulation is the
          composition step — selecting which of each to combine, attaching evaluations to score every
          conversation, and launching. The run flow was designed to be brief: the setup work happens
          in the three building blocks, not here.
        </p>
        <div className="cs-grid-2">
          {RUN_STEPS.map(st => (
            <Box key={st.right}>
              <span className="n mono">{st.right}</span>
              <h4>{st.title}</h4>
              <p>{st.kind}</p>
            </Box>
          ))}
        </div>
      </Section>

      <Section
        id="platform"
        kicker="09 · Platform"
        title="Simulation as the engine"
        count="4 surfaces"
      >
        <p>
          Simulation wasn’t designed as a standalone feature — it was designed as the engine that
          makes every other FutureAGI platform surface more valuable. Each completed run feeds four
          downstream systems.
        </p>
        <div className="cs-grid-2">
          {PLATFORM.map(pl => (
            <Box key={pl.title}>
              <h4>{pl.title}</h4>
              <p>{pl.kind}</p>
            </Box>
          ))}
        </div>
      </Section>

      <Section id="impact" kicker="10 · Impact" title="Shipped to beta">
        <p>
          The simulation product launched to three internal teams in beta. Edge-case failures stopped
          leaking to production, and PMs and QA — not just ML engineers — could run simulations
          independently, without writing code.
        </p>
        <MetricRows items={IMPACT.map(st => ({ v: st.v, label: st.t, note: st.l }))} />
      </Section>

      <Section
        id="reflection"
        kicker="11 · Reflection"
        title="What designing a test environment taught me"
      >
        {LESSONS.map(l => (
          <Box key={l} className="is-tint"><p>{l}</p></Box>
        ))}
      </Section>

      <div className="cs-prevnext">
        <Link href="/work/workbench" className="cs-pn brk htch">
          <span className="arrow">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6l6 6" />
            </svg>
          </span>
          <span><span className="dir">Previous</span><b>Workbench: version control for prompt engineering</b></span>
        </Link>
        <Link href="/work" className="cs-pn is-next brk htch">
          <span><span className="dir">Next</span><b>All work</b></span>
          <span className="arrow">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l6 6l-6 6" />
            </svg>
          </span>
        </Link>
      </div>

    </>
  )
}
