import Image from 'next/image'
import type { OldWorkItem } from '@/content/oldWork'

export default function OldWorkCard({ item }: { item: OldWorkItem }) {
  const inner = (
    <>
      <div className="old-work-thumb" style={{
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
        display: 'grid',
        placeItems: 'center',
        background: item.thumbnail ? 'var(--canvas)' : 'var(--paper-2, #EFE9DC)',
      }}>
        {item.thumbnail ? (
          <Image
            src={item.thumbnail}
            alt={item.thumbnailAlt ?? item.title}
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 880px) 100vw, 38vw"
          />
        ) : (
          <span className="serif" style={{ fontSize: 64, lineHeight: 1, color: 'rgba(20,20,15,.35)', fontStyle: 'normal' }}>
            {item.title.charAt(0).toUpperCase()}
          </span>
        )}
      </div>

      <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h3 className="serif" style={{ fontWeight: 400, fontSize: 'clamp(22px, 3vw, 30px)', lineHeight: 1.15, letterSpacing: '-0.02em', color: 'var(--ink)', marginBottom: 10 }}>
          {item.title}
        </h3>
        <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--mute)', margin: 0, maxWidth: '48ch' }}>
          {item.subtext}
        </p>
      </div>

      <style>{`
        .old-work-thumb { width: 38%; aspect-ratio: 16 / 10; }
        @media (max-width: 720px) {
          .old-work-row { flex-direction: column; }
          .old-work-thumb { width: 100%; }
        }
      `}</style>
    </>
  )

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    background: 'var(--canvas)',
    border: '1px solid var(--line-2)',
  }

  if (item.externalLink) {
    return (
      <a href={item.externalLink} target="_blank" rel="noopener noreferrer" style={{ ...containerStyle, transition: 'transform .3s ease, box-shadow .3s ease', textDecoration: 'none' }} className="proj-card old-work-row">
        {inner}
      </a>
    )
  }

  return (
    <div style={containerStyle} className="old-work-row">
      {inner}
    </div>
  )
}
