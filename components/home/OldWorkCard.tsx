import Image from 'next/image'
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
          <>
            <Image
              src={item.thumbnail}
              alt={item.thumbnailAlt ?? item.title}
              fill
              style={{ objectFit: 'cover', objectPosition: 'top' }}
              sizes="(max-width: 880px) 100vw, 50vw"
            />
            {item.externalLink && (
              <span className="proj-overlay mono">
                View case study
              </span>
            )}
          </>
        ) : (
          <span className="serif" style={{ fontSize: 64, lineHeight: 1, color: 'rgba(20,20,15,.35)', fontStyle: 'normal' }}>
            {item.title.charAt(0).toUpperCase()}
          </span>
        )}
      </div>

      <div style={{ padding: '24px 26px 28px' }}>
        <h3 className="serif" style={{ fontWeight: 400, fontSize: 'clamp(22px, 3vw, 28px)', lineHeight: 1.15, letterSpacing: '-0.02em', color: 'var(--ink)', marginBottom: 10 }}>
          {item.title}
        </h3>
        <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--mute)', margin: 0 }}>
          {item.subtext}
        </p>
      </div>

      <style>{`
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

  if (item.externalLink) {
    return (
      <a href={item.externalLink} target="_blank" rel="noopener noreferrer" style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--canvas)', border: '1px solid var(--line-2)', boxShadow: cardShadow, transition: 'transform .3s ease, box-shadow .3s ease' }} className="proj-card">
        {inner}
      </a>
    )
  }

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--canvas)', border: '1px solid var(--line-2)', boxShadow: cardShadow }}>
      {inner}
    </div>
  )
}
