import Image from 'next/image'
import Link from 'next/link'
import type { OldWorkItem } from '@/content/oldWork'

export default function OldWorkCard({ item }: { item: OldWorkItem }) {
  const inner = (
    <>
      <div style={{
        aspectRatio: '16 / 9',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid var(--line-2)',
        display: 'grid',
        placeItems: 'center',
        background: item.thumbnail ? 'var(--canvas)' : 'var(--canvas-2)',
      }}>
        {item.thumbnail ? (
          <Image
            src={item.thumbnail}
            alt={item.thumbnailAlt ?? item.title}
            fill
            style={{ objectFit: 'cover', objectPosition: 'top' }}
            sizes="(max-width: 880px) 100vw, 50vw"
          />
        ) : (
          <span className="serif" style={{ fontSize: 64, lineHeight: 1, color: 'rgba(20,20,15,.35)', fontStyle: 'normal' }}>
            {item.title.charAt(0).toUpperCase()}
          </span>
        )}
      </div>

      <div style={{ padding: '24px 26px 28px' }}>
        <h3 className="serif" style={{ fontWeight: 500, fontSize: 'clamp(22px, 3vw, 28px)', lineHeight: 1.15, letterSpacing: '-0.02em', color: 'var(--ink)', marginBottom: 10 }}>
          {item.title}
        </h3>
        <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--mute)', margin: 0 }}>
          {item.subtext}
        </p>
      </div>

    </>
  )

  const cardBase: React.CSSProperties = {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    background: 'var(--canvas)',
    border: '1px solid var(--line-2)',
    borderRadius: 12,
    overflow: 'hidden',
    transition: 'transform .2s ease, box-shadow .2s ease',
  }

  if (item.externalLink?.startsWith('/')) {
    return (
      <Link href={item.externalLink} style={cardBase} className="proj-card">
        {inner}
      </Link>
    )
  }

  if (item.externalLink) {
    return (
      <a href={item.externalLink} target="_blank" rel="noopener noreferrer" style={cardBase} className="proj-card">
        {inner}
      </a>
    )
  }

  return (
    <div style={cardBase}>
      {inner}
    </div>
  )
}
