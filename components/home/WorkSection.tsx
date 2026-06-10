import Link from 'next/link'
import { projects } from '@/content/projects'
import ProjectCard from '@/components/home/ProjectCard'
import AnimateIn from '@/components/ui/AnimateIn'

export default function WorkSection() {
  return (
    <section id="work" style={{
      padding: '120px 32px 80px',
      maxWidth: 1180,
      margin: '0 auto',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 32,
        marginBottom: 32,
        flexWrap: 'wrap',
      }}>
        <div style={{ maxWidth: '32ch' }}>
          <h2 className="serif" style={{
            fontWeight: 400,
            fontSize: 'clamp(40px, 5vw, 68px)',
            lineHeight: 1.02,
            letterSpacing: '-0.025em',
          }}>
            Recent <em style={{ fontStyle: 'normal', color: 'var(--paint-b)' }}>work.</em>
          </h2>
        </div>
        <p style={{
          fontSize: 14,
          lineHeight: 1.55,
          color: 'var(--mute)',
          maxWidth: '32ch',
          textAlign: 'right',
        }}>
          A couple of projects from the last little while. Happy to share more on request.
        </p>
      </div>

      <div className="divider" />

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

      <div style={{ marginTop: 40, display: 'flex', justifyContent: 'center' }}>
        <Link href="/work" className="cta-pill">
          See more work
        </Link>
      </div>

      <style>{`
        .proj-card-wrap { height: 100%; }
        @media (max-width: 880px) {
          .work-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
