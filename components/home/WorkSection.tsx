import Link from 'next/link'
import { projects } from '@/content/projects'
import ProjectStack from '@/components/home/ProjectStack'
import AnimateIn from '@/components/ui/AnimateIn'

export default function WorkSection() {
  return (
    <section id="work" style={{ padding: '80px 32px 120px', maxWidth: 1180, margin: '0 auto' }}>
      <AnimateIn>
        <div style={{ maxWidth: '46ch', marginBottom: 48 }}>
          <h2 className="serif" style={{
            fontWeight: 700,
            fontSize: 'clamp(28px, 3.4vw, 46px)',
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
            marginBottom: 14,
          }}>
            Real projects. Shipped and live.
          </h2>
          <p style={{
            fontSize: 16,
            lineHeight: 1.6,
            color: 'var(--mute)',
            maxWidth: '46ch',
          }}>
            A collection of recent projects where clarity, strong design, and real results come together.
          </p>
        </div>
      </AnimateIn>

      <ProjectStack projects={projects} />

      <AnimateIn>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 48 }}>
          <Link href="/work" className="cta-pill secondary">
            See all work
          </Link>
        </div>
      </AnimateIn>
    </section>
  )
}
