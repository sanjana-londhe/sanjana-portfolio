import type { Metadata } from 'next'
import { ALL_WORK } from '@/components/home/WorkFeed'
import { Band, Eyebrow, Feature, StatPair } from '../parts'

export const metadata: Metadata = {
  title: 'Work — Sanjana Londhe',
  description: 'Case studies and projects.',
}

const GROUPS = [
  { id: 'ai',       cat: 'AI tool, Saas' as const,          title: 'AI tooling & SaaS',  kicker: 'Evaluation, simulation and prompt infrastructure' },
  { id: 'consumer', cat: 'B2C, Consumer Products' as const, title: 'Consumer products',  kicker: 'Side projects, designed and built solo' },
  { id: 'old',      cat: 'Old work' as const,               title: 'Earlier work',       kicker: 'Fintech, creator SaaS and consumer media' },
]

const WIDE_THUMBS = new Set(['The Good Creator Co.', 'FlyFin Membership', 'SW Premier League'])

const COPY: Record<string, { kicker: string; body: string[]; linkLabel?: string }> = {
  'Workbench': {
    kicker: 'Prompt infrastructure · FutureAGI',
    body: [
      'Version control for prompt engineering — a library, a readable history, and a diff view that surfaces only what changed between two versions.',
      'Became the surface ML engineering used to review prompts before promoting them to production.',
    ],
  },
  'Simulation': {
    kicker: 'Evaluation · FutureAGI',
    body: [
      'Generated scenarios that exercise an agent against realistic personas, so conversational failure modes surface before launch rather than in production.',
      'Cut pre-production validation time by roughly half and doubled pre-launch issue detection.',
    ],
  },
  'Orin': {
    kicker: 'Side project',
    body: [
      'A quiet productivity surface for the in-between work: capture, plan, and close the loop on the small tasks that never made it onto the big roadmap.',
      'Designed, built, and shipped solo as a live working product.',
    ],
    linkLabel: 'Open the live app',
  },
  'Nook': {
    kicker: 'Side project · Still iterating',
    body: [
      'A daily canvas for the small things — photos, moods, music, stickers. A blank day, every day.',
      'Currently in active development.',
    ],
  },
  'FlyFin Membership': {
    kicker: 'Fintech · FlyFin AI',
    body: [
      'Membership and upgrade experience for a US tax-filing app.',
    ],
    linkLabel: 'View prototype',
  },
  'The Good Creator Co.': {
    kicker: 'SaaS Platform · The Good Glamm Group',
    body: [
      'A SaaS platform for creator brand deals and campaign management.',
    ],
    linkLabel: 'View prototype',
  },
  'SW Premier League': {
    kicker: 'Prediction Game · ScoopWhoop',
    body: [
      'A prediction game built for ScoopWhoop’s audience.',
    ],
    linkLabel: 'View prototype',
  },
}

export default function IterationWork() {
  return (
    <>
      <Band className="mast" pad={false}>
        <h2><span className="hl">Selected work</span></h2>
        <p>
          Seven projects across AI tooling, consumer products and earlier product work. Case studies
          open in full; side projects link out to the live thing.
        </p>
      </Band>

      {GROUPS.map((g, gi) => {
        const items = ALL_WORK.filter(w => w.cat === g.cat)
        if (!items.length) return null
        return (
          <div key={g.id} id={g.id}>
            <div className="band-head">
              <div>
                <Eyebrow>{g.kicker}</Eyebrow>
                <h2>{g.title}</h2>
              </div>
              <span className="count mono">{items.length} projects</span>
            </div>
            {items.map(w => {
              const c = COPY[w.title]
              return (
                <Feature
                  key={w.title}
                  kicker={c?.kicker ?? w.kind}
                  title={w.title}
                  body={c?.body ?? []}
                  href={w.href}
                  img={w.img}
                  linkLabel={c?.linkLabel}
                  mediaRatio={WIDE_THUMBS.has(w.title) ? '16:9' : undefined}
                />
              )
            })}
            {gi === 0 && (
              <StatPair
                items={[
                  { value: '7',  note: 'Projects across evaluation tooling, fintech, creator SaaS and consumer apps' },
                  { value: '2×', note: 'Faster prompt iteration after Workbench shipped' },
                ]}
              />
            )}
          </div>
        )
      })}
    </>
  )
}
