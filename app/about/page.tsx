import type { Metadata } from 'next'
import Link from 'next/link'
import { timeline } from '@/content/timeline'

export const metadata: Metadata = {
  title:       'About — Sanjana Londhe',
  description: 'Product designer with five years of experience shipping at scale. Background, skills, and career path.',
}

const skills = {
  Tools:    ['Figma', 'Framer', 'Notion', 'Loom', 'Linear'],
  Methods:  ['User research', 'Systems design', 'Prototyping', 'Design critique', 'A/B testing'],
  Domains:  ['SaaS', 'Mobile', 'E-commerce', 'Design systems'],
}

const tag: React.CSSProperties = {
  fontSize:     12,
  color:        'var(--text-muted)',
  border:       '1px solid var(--border)',
  borderRadius: 6,
  padding:      '4px 12px',
}

export default function AboutPage() {
  return (
    <article style={{ maxWidth: 720, margin: '0 auto', padding: '48px 32px 120px' }}>

      {/* Breadcrumb */}
      <nav style={{ display: 'flex', gap: 8, fontSize: 12, color: 'var(--text-muted)', marginBottom: 40, alignItems: 'center' }}>
        <Link href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</Link>
        <span>›</span>
        <span>About Me</span>
      </nav>

      {/* Intro */}
      <header style={{ marginBottom: 48, paddingBottom: 48, borderBottom: '1px solid var(--border)' }}>
        <p style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 14 }}>About Me</p>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.15, marginBottom: 20 }}>
          The person behind the work.
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 14 }}>
          I&rsquo;m a product designer based in Mumbai with five years of experience shipping across SaaS, mobile, and design systems. I care about craft — but I care more about whether the thing I&rsquo;m building actually works for the person using it.
        </p>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.75 }}>
          Before design, I studied visual communication. I came to product design through a fascination with how people make decisions — and a mild obsession with interfaces that get out of the way.
        </p>
      </header>

      {/* Skillset */}
      <section style={{ padding: '32px 0', borderBottom: '1px solid var(--border)' }}>
        <h2 style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.015em', marginBottom: 28 }}>Skillset</h2>
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '0 24px', marginBottom: 16, alignItems: 'start' }}>
            <p style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', paddingTop: 5 }}>
              {category}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {items.map(s => <span key={s} style={tag}>{s}</span>)}
            </div>
          </div>
        ))}
      </section>

      {/* Career Timeline */}
      <section style={{ padding: '32px 0', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.015em' }}>Career Path</h2>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'none', border: '1px solid var(--border)', borderRadius: 6, padding: '5px 12px' }}
          >
            Download résumé ↗
          </a>
        </div>
        {timeline.map((entry, i) => (
          <div
            key={i}
            style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '0 24px', padding: '20px 0', borderTop: '1px solid var(--border)' }}
          >
            <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5, paddingTop: 2 }}>{entry.dateRange}</p>
            <div>
              <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 2 }}>{entry.role}</p>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>{entry.company}</p>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{entry.description}</p>
            </div>
          </div>
        ))}
        <div style={{ borderTop: '1px solid var(--border)' }} />
      </section>

      {/* Interests teaser */}
      <section style={{ padding: '32px 0' }}>
        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 10, padding: '28px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>Outside of work</p>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Travel, books, cats, and fun stuff.</p>
          </div>
          <Link
            href="/interests"
            style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', textDecoration: 'none', border: '1px solid var(--border)', borderRadius: 6, padding: '7px 14px', background: 'var(--bg)' }}
          >
            Explore →
          </Link>
        </div>
      </section>
    </article>
  )
}
