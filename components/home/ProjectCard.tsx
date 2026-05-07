'use client'

import Link from 'next/link'
import Image from 'next/image'
import StatChip from '@/components/ui/StatChip'
import { Project } from '@/lib/types'

export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="view-study"
      style={{
        display:        'block',
        textDecoration: 'none',
        color:          'inherit',
        border:         '1px solid var(--border)',
        borderRadius:   10,
        overflow:       'hidden',
        background:     'var(--bg)',
        transition:     'transform 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        el.style.transform  = 'translateY(-3px)'
        el.style.boxShadow  = '0 16px 48px rgba(0,0,0,0.07)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.transform  = ''
        el.style.boxShadow  = ''
      }}
    >
      {/* Thumbnail */}
      <div
        style={{
          width:    '100%',
          height:   380,
          position: 'relative',
          background: 'var(--bg-secondary)',
        }}
      >
        <Image
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          fill
          priority={priority}
          sizes="(max-width: 1200px) 100vw, 1200px"
          style={{ objectFit: 'cover', transition: 'filter 0.2s ease' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.filter = 'brightness(0.88)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.filter = '' }}
        />
      </div>

      {/* Body */}
      <div
        style={{
          padding:        '24px 28px 28px',
          display:        'flex',
          justifyContent: 'space-between',
          alignItems:     'flex-end',
          gap:            16,
        }}
      >
        <div>
          <p style={{ fontSize: 19, fontWeight: 500, letterSpacing: '-0.01em', marginBottom: 5 }}>
            {project.title}
          </p>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            {project.subtext}
          </p>
        </div>
        <StatChip>{project.impact}</StatChip>
      </div>
    </Link>
  )
}
