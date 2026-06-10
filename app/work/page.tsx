import type { Metadata } from 'next'
import { projects } from '@/content/projects'
import { oldWork } from '@/content/oldWork'
import ProjectCard from '@/components/home/ProjectCard'
import OldWorkCard from '@/components/home/OldWorkCard'
import AnimateIn from '@/components/ui/AnimateIn'
import WeekendBuilds from '@/components/home/WeekendBuilds'

export const metadata: Metadata = {
  title: 'Work — Sanjana Londhe',
  description: 'Case studies and projects.',
}

export default function WorkPage() {
  return (
    <article>
      <section style={{
        padding: '60px 32px 24px',
        maxWidth: 1180, margin: '0 auto',
      }}>
        <h1 className="serif" style={{
          fontWeight: 400,
          fontSize: 'clamp(48px, 6.4vw, 84px)',
          lineHeight: 1.02,
          letterSpacing: '-0.025em',
          maxWidth: '22ch',
        }}>
          Recent <em style={{ fontStyle: 'normal', color: 'var(--paint-b)' }}>work.</em>
        </h1>
        <p style={{
          marginTop: 24,
          fontSize: 17, lineHeight: 1.6,
          color: 'var(--mute)',
          maxWidth: '52ch',
        }}>
          A collection of case studies from the last little while. Happy to share more on request.
        </p>
      </section>

      <section style={{
        padding: '40px 32px 80px',
        maxWidth: 1180, margin: '0 auto',
      }}>
        <div className="divider" style={{ marginBottom: 24 }} />

        <div className="work-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
        }}>
          {projects.map((p, i) => (
            <AnimateIn key={p.slug} delay={i * 0.08} direction={i % 2 === 0 ? 'left' : 'right'} className="proj-card-wrap">
              <ProjectCard project={p} index={i} />
            </AnimateIn>
          ))}
        </div>
      </section>

      <section style={{
        padding: '40px 32px 80px',
        maxWidth: 1180, margin: '0 auto',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 32,
          marginBottom: 28,
          flexWrap: 'wrap',
        }}>
          <div style={{ maxWidth: '34ch' }}>
            <h2 className="serif" style={{
              fontWeight: 400,
              fontSize: 'clamp(32px, 4vw, 52px)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}>
              Old <em style={{ fontStyle: 'normal', color: 'var(--paint-r)' }}>work.</em>
            </h2>
          </div>
          <p style={{
            fontSize: 14,
            lineHeight: 1.55,
            color: 'var(--mute)',
            maxWidth: '34ch',
            textAlign: 'right',
          }}>
            Earlier projects and side gigs.
          </p>
        </div>

        <div className="divider" style={{ marginBottom: 24 }} />

        <div className="old-work-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 24,
        }}>
          {oldWork.map((item, i) => (
            <AnimateIn key={item.title + i} delay={i * 0.08} direction={i % 2 === 0 ? 'left' : 'right'}>
              <OldWorkCard item={item} />
            </AnimateIn>
          ))}
        </div>
      </section>

      <WeekendBuilds heading="Experimenting with" highlight="AI." subtext="Smaller builds and experiments." />

      <style>{`
        .proj-card-wrap { height: 100%; }
        @media (max-width: 880px) {
          .work-grid { grid-template-columns: 1fr !important; }
          .old-work-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </article>
  )
}
