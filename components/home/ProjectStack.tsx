import ProjectCard from './ProjectCard'
import AnimateIn from '@/components/ui/AnimateIn'
import type { Project } from '@/lib/types'

export default function ProjectStack({ projects }: { projects: Project[] }) {
  return (
    <div className="project-stack">
      {projects.map((p, i) => (
        <AnimateIn key={p.slug} delay={i * 0.08}>
          <div className="stack-card">
            <ProjectCard project={p} index={i} />
          </div>
        </AnimateIn>
      ))}

      <style>{`
        .project-stack {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
      `}</style>
    </div>
  )
}
