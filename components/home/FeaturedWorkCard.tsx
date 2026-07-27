import Link from 'next/link'
import type { Project } from '@/lib/types'

const TINTS = ['#F3E9D8', '#DEE6F6', '#DCEEE1', '#F1E3F0']

export default function FeaturedWorkCard({ project, index }: { project: Project; index: number }) {
  const tint = TINTS[index % TINTS.length]
  const isProd = process.env.NODE_ENV === 'production'
  const prodLink = isProd ? project.prodExternalLink : undefined
  const href = project.externalLink ?? prodLink ?? (project.caseStudy ? `/work/${project.slug}` : '/work')
  const external = Boolean(project.externalLink ?? prodLink)

  const inner = (
    <div className="proj-card-inner">
      <div className="proj-media-frame" style={{ background: tint }}>
        <div className="proj-media">
          {project.thumbnailVideo ? (
            <video src={project.thumbnailVideo} autoPlay muted loop playsInline />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.thumbnail} alt={project.thumbnailAlt} style={{ width: '100%', display: 'block' }} />
          )}
        </div>
      </div>
      <div className="proj-body">
        <div className="proj-head">
          <h3>{project.title}</h3>
          <div className="proj-tags">
            {project.tags.map((t, i) => (
              <span key={t} className={i === 0 ? 'pill' : 'pill ghost'}>{t}</span>
            ))}
          </div>
        </div>
        {project.businessImpact && (
          <ul className="mini-list">
            {project.businessImpact.map((point, i) => <li key={i}>{point}</li>)}
          </ul>
        )}
        <div className="mini-impact">↑ {project.impact}</div>
      </div>

      <style>{`
        .proj-card-inner { background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 20px 50px -20px rgba(10,10,10,.28); transition: transform .2s ease; }
        .proj-frame:hover .proj-card-inner { transform: translateY(-4px); }
        .proj-media-frame { padding: 6px; }
        .proj-media { overflow: hidden; background: #fff; }
        .proj-media video, .proj-media img { display: block; width: 100%; height: auto; }
        .proj-body { padding: 24px 28px 28px; }
        .proj-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 14px; gap: 16px; flex-wrap: wrap; }
        .proj-head h3 { font-size: 22px; font-weight: 600; letter-spacing: -0.03em; color: var(--ink); margin: 0; }
        .proj-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .pill { font-size: 14px; font-weight: 600; background: var(--ink); color: #fff; padding: 4px 10px; border-radius: 3px; white-space: nowrap; }
        .pill.ghost { background: transparent; color: var(--mute); border: 1px solid var(--line-2); }
        .mini-list { list-style: none; display: flex; flex-direction: column; gap: 8px; padding: 0; margin: 0; }
        .mini-list li { font-size: 16px; color: var(--mute); line-height: 1.55; padding-left: 16px; position: relative; }
        .mini-list li::before { content: '•'; position: absolute; left: 0; color: var(--mute-2); }
        .mini-impact { font-size: 13.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--ink); margin-top: 18px; }
        @media (max-width: 760px) { .proj-body { padding: 20px; } }
      `}</style>
    </div>
  )

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="proj-frame">
        {inner}
      </a>
    )
  }

  return (
    <Link href={href} className="proj-frame">
      {inner}
    </Link>
  )
}
