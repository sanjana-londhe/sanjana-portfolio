import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { projects } from '@/content/projects'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)
  if (!project) return {}
  return {
    title:       `${project.title} — Sanjana Londhe`,
    description: project.caseStudy.hero.summary,
  }
}

const row: React.CSSProperties = {
  padding:   '32px 0',
  borderTop: '1px solid var(--border)',
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)
  if (!project) notFound()

  const { caseStudy: cs } = project
  const next = cs.next ? projects.find(p => p.slug === cs.next) : null

  return (
    <article style={{ maxWidth: 720, margin: '0 auto', padding: '48px 32px 120px' }}>

      {/* Breadcrumb */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-muted)', marginBottom: 40 }}>
        <Link href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</Link>
        <span>›</span>
        <Link href="/#work" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Work</Link>
        <span>›</span>
        <span>{project.title}</span>
      </nav>

      {/* Hero */}
      <header style={{ marginBottom: 48, paddingBottom: 48, borderBottom: '1px solid var(--border)' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 14 }}>
          Case Study
        </p>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.15, marginBottom: 16 }}>
          {project.title}
        </h1>
        <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 32 }}>
          {cs.hero.summary}
        </p>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          {[
            { label: 'Role',     value: cs.hero.role },
            { label: 'Timeline', value: cs.hero.timeline },
            { label: 'Platform', value: cs.hero.platform },
          ].map(({ label, value }) => (
            <div key={label}>
              <p style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 4 }}>{label}</p>
              <p style={{ fontSize: 14, fontWeight: 500 }}>{value}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Context */}
      <section style={row}>
        <h2 style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.015em', marginBottom: 14 }}>Context</h2>
        <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.8 }}>{cs.context}</p>
      </section>

      {/* Process */}
      <section style={row}>
        <h2 style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.015em', marginBottom: 24 }}>Process</h2>
        {cs.process.map((s, i) => (
          <div key={i} style={{ marginBottom: 28 }}>
            {s.heading && <h3 style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', marginBottom: 8 }}>{s.heading}</h3>}
            <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.8 }}>{s.body}</p>
          </div>
        ))}
      </section>

      {/* Solution */}
      <section style={row}>
        <h2 style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.015em', marginBottom: 24 }}>Solution</h2>
        {cs.solution.map((s, i) => (
          <div key={i} style={{ marginBottom: 28 }}>
            {s.heading && <h3 style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', marginBottom: 8 }}>{s.heading}</h3>}
            <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.8 }}>{s.body}</p>
          </div>
        ))}
      </section>

      {/* Impact */}
      <section style={row}>
        <h2 style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.015em', marginBottom: 14 }}>Impact</h2>
        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderLeft: '3px solid var(--black)', borderRadius: 8, padding: '16px 20px' }}>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{cs.impact}</p>
        </div>
      </section>

      {/* Prev / Next */}
      <div style={{ display: 'flex', justifyContent: next ? 'space-between' : 'flex-start', marginTop: 64, paddingTop: 32, borderTop: '1px solid var(--border)' }}>
        <Link href="/#work" style={{ textDecoration: 'none' }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>← Back</span>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>All work</span>
        </Link>
        {next && (
          <Link href={`/work/${next.slug}`} style={{ textDecoration: 'none', textAlign: 'right' }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Next →</span>
            <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{next.title}</span>
          </Link>
        )}
      </div>
    </article>
  )
}
