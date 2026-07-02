import { Project } from '@/lib/types'

export const projects: Project[] = [
  {
    slug: 'agent-simulation',
    externalLink: 'https://www.figma.com/proto/t9nTxfQXrWF9OhKFj6hsSw/Casestudy?node-id=323-4236&p=f&t=q28oNCePdbHQNOPA-1&scaling=scale-down&content-scaling=fixed&page-id=323%3A4131&starting-point-node-id=323%3A4236',
    title: 'Simulation for Chat and Voice Agents',
    subtext: 'Simulate real-world conversations to uncover failures before deployment.',
    businessImpact: [
      'Reduced testing effort by 60–70% through automated scenario generation.',
      'Cut pre-production validation time by 50%.',
      'Improved issue detection before launch by 2×, enabling faster iterations.',
    ],
    impact: 'Shipped to evaluation teams',
    thumbnail: '/images/agent-simulation-hero.jpg',
    thumbnailAlt: 'Agent simulation interface',
    thumbnailVideoOverlay: '/videos/agent-simulation-hero.mp4',
    tags: ['FutureAGI', 'Voice & Chat', 'Evaluation'],
    caseStudy: {
      hero: {
        summary:
          'A simulation surface for running, scoring, and replaying voice and chat agent behaviour, designed so an evaluator can move from a single failing run to a generalised hypothesis in one session, not a week.',
        role: 'Product Designer',
        timeline: '[verify: e.g. 4 months]',
        platform: 'Web',
      },
      context:
        'Agent evaluation inside the team had been living in notebooks, spreadsheets, and a thin internal admin. People could run a scenario, but they could not see what the agent had actually done (the tool calls, the reasoning, the side-effects) without context-switching across three surfaces. The cost was hidden: evaluators were spending most of their time stitching evidence together rather than forming hypotheses about why an agent failed. Leadership wanted a real product surface for this work before the team grew further.',
      process: [
        {
          heading: 'Research',
          body: 'Sat with four evaluators across two weeks, watching them work through real regressions on the existing surface. Wrote up the daily loop as a flow diagram and identified the three places where it broke down: finding the right run, reconstructing what happened inside it, and comparing two runs side by side. Those three problems framed the rest of the project.',
        },
        {
          heading: 'Ideation',
          body: 'Sketched four directions, from a thin observability layer on top of the existing notebook flow to a full IDE-style workspace. Workshopped them with engineering. Converged on a middle path: a runs index as the entry point, a single-run detail view that reconstructed the agent\'s actual trace, and a diff view that read two runs against each other in one screen.',
        },
        {
          heading: 'Iteration',
          body: 'Prototyped the runs detail view first because that was where most of the time was being lost. Tested three versions of the trace timeline with evaluators: collapsed turns, expanded turns, and a hybrid with progressive disclosure. The hybrid won. Iterated on the diff view next, including a "what changed" summary at the top that became the most quoted feature in feedback.',
        },
      ],
      solution: [
        {
          heading: 'Final design',
          body: 'A runs index that defaults to the failure modes you care about; a single-run page that reads top-to-bottom like a story (input → trace → output → scoring), with side-quest details hidden behind disclosure; and a diff mode that surfaces only the deltas between two runs. The surface is opinionated about what evaluators actually need to see first, which let it stay narrow despite the underlying complexity.',
        },
      ],
      impact:
        'The simulation surface became the entry point for evaluation work, replacing the notebooks-and-spreadsheets loop the team had been using. Evaluators reported moving from a single failing run to a working hypothesis in the same sitting, where it had previously taken several sessions.',
      next: 'prompt-management',
    },
  },
  {
    slug: 'prompt-management',
    externalLink: 'https://docs.futureagi.com/docs/prompt',
    title: 'An AI Workbench for Production Teams',
    subtext: 'Bringing structure and visibility to the prompts powering production AI systems.',
    businessImpact: [
      '2× faster prompt iterations.',
      'Better cross-functional collaboration.',
      'Centralized prompt management and reuse across the platform.',
    ],
    impact: 'Adopted by ML engineering',
    thumbnail: '/images/projects/prompt-workbench.png',
    thumbnailAlt: 'Prompt workbench interface',
    tags: ['FutureAGI', 'Workflows', 'Internal tooling'],
    caseStudy: {
      hero: {
        summary:
          'A surface for storing, versioning, and comparing the prompts that quietly drive AI workflows in production, designed so a single engineer can ship a change to a prompt with the same confidence they\'d ship a change to code.',
        role: 'Product Designer',
        timeline: '[verify: e.g. 3 months]',
        platform: 'Web',
      },
      context:
        'Prompts were living in code repos, shared Notion pages, and the chat-history of whoever last edited them. There was no single source of truth, no version history a person could read at a glance, no way to compare two prompts side by side. When a workflow regressed, the team spent a day-plus reconstructing which prompt had changed and why. The brief was less about a new surface and more about pulling a sprawling artefact back into one place.',
      process: [
        {
          heading: 'Audit',
          body: 'Mapped every place a prompt was currently authored, stored, and consumed. Found three primary surfaces and seven secondary ones. About a third of the prompts in production had no traceable author. That audit became the argument for why a unified surface would not just be a fancier dashboard. It would close a real gap.',
        },
        {
          heading: 'Architecture',
          body: 'Wrote the information architecture as a single sentence first: "every prompt has a home, a history, and a diff." That framing, present-tense and personal, drove the entire navigation. The library view, the prompt detail page, and the version comparison view all flowed from those three nouns.',
        },
        {
          heading: 'Iteration',
          body: 'Built and shipped the prompt detail page first as a standalone surface, before the rest of the product existed. Iterated on it for three weeks based on what people actually opened first. The library and version comparison were sequenced around the patterns we learned there.',
        },
      ],
      solution: [
        {
          heading: 'Final design',
          body: 'A library that defaults to the prompts you authored or recently touched; a detail page that reads top-to-bottom (purpose → current version → consumers → history); and a comparison view that surfaces only what changed between two versions. The surface is opinionated about treating prompts as code-shaped artefacts (diff-able, review-able, and ownable) without forcing the team to adopt a heavy code workflow.',
        },
      ],
      impact:
        'The system became the place ML engineering authored and reviewed prompts before promoting them to production. Time-to-resolve for a prompt-driven regression dropped meaningfully because the diff view made the relevant change visible without anyone having to reconstruct it manually.',
      next: 'agent-simulation',
    },
  },
  {
    slug: 'orin',
    externalLink: 'https://orin-hazel.vercel.app',
    title: 'Orin',
    subtext: 'A quiet productivity surface for the in-between work: capture, plan, and close the loop on the small tasks that never made it onto the big roadmap.',
    businessImpact: [
      'Captures and plans the in-between tasks that never made it onto the big roadmap.',
      'Designed, built, and shipped solo as a live working product.',
      'Used daily to run my own task and project workflow.',
    ],
    impact: 'Shipped as a side project',
    thumbnail: '/images/orin-hero.jpg',
    thumbnailAlt: 'Orin productivity app interface',
    thumbnailVideoOverlay: '/videos/orin/orin-demo.mp4',
    tags: ['Built with Claude Code', 'Productivity'],
  },
  {
    slug: 'observability',
    title: 'Observability',
    subtext: 'Production tracing and monitoring for AI systems — when your AI fails, you can read exactly what it did.',
    businessImpact: [
      '30+ framework integrations, one line to instrument.',
      '5-minute path from zero to first trace in the dashboard.',
      '70+ eval metrics runnable directly on traced production spans.',
    ],
    impact: 'Shipped as a core platform primitive',
    thumbnail: '',
    thumbnailAlt: 'FutureAGI Observe — trace explorer interface',
    tags: ['FutureAGI', 'AI Platform', 'Observability'],
  },
  {
    slug: 'nook',
    wip: true,
    title: 'Nook',
    subtext: 'A daily canvas for the small things — photos, moods, music, stickers. A blank day, every day.',
    businessImpact: [
      'A blank daily canvas for photos, moods, music, and stickers.',
      'A new, low-pressure surface to fill in differently every day.',
      'Currently in active development.',
    ],
    impact: 'Side project · still iterating',
    thumbnail: '/images/projects/nook-preview.svg',
    thumbnailAlt: 'Nook daily canvas preview',
    tags: ['Built with Claude Code', 'Daily canvas'],
  },
]
