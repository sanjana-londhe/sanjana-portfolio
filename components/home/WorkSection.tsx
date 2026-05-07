import { projects } from '@/content/projects'
import AnimateIn from '@/components/ui/AnimateIn'
import ProjectCard from '@/components/home/ProjectCard'

export default function WorkSection() {
  return (
    <section
      id="work"
      style={{
        padding:      '88px 48px',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56 }}>
          <h2 style={{ fontSize: 28, fontWeight: 400, letterSpacing: '-0.02em' }}>
            Selected Work
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {projects.map((project, i) => (
            <AnimateIn key={project.slug} delay={i * 0.08}>
              <ProjectCard project={project} priority={i === 0} />
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
