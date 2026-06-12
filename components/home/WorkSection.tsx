import Link from 'next/link'
import { projects } from '@/content/projects'
import ProjectCard from '@/components/home/ProjectCard'
import AnimateIn from '@/components/ui/AnimateIn'
import Mark from '@/components/ui/Mark'
import { RulerTicks, Pencil } from '@/components/ui/Stationery'

export default function WorkSection() {
  return (
    <section id="work" style={{
      position: 'relative',
      padding: '120px 32px 80px',
      maxWidth: 1180,
      margin: '0 auto',
    }}>
      <RulerTicks />
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 32,
        marginBottom: 56,
        flexWrap: 'wrap',
      }}>
        <div style={{ maxWidth: '32ch' }}>
          <h2 className="serif" style={{
            fontWeight: 400,
            fontSize: 'clamp(32px, 4.2vw, 58px)',
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
          }}>
            Recent <Mark color="var(--paint-b)" rotate={-1.5}><span style={{ color: 'var(--paper)' }}>work.</span></Mark>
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

      <div style={{ marginTop: 48, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <Pencil rotate={-10} color="var(--paint-g)" />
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
