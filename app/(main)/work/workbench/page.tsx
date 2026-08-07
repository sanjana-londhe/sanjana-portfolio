import type { Metadata } from 'next'
import Link from 'next/link'
import { Band, Section, Box, MetricRows, SnapshotTable } from '../../parts'
import LightboxImage from '../../LightboxImage'

export const metadata: Metadata = {
  title: 'Workbench — Sanjana Londhe',
  description: 'Version control for prompt engineering at FutureAGI.',
}

const TAGS = ['Product Design', 'AI Platform', 'Prompt Engineering', 'FutureAGI']

const HEADLINE_STATS = [
  { v: '70%↑', d: 'of beta users adopted version history', t: 'Adoption' },
  { v: '50%↓', d: 'time spent recreating lost prompts',    t: 'Speed' },
  { v: '~150', d: 'users in the beta cohort',              t: 'Scale' },
  { v: '25%↑', d: 'improvement in prompt quality scores',  t: 'Quality' },
]

const SNAPSHOT = [
  { title: 'Role',       kind: 'Sole product designer' },
  { title: 'Team',       kind: '1 designer (me) + PM + 2 engineers + QA' },
  { title: 'Timeline',   kind: 'June 2025' },
  { title: 'Platform',   kind: 'FutureAGI (web app)' },
  { title: 'What I did', kind: 'End-to-end design for the Prompt Workbench: version history, editor, Git-style commits, 3-way comparison, and prompt evaluation' },
  { title: 'Impact',     kind: '70% version history adoption, 50% less time recreating lost prompts, 25% quality increase across ~150 beta users' },
]

const PROBLEM_STATEMENT = [
  'Accidental overwrites were common',
  'No visibility into prompt evolution',
  'Comparison was manual and painful',
  'Users wanted Git, but simpler',
]

const PATTERNS = [
  { n: '01', t: 'Accidental overwrites were common',   b: 'Users regularly destroyed working prompts by editing without saving a copy first.' },
  { n: '02', t: 'No visibility into prompt evolution', b: 'Teams had no way to see how a prompt changed over time.' },
  { n: '03', t: 'Comparison was manual and painful',   b: 'Comparing two versions meant multiple browser tabs and a spreadsheet.' },
  { n: '04', t: 'Users wanted Git, but simpler',       b: 'Engineers recognised the pattern immediately: “This is just version control for prompts.”' },
]

const COMPETITORS = [
  {
    name: 'Portkey', focus: 'LLM Gateway & Observability',
    good: 'Routes LLM calls across providers with caching, load balancing, and cost tracking. Excellent infrastructure layer for production deployments.',
    gap: 'Not a prompt editor. You can log and route calls, but you can’t build, version, or compare the prompts that generate them. The prompt stays opaque.',
    shot: '/images/projects/workbench-portkey.png',
  },
  {
    name: 'Braintrust', focus: 'Eval, Tracing & Logging',
    good: 'Strong post-hoc evaluation and dataset management. Captures production traces and scores output quality across defined metrics.',
    gap: 'Evaluation-heavy, editing-light. You can score a prompt’s output but you can’t edit, commit, or compare prompt versions in the same interface. The creation and evaluation loops stay separate.',
    shot: '/images/projects/workbench-braintrust.png',
  },
  {
    name: 'PromptLayer', focus: 'Prompt Versioning & Analytics',
    good: 'Closest to what we were building. Prompt versioning, usage analytics, and A/B testing across deployed prompt versions.',
    gap: 'Weak on side-by-side comparison and no native evaluation library. Versioning is there, but there’s no integrated way to answer “which version is actually better?” before you ship it.',
    shot: '/images/projects/workbench-promptlayer.png',
  },
  {
    name: 'Galileo AI', focus: 'LLM Quality & Safety Monitoring',
    good: 'Deep output quality monitoring: hallucination detection, RAG scoring, safety classification. Strong for teams who need to audit production outputs at scale.',
    gap: 'Pure monitoring, not authoring. Galileo sees what prompts produce in production, but it doesn’t help you build, version, or iterate on the prompts themselves.',
    shot: '/images/projects/workbench-galileo-2.png',
  },
]

const GOALS = [
  { n: '01', t: 'Clarity',     b: 'Visualise prompt and version history so users always know where they are and where they’ve been.' },
  { n: '02', t: 'Control',     b: 'Let users save, revert, and mark defaults confidently, without fear of destroying something that was working.' },
  { n: '03', t: 'Continuity',  b: 'Keep users in flow while editing, testing, and comparing, with no context-switching.' },
  { n: '04', t: 'Scalability', b: 'Support models, parameters, tools, and variables within the same workspace.' },
]

const DECISIONS = [
  {
    kicker: 'Decision 01',
    title: 'The workbench editor: edit, run, and test in one place',
    points: [
      'System, user, and assistant message roles, editable inline with support for media attachments',
      'Variables via {{variable_name}} syntax: dynamic runtime inputs without re-opening',
      'Validation: at least one user message required before running',
      'Multimodal: image and audio output types can be generated and previewed',
    ],
    img: '/images/projects/workbench-editor.jpg',
    extraImg: '/images/projects/workbench-decision1-extra.webp',
    rounds: [
      {
        img: '/images/projects/workbench-iteration1-b.png',
        did: 'Tried keeping prompt, model configuration, and evaluation as different tabs, with output below (inspired by Galileo and PromptLayer). This approach assumed users would primarily iterate on prompts and variables after configuring the model, with evaluations happening at the end.',
        dropped: 'Outputs differ across models, and side-by-side comparison is essential, and this design restricted the use to one model.',
      },
      {
        img: '/images/projects/workbench-iteration1-a.png',
        did: 'Tried keeping the prompt and model configuration side by side, with output below and evaluations added afterward. This simplified the workflow for iterating on a single prompt and model.',
        dropped: 'The design restricted users to one model at a time. Since outputs vary across models and configurations, side-by-side comparison is a core part of prompt iteration, making this approach limiting.',
      },
    ],
    sub: [
      { t: 'Variables', b: 'Reusable variables let one prompt serve many inputs.', img: '/images/projects/workbench-variables-3.jpg' },
      { t: 'Media',     b: 'Attachments sit inline, matching multimodal conversations.', img: '/images/projects/workbench-media-2.jpg' },
      { t: 'Models',    b: 'Model and parameters live beside the prompt, not in a settings page.', img: '/images/projects/workbench-models.jpg' },
    ],
  },
  {
    kicker: 'Decision 02',
    title: 'Version history landing page: your prompt’s full arc at a glance',
    points: [
      'All / Commit filter: the log defaults to every version, with a toggle to narrow',
      '3-dot menu per version: Add/Edit tag, Edit Commit',
      'Default version always marked: no ambiguity about which version is live',
    ],
    img: '/images/projects/workbench-version-history.jpg',
    rounds: [
      {
        img: '/images/projects/workbench-iteration2-a.png',
        did: 'Listed every version in the log with its variable values and timestamp shown inline, so users could scan what changed without opening each entry.',
        dropped: 'The inline variable tags cluttered the log at a glance and competed with the commit message. That detail mattered only after a version was opened, not before.',
      },
      {
        img: '/images/projects/workbench-iteration2-b.png',
        did: 'Tried filtering the log down to only committed versions, hiding intermediate autosaves so the history stayed short and easy to scan.',
        dropped: 'Hiding autosaves meant users occasionally couldn’t recover a specific in-progress edit. We kept the full log and used tags to mark what was meaningful instead.',
      },
    ],
  },
  {
    kicker: 'Decision 03',
    title: 'Git-style commits: version control for people who don’t use Git',
    groups: [
      { label: 'Two save paths', items: [
        'Just Commit: saves the version to history without changing what’s live',
        'Commit & Add tag: saves and promotes the default version to production',
      ] },
      { label: 'Tag types', items: [
        'Production is what a live application fetches',
        'Staging marks a candidate being tested before promotion',
        'Default is what gets served when a caller doesn’t name one',
      ] },
    ],
    img: '/images/projects/workbench-3-versions.jpg',
  },
  {
    kicker: 'Decision 04',
    title: 'Side-by-side comparison: up to 3 versions at once',
    points: [
      'Users select up to 3 prompt versions and compare them in a single view',
      'Each column shows output tokens, time taken, and cost',
      'Sync: mirrors the base prompt structure across comparison columns',
    ],
    img: '/images/projects/workbench-3-versions-compare.jpg',
    rounds: [
      {
        img: '/images/projects/workbench-iteration4-a.png',
        did: 'Laid out each version as its own column with a single shared “Run prompt” action, so all versions executed together and outputs landed in matching rows below.',
        dropped: 'A single run action for all columns meant users couldn’t test one version in isolation without re-running the rest, which wasted time and API calls once past 2 versions.',
      },
    ],
  },
]

const PLATFORM = [
  { title: 'Datasets',      kind: 'Run any prompt against dataset rows to generate model outputs at scale.' },
  { title: 'Experiments',   kind: 'Compare prompt versions on the same data before promoting to production.' },
  { title: 'Evaluation',    kind: 'Score outputs with 70+ built-in metrics: accuracy, tone, hallucination, latency.' },
  { title: 'Simulation',    kind: 'Use prompts directly in agent simulations to test real-world scenario behaviour.' },
  { title: 'Observability', kind: 'Link a prompt to production traces and close the loop.' },
  { title: 'SDK & API',     kind: 'Fetch any versioned prompt programmatically, and deploy an update.' },
]

const IMPACT = [
  { v: '70%', l: 'of users adopted version history in the first week', t: 'Adoption' },
  { v: '50%', l: 'reduction in time spent recreating lost prompts',    t: 'Speed' },
  { v: '30%', l: 'improvement in prompt experimentation satisfaction', t: 'Satisfaction' },
  { v: '25%', l: 'increase in prompt quality scores via eval ratings', t: 'Quality' },
]

const LESSONS = [
  '“Git for prompts” is correct technically, but the mental model had to be rebuilt.',
  'The two-button commit was the simplest version that still gave engineers full control.',
  'Users started with “can I get my old version back?” Getting that answer to yes was what made them trust the rest.',
  'Platform integration was a multiplier.',
  'The Sync feature in comparison mode is a good example of balancing power-user precision with everyday usability.',
]

export default function WorkbenchCase() {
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

      <div className="cs-date">June 2025</div>

      <div className="cs-titlerow">
        <h2>Workbench: version control for prompt engineering</h2>
      </div>

      <Band id="overview" className="cs-hero" pad={false} ticks={false}>
        <div className="cs-tags">
          {TAGS.map(t => <span key={t} className="pill">{t}</span>)}
        </div>

        <p className="cs-lede">
          Turning an ad hoc, overwritten prompt workflow into a{' '}
          <span className="ink-link">structured, versioned, collaborative system</span> — so AI teams
          could experiment with prompts without losing what was working.
        </p>

        <div className="cta">
          <a href="https://docs.futureagi.com/docs/prompt" target="_blank" rel="noopener noreferrer" className="btn solid brk">
            See Prototype <kbd>↗</kbd>
          </a>
        </div>
      </Band>

      <div className="media">
        <LightboxImage src="/images/projects/workbench-cover-figma.webp" alt="Prompt Workbench interface" />
      </div>

      <MetricRows items={HEADLINE_STATS.map(s => ({ v: s.v, label: s.t, note: s.d }))} />

      <SnapshotTable heading="Case snapshot" rows={SNAPSHOT} />

      <Section id="context" kicker="01 · Context" title="Prompt engineering without guardrails" ticks={false}>
        <ul className="cs-points lg">
          {PROBLEM_STATEMENT.map(s => <li key={s}>{s}</li>)}
        </ul>
      </Section>

      <Section
        id="discovery"
        kicker="02 · Discovery and the competitive landscape"
        title="What user sessions revealed, and where four tools stopped"
        ticks={false}
      >
        <p>
          Through interviews with AI engineers and tech teams actively using the platform, four
          patterns stood out and shaped the design direction.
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

        <Box className="is-tint">
          <p>
            These four patterns locked in the three design pillars: <b>versioning</b>,{' '}
            <b>comparison</b>, and <b>evaluation</b>. Every screen that followed was in service of one
            of those three things.
          </p>
        </Box>

        <h3>Four tools stopping at the same wall</h3>
        <p>
          We mapped the four products with the closest surface overlap. Each does something right, but
          every one of them treats the prompt as a static artefact, not a living, versioned object
          that needs to be compared, evaluated, and connected to production.
        </p>

        <div className="cs-grid-2">
          {COMPETITORS.map(c => (
            <Box key={c.name} className="cs-box-comp">
              <LightboxImage src={c.shot} alt={`${c.name} interface`} />
              <div className="cs-box-comp-body">
                <div className="cs-box-comp-name mono">{c.name}</div>
                <div className="cs-box-comp-focus mono">{c.focus}</div>
                <div className="cs-box-label mono">What it does well</div>
                <p>{c.good}</p>
                <div className="cs-box-label mono" style={{ marginTop: 12 }}>The gap</div>
                <p>{c.gap}</p>
              </div>
            </Box>
          ))}
        </div>

        <Box className="is-accent">
          <div className="cs-box-label mono">What we did differently</div>
          <p>
            Every other tool treats the prompt as a static input to something else: a call to route, a
            trace to log, a score to report.{' '}
            <b>FutureAGI Workbench treats the prompt as the product.</b> Version it, commit it,
            compare up to 3 versions side by side, evaluate outputs against 70+ metrics, then connect
            directly to Datasets, Simulation, Observability, and the SDK, all{' '}
            <b>without ever leaving the same interface.</b>
          </p>
        </Box>
      </Section>

      <Section id="goals" kicker="03 · Design goals" title="Four principles to design toward" ticks={false}>
        <div className="cs-grid-2">
          {GOALS.map(g => (
            <Box key={g.n}>
              <span className="n mono">{g.n}</span>
              <h4>{g.t}</h4>
              <p>{g.b}</p>
            </Box>
          ))}
        </div>
      </Section>

      <Section
        id="iterations"
        kicker="04 · Iterations and design"
        title="Four decisions, one unified workspace"
        ticks={false}
      >
        <p>
          This is where the four rounds landed. Each decision maps to a pain point from research.
          Rather than a feature list, the design is a continuous workflow, from landing on a prompt,
          to editing, committing, comparing, and evaluating, with no dead ends.
        </p>

        {DECISIONS.map(d => (
          <div key={d.kicker}>
            <Box>
              <span className="n mono">{d.kicker}</span>
              <h4>{d.title}</h4>
              {d.points && (
                <ul className="cs-points">
                  {d.points.map(t => <li key={t}>{t}</li>)}
                </ul>
              )}
              {d.groups && d.groups.map(g => (
                <div key={g.label}>
                  <div className="cs-box-label mono" style={{ marginTop: 12, marginBottom: 8 }}>{g.label}</div>
                  <ul className="cs-points">
                    {g.items.map(t => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </Box>

            {d.rounds && (
              <>
                <div className="cs-round-label mono">Rounds we tried first</div>
                <div className={d.rounds.length > 1 ? 'cs-grid-2' : ''}>
                  {d.rounds.map(r => (
                    <Box key={r.img} className="cs-box-round">
                      <LightboxImage src={r.img} alt="Discarded iteration" />
                      <div className="cs-round-body">
                        <p><b>What we did:</b> {r.did}</p>
                        <p><b>Why we dropped it:</b> {r.dropped}</p>
                      </div>
                    </Box>
                  ))}
                </div>
                <div className="cs-round-label mono">Where it landed</div>
              </>
            )}

            <div className="cs-hero-img">
              <LightboxImage src={d.img} alt={d.title} />
            </div>

            {d.extraImg && (
              <div className="cs-hero-img">
                <LightboxImage src={d.extraImg} alt={`${d.title} — additional detail`} />
              </div>
            )}

            {d.sub && (
              <div className="cs-grid-3">
                {d.sub.map(sub => (
                  <Box key={sub.t} className="cs-box-media">
                    <LightboxImage src={sub.img} alt={sub.t} />
                    <figcaption>
                      <b>{sub.t}</b>
                      <span>{sub.b}</span>
                    </figcaption>
                  </Box>
                ))}
              </div>
            )}
          </div>
        ))}
      </Section>

      <Section
        id="platform"
        kicker="05 · Platform"
        title="Workbench as a platform primitive"
        ticks={false}
      >
        <p>
          The Workbench wasn’t designed as a standalone tool. Every prompt becomes a reusable asset
          that connects to the rest of the FutureAGI platform, so a prompt in Workbench can be used
          anywhere.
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

      <Section id="impact" kicker="06 · Impact" title="Beta results across ~150 users" ticks={false}>
        <MetricRows items={IMPACT.map(st => ({ v: st.v, label: st.t, note: st.l }))} />
      </Section>

      <Section id="reflection" kicker="07 · Reflection" title="What this taught me about abstraction" ticks={false}>
        {LESSONS.map(l => (
          <Box key={l} className="is-tint"><p>{l}</p></Box>
        ))}
      </Section>

      <div className="cs-prevnext">
        <Link href="/work" className="cs-pn brk htch">
          <span className="arrow">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6l6 6" />
            </svg>
          </span>
          <span><span className="dir">Previous</span><b>All work</b></span>
        </Link>
        <a
          href="https://www.figma.com/deck/0ocjWH0gT9aSC1RBTqyRY7/Agent-simulation-casestudy?node-id=1-175&t=Wchn9lFRrCzyOj8m-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1"
          target="_blank"
          rel="noopener noreferrer"
          className="cs-pn is-next brk htch"
        >
          <span><span className="dir">Next</span><b>Simulation for chat and voice agents</b></span>
          <span className="arrow">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l6 6l-6 6" />
            </svg>
          </span>
        </a>
      </div>

    </>
  )
}
