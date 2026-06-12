import Link from 'next/link'
import Image from 'next/image'
import type { Project } from '@/lib/types'

const GRADIENTS = [
  'linear-gradient(135deg, #D4DCE2 0%, #B7C3CC 100%)',
  'linear-gradient(135deg, #E2D9C2 0%, #C9BFA1 100%)',
  'linear-gradient(135deg, #DCD2D0 0%, #C0B0AD 100%)',
  'linear-gradient(135deg, #CCC8B2 0%, #A8A48A 100%)',
]

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const gradient = GRADIENTS[index % GRADIENTS.length]
  const initial = project.title.charAt(0).toUpperCase()

  const inner = (
    <>
      <div style={{
        aspectRatio: '16 / 10',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid var(--line-2)',
        display: 'grid',
        placeItems: 'center',
        background: project.thumbnail ? 'var(--canvas)' : gradient,
      }}>
        {project.thumbnail ? (
          <>
            <Image
              src={project.thumbnail}
              alt={project.thumbnailAlt ?? project.title}
              fill
              style={{ objectFit: 'cover', filter: project.wip ? 'grayscale(0.3) brightness(0.85)' : 'none' }}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <span className="proj-overlay mono">
              {project.wip ? 'Still working on it ✦' : 'View case study'}
            </span>
          </>
        ) : (
          <span className="serif" style={{ fontSize: 120, lineHeight: 1, color: 'rgba(20,20,15,.65)', fontStyle: 'normal' }}>
            {initial}
          </span>
        )}
        {project.wip && (
          <span className="mono" style={{
            position: 'absolute', top: 14, right: 14,
            fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase',
            background: 'rgba(20,20,15,.7)', color: '#fff',
            padding: '3px 8px', zIndex: 3,
          }}>
            WIP
          </span>
        )}
        <span aria-hidden style={{
          position: 'absolute', bottom: 14, right: 14,
          width: 14, height: 14,
          borderRight: `1px solid ${project.thumbnail ? 'rgba(255,255,255,.5)' : 'rgba(20,20,15,.45)'}`,
          borderBottom: `1px solid ${project.thumbnail ? 'rgba(255,255,255,.5)' : 'rgba(20,20,15,.45)'}`,
          zIndex: 1,
        }} />
      </div>

      <div style={{ padding: '30px 28px 32px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 className="serif" style={{ fontWeight: 400, fontSize: 'clamp(24px, 5.5vw, 30px)', lineHeight: 1.15, letterSpacing: '-0.02em', color: 'var(--ink)', marginBottom: 12 }}>
          {project.title}
        </h3>
        {project.businessImpact ? (
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24, padding: 0, listStyle: 'none' }}>
            {project.businessImpact.map((point, i) => (
              <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'baseline', fontSize: 14, lineHeight: 1.55, color: 'var(--ink-2)', maxWidth: '44ch' }}>
                <span style={{ color: 'var(--paint-g)', flexShrink: 0, fontSize: 10 }}>•</span>
                {point}
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--mute)', marginBottom: 24, maxWidth: '42ch' }}>
            {project.subtext}
          </p>
        )}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginTop: 'auto', paddingTop: 18, borderTop: '1px solid var(--line)',
          fontFamily: 'var(--font-jetbrains-mono), monospace',
          fontSize: 10.5, letterSpacing: '0.14em', textTransform: 'uppercase',
        }}>
          <span style={{ color: 'var(--paint-g)', fontWeight: 500 }}>↑ {project.impact}</span>
          {!project.wip && (
            <span style={{ color: 'var(--ink)', fontWeight: 500, display: 'inline-flex', gap: 6, alignItems: 'center' }} className="proj-read">
              Read
            </span>
          )}
          {project.wip && (
            <span style={{ color: 'var(--mute)', fontWeight: 500, fontSize: 10 }}>Case study coming soon</span>
          )}
        </div>
      </div>

      <style>{`
        .proj-card:hover { transform: translateY(-6px); box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 2px 4px rgba(20,20,30,.06), 0 32px 56px -24px rgba(20,20,30,.32); }
        .proj-card:hover .proj-read { gap: 10px; }
        .proj-card-wip { cursor: default; }
        .proj-card-wip:hover { transform: none !important; box-shadow: none !important; }
        .proj-overlay {
          position: absolute; inset: 0;
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase;
          color: #fff; background: rgba(20,20,15,.52);
          opacity: 0; transition: opacity .25s ease; z-index: 2; backdrop-filter: blur(2px);
        }
        .proj-card:hover .proj-overlay { opacity: 1; }
      `}</style>
    </>
  )

  const cardShadow = '0 1px 0 rgba(255,255,255,.9) inset, 0 1px 2px rgba(20,20,30,.05), 0 14px 28px -18px rgba(20,20,30,.22)'

  if (project.wip) {
    return (
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--canvas)', border: '1px solid var(--line-2)', boxShadow: cardShadow }} className="proj-card proj-card-wip">
        {inner}
      </div>
    )
  }

  if (project.externalLink) {
    return (
      <a href={project.externalLink} target="_blank" rel="noopener noreferrer" style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--canvas)', border: '1px solid var(--line-2)', boxShadow: cardShadow, transition: 'transform .3s ease, box-shadow .3s ease', textDecoration: 'none' }} className="proj-card">
        {inner}
      </a>
    )
  }

  return (
    <Link href={`/work/${project.slug}`} style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--canvas)', border: '1px solid var(--line-2)', boxShadow: cardShadow, transition: 'transform .3s ease, box-shadow .3s ease' }} className="proj-card">
      {inner}
    </Link>
  )
}
