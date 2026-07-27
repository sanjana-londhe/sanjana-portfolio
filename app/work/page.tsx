import type { Metadata } from 'next'
import { projects } from '@/content/projects'
import { oldWork } from '@/content/oldWork'
import OldWorkCard from '@/components/home/OldWorkCard'
import ProjectCard from '@/components/home/ProjectCard'
import Mark from '@/components/ui/Mark'
import UICarousel from '@/components/ui/UICarousel'

export const metadata: Metadata = {
  title: 'Work — Sanjana Londhe',
  description: 'Case studies and projects.',
}

export default function WorkPage() {
  return (
    <article>
      <div style={{ padding: '60px 32px 0', maxWidth: 1180, margin: '0 auto' }}>
        <h1 className="serif" style={{
          fontWeight: 700,
          fontSize: 'clamp(28px, 3.4vw, 46px)',
          lineHeight: 1.05,
          letterSpacing: '-0.025em',
        }}>
          Recent work.
        </h1>
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        maxWidth: 1180,
        margin: '0 auto',
        padding: '40px 32px 24px',
      }}>
        {projects.map((p, i) => (
          <div key={p.slug} className="work-card-wrap">
            <ProjectCard project={p} index={i} />
          </div>
        ))}
      </div>

      <section style={{
        padding: '40px 32px 80px',
        maxWidth: 1180, margin: '0 auto',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 32,
          marginBottom: 56,
          flexWrap: 'wrap',
        }}>
          <div style={{ maxWidth: '34ch' }}>
            <h2 className="serif" style={{
              fontWeight: 700,
              fontSize: 'clamp(28px, 3.4vw, 46px)',
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
            }}>
              Old <Mark color="var(--paint-o)" rotate={1}><span style={{ color: 'var(--paper)' }}>work.</span></Mark>
            </h2>
          </div>
          <p className="section-subtext" style={{
            fontSize: 14,
            lineHeight: 1.55,
            color: 'var(--mute)',
            maxWidth: '34ch',
            textAlign: 'right',
          }}>
            Earlier projects and side gigs.
          </p>
        </div>

        <div className="old-work-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 24,
        }}>
          {oldWork.map((item, i) => (
            <OldWorkCard key={item.title + i} item={item} />
          ))}
        </div>
      </section>

      <UICarousel />

      <style>{`
        .work-card-wrap { height: 460px; }
        @media (max-width: 880px) {
          .old-work-grid { grid-template-columns: 1fr !important; }
          .section-subtext { text-align: left !important; }
        }
        @media (max-width: 760px) {
          .work-card-wrap { height: auto; }
        }
      `}</style>
    </article>
  )
}
