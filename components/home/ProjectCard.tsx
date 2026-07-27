'use client'

import Link from 'next/link'
import type { Project } from '@/lib/types'
import { useIsMobile } from '@/lib/hooks/useIsMobile'

const GRADIENTS = [
  'linear-gradient(135deg, #D4DCE2 0%, #B7C3CC 100%)',
  'linear-gradient(135deg, #E2D9C2 0%, #C9BFA1 100%)',
  'linear-gradient(135deg, #DCD2D0 0%, #C0B0AD 100%)',
  'linear-gradient(135deg, #CCC8B2 0%, #A8A48A 100%)',
]

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const gradient = GRADIENTS[index % GRADIENTS.length]
  const initial = project.title.charAt(0).toUpperCase()
  const isMobile = useIsMobile()

  const inner = (
    <>
      <div className="proj-image" style={{ position: 'relative' }}>
        {project.thumbnailVideoContain && project.thumbnailVideo ? (
          <div style={{
            position: 'absolute', inset: 0,
            overflow: 'hidden',
            borderRadius: 0,
            border: '1px solid #e5e5e5',
          }}>
            <img
              alt=""
              src={project.thumbnail}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
            {isMobile ? (
              <img
                alt=""
                src={project.thumbnail}
                style={{
                  position: 'absolute', top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '90%', height: 'auto', objectFit: 'contain',
                  borderRadius: 0, boxShadow: '0 24px 48px -16px rgba(0,0,0,.45)',
                }}
              />
            ) : (
              <video
                src={project.thumbnailVideo}
                poster={project.thumbnail}
                autoPlay muted loop playsInline
                style={{
                  position: 'absolute', top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '90%', height: 'auto', objectFit: 'contain',
                  borderRadius: 0, boxShadow: '0 24px 48px -16px rgba(0,0,0,.45)',
                }}
              />
            )}
          </div>
        ) : project.thumbnailVideo ? (
          isMobile ? (
            <img
              alt=""
              src={project.thumbnail}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <video
              src={project.thumbnailVideo}
              poster={project.thumbnail}
              autoPlay muted loop playsInline
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )
        ) : project.thumbnail ? (
          <>
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt ?? project.title}
              style={{
                position: 'absolute', inset: 0, width: '100%', height: '100%',
                objectFit: 'cover',
                filter: project.thumbnailVideoOverlay && !isMobile
                  ? 'brightness(0.35) blur(6px) saturate(0.8)'
                  : project.wip ? 'grayscale(0.3) brightness(0.85)' : 'none',
              }}
            />
            {project.thumbnailVideoOverlay && !isMobile && (
              <video
                src={project.thumbnailVideoOverlay}
                poster={project.thumbnail}
                autoPlay muted loop playsInline
                style={{
                  position: 'absolute', top: '50%', left: '50%',
                  height: '90%', width: 'auto', objectFit: 'contain',
                  transform: 'translate(-50%, -50%)',
                  borderRadius: 8, boxShadow: '0 24px 48px -16px rgba(0,0,0,.35)',
                }}
              />
            )}
          </>
        ) : (
          <div style={{ position: 'absolute', inset: 0, background: gradient, display: 'grid', placeItems: 'center' }}>
            <span className="serif" style={{ fontSize: 120, lineHeight: 1, color: 'rgba(20,20,15,.65)', fontStyle: 'normal' }}>
              {initial}
            </span>
          </div>
        )}
        {project.wip && (
          <span className="mono" style={{
            position: 'absolute', top: 16, right: 16,
            fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase',
            background: 'rgba(20,20,15,.7)', color: '#fff',
            padding: '3px 8px', zIndex: 2,
          }}>
            WIP
          </span>
        )}
      </div>

      <div className="proj-content">
        {project.tags[0] && (
          <span className="proj-tag mono">{project.tags[0]}</span>
        )}
        <h3 className="serif" style={{
          fontWeight: 500,
          fontSize: 'clamp(26px, 4vw, 36px)',
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          color: 'var(--ink)',
          margin: '16px 0 14px',
        }}>
          {project.title}
        </h3>
        {project.businessImpact ? (
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, margin: 0, marginBottom: 20, padding: 0, listStyle: 'none', maxWidth: '40ch' }}>
            {project.businessImpact.map((point, i) => (
              <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'baseline', fontSize: 15, lineHeight: 1.55, color: 'var(--ink-2)' }}>
                <span aria-hidden style={{ color: 'var(--paint-g)', flexShrink: 0, fontSize: 10 }}>&#8226;</span>
                {point}
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--mute)', maxWidth: '40ch', marginBottom: 20 }}>
            {project.subtext}
          </p>
        )}
        <div className="mono" style={{
          fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase',
          color: project.wip ? 'var(--mute)' : '#15803D', fontWeight: 600, marginBottom: 24,
        }}>
          {project.wip ? 'Case study coming soon' : `↑ ${project.impact}`}
        </div>
        {!project.wip && (
          <span className="cta-pill proj-cta">View project</span>
        )}
      </div>

      <style>{`
        .proj-content {
          flex: 1;
          min-width: 280px;
          padding: 44px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .proj-tag {
          display: inline-block;
          align-self: flex-start;
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--mute);
          background: var(--canvas-2);
          border: 1px solid var(--line-2);
          padding: 6px 12px;
          border-radius: 9999px;
        }
        .proj-cta {
          align-self: flex-start;
          height: 40px;
          padding: 0 18px;
          font-size: 13px;
        }
        .proj-image {
          flex: 0 0 58%;
          min-height: 320px;
          align-self: stretch;
          position: relative;
          overflow: hidden;
        }
        .proj-card:hover { transform: translateY(-4px); box-shadow: rgba(0, 0, 0, 0.08) 0px 12px 24px -4px; }
        @media (max-width: 760px) {
          .proj-card { flex-direction: column !important; }
          .proj-image { flex: none; width: 100%; min-height: 0; aspect-ratio: 16 / 9; }
          .proj-content { padding: 28px 20px; min-width: 0; }
        }
      `}</style>
    </>
  )

  const cardBase: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    background: 'var(--canvas)',
    border: '1px solid var(--hairline-soft, var(--line-2))',
    borderRadius: 20,
    overflow: 'hidden',
    transition: 'transform .2s ease, box-shadow .2s ease',
  }

  if (project.wip) {
    return (
      <div style={cardBase} className="proj-card proj-card-wip proj-card">
        {inner}
      </div>
    )
  }

  if (project.externalLink) {
    return (
      <a href={project.externalLink} target="_blank" rel="noopener noreferrer" style={{ ...cardBase, textDecoration: 'none' }} className="proj-card proj-card">
        {inner}
      </a>
    )
  }

  return (
    <Link href={`/work/${project.slug}`} style={cardBase} className="proj-card proj-card">
      {inner}
    </Link>
  )
}
