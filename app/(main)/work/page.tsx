import type { Metadata } from 'next'
import { ALL_WORK } from '@/components/home/WorkFeed'
import { Band, Eyebrow, Feature, Rows, StatPair } from '../parts'

export const metadata: Metadata = {
  title: 'Work — Sanjana Londhe',
  description: 'Case studies and projects.',
}

const GROUPS = [
  { id: 'ai',       cat: 'AI tool, Saas' as const,          title: 'AI tooling & SaaS',  kicker: 'Evaluation, simulation and prompt infrastructure' },
  { id: 'consumer', cat: 'B2C, Consumer Products' as const, title: 'Consumer products',  kicker: 'Side projects, designed and built solo' },
  { id: 'old',      cat: 'Old work' as const,               title: 'Earlier work',       kicker: 'Fintech, creator SaaS and consumer media' },
]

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

      <Feature
        kicker="Prompt infrastructure · FutureAGI"
        title="Workbench"
        body={[
          'Version control for prompt engineering — a library, a readable history, and a diff view that surfaces only what changed between two versions.',
          'Became the surface ML engineering used to review prompts before promoting them to production.',
        ]}
        href="/work/workbench"
        img="/images/projects/workbench-cover-figma.svg"
      />

      <Feature
        kicker="Evaluation · FutureAGI"
        title="Simulation for chat and voice agents"
        body={[
          'Generated scenarios that exercise an agent against realistic personas, so conversational failure modes surface before launch rather than in production.',
          'Cut pre-production validation time by roughly half and doubled pre-launch issue detection.',
        ]}
        href="https://www.figma.com/deck/0ocjWH0gT9aSC1RBTqyRY7/Agent-simulation-casestudy?node-id=1-175&t=Wchn9lFRrCzyOj8m-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1"
        img="/images/projects/simulation-cover-figma.svg"
        flip
      />

      <StatPair
        items={[
          { value: '7',  note: 'Projects across evaluation tooling, fintech, creator SaaS and consumer apps' },
          { value: '2×', note: 'Faster prompt iteration after Workbench shipped' },
        ]}
      />

      {GROUPS.map(g => {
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
            <Rows rows={items.map(w => ({
              title: w.title, kind: w.kind, meta: w.cat, right: w.year,
              href: w.href?.startsWith('/work/') ? `${w.href}` : w.href,
            }))} />
          </div>
        )
      })}
    </>
  )
}
