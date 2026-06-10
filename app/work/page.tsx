import type { Metadata } from 'next'
import { projects } from '@/content/projects'
import ProjectCard from '@/components/home/ProjectCard'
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

      <WeekendBuilds heading="Other" highlight="work." subtext="Smaller builds and experiments." />

      <style>{`
        .proj-card-wrap { height: 100%; }
        @media (max-width: 880px) {
          .work-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </article>
  )
}
