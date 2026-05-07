import type { Metadata } from 'next'
import Link from 'next/link'
import { timeline } from '@/content/timeline'

export const metadata: Metadata = {
  title:       'About — Sanjana Londhe',
  description: 'Product designer with 3+ years of experience across AI, fintech, creator economy, and D2C. Currently Product Designer II at FutureAGI.',
}

const skills = {
  Tools:    ['Figma', 'Framer', 'Notion', 'Maze', 'Loom'],
  Methods:  ['User research', 'Design systems', 'Prototyping', 'Gamification', 'Cross-functional collaboration'],
  Domains:  ['AI products', 'Fintech', 'Creator economy', 'D2C / beauty tech', 'SaaS'],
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
          Sanjana Londhe
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 14 }}>
          I&rsquo;m a product designer currently working as Product Designer II at <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>FutureAGI</strong> in Bengaluru. I&rsquo;ve spent the last few years designing across AI, fintech, creator economy, and D2C — always chasing the same thing: experiences that are clear, useful, and human.
        </p>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 14 }}>
          Before FutureAGI, I was at <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>FlyFin AI</strong> where I led research-driven feature strategy and launched a membership model that drove 17% growth. At <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Rigi</strong> I built live engagement tools and established their design system from scratch. And at <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>The Good Glamm Group</strong> I shipped product across a multi-brand D2C ecosystem.
        </p>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.75 }}>
          I also spent nearly two years as a Designer in Residence at <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>10kdesigners</strong>, mentoring early-career designers and contributing to one of India&rsquo;s most active design communities.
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
          <h2 style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.015em' }}>Experience</h2>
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
            style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '0 24px', padding: '20px 0', borderTop: '1px solid var(--border)' }}
          >
            <div>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>{entry.dateRange}</p>
            </div>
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
