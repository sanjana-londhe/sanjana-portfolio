import type { Metadata } from 'next'
import { projects } from '@/content/projects'
import { oldWork } from '@/content/oldWork'
import FeaturedWorkCard from '@/components/home/FeaturedWorkCard'
import OldWorkRow from '@/components/home/OldWorkRow'
import UICarousel from '@/components/ui/UICarousel'

export const metadata: Metadata = {
  title: 'Work — Sanjana Londhe',
  description: 'Case studies and projects.',
}

const FEATURED = ['workbench', 'agent-simulation', 'orin']

export default function WorkPage() {
  const featured = FEATURED.map(slug => projects.find(p => p.slug === slug)).filter(Boolean) as typeof projects

  return (
    <>
      <section style={{ padding: '56px 32px 0', maxWidth: 1180, margin: '0 auto' }}>
        <div className="split">
          <div className="label">Featured work<span className="sub">2025 — 2026</span></div>
          <div>
            {featured.map((p, i) => (
              <div key={p.slug} className="proj" style={{ marginTop: i === 0 ? 40 : 56 }}>
                <FeaturedWorkCard project={p} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 32px', maxWidth: 1180, margin: '0 auto' }}>
        <div className="split">
          <div className="label">Old work<span className="sub">Earlier projects and side gigs.</span></div>
          <div className="old-list">
            {oldWork.map((item, i) => (
              <OldWorkRow key={item.title + i} item={item} />
            ))}
          </div>
        </div>
      </section>

      <UICarousel />

      <style>{`
        .split { display: grid; grid-template-columns: 190px 1fr; gap: 40px; align-items: start; }
        .split > div { min-width: 0; }
        .split .label { font-size: 17px; color: var(--ink); }
        .split .label .sub { display: block; margin-top: 4px; color: var(--mute); font-size: 16px; }
        .old-list { display: flex; flex-direction: column; }
        .old-list > a:first-child { border-top: 1px solid var(--line-2); }
        @media (max-width: 760px) {
          .split { grid-template-columns: 1fr; gap: 18px; }
        }
      `}</style>
    </>
  )
}
