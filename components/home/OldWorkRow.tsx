import type { OldWorkItem } from '@/content/oldWork'

export default function OldWorkRow({ item }: { item: OldWorkItem }) {
  const linkLabel = item.externalLink?.includes('notion.com') ? 'View notes ↗' : 'View proto ↗'

  return (
    <a className="old-row" href={item.externalLink} target="_blank" rel="noopener noreferrer">
      {item.thumbnail && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.thumbnail} alt={item.thumbnailAlt ?? item.title} />
      )}
      <div>
        <h4>{item.title}</h4>
        <p>{item.subtext}</p>
        <span className="old-link">{linkLabel}</span>
      </div>

      <style>{`
        .old-row { display: grid; grid-template-columns: 280px 1fr; gap: 28px; padding: 32px 0; border-bottom: 1px solid var(--line-2); align-items: start; }
        .old-row img { width: 100%; aspect-ratio: 2 / 1.5; object-fit: cover; border-radius: 0; border: 1px solid var(--line-2); display: block; }
        .old-row h4 { font-size: 20px; font-weight: 600; letter-spacing: -0.02em; margin: 0 0 8px; color: var(--ink); }
        .old-row p { font-size: 16px; color: var(--mute); line-height: 1.6; max-width: 60ch; margin: 0 0 12px; }
        .old-row .old-link { font-size: 14.5px; font-weight: 500; border-bottom: 1px solid var(--ink); padding-bottom: 2px; display: inline-flex; align-items: center; gap: 6px; color: var(--ink); }
        @media (max-width: 700px) { .old-row { grid-template-columns: 1fr; } }
      `}</style>
    </a>
  )
}
