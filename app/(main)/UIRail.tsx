const CARDS = [
  { src: '/images/projects/website-mockup.webp',  alt: 'Website mockup',            anchor: 'bottom' },
  { src: '/images/projects/appstore.webp',        alt: 'App Store listing' },
  { src: '/images/projects/trace.webp',           alt: 'Trace view',                anchor: 'top' },
  { src: '/images/projects/graphs.webp',          alt: 'Analytics dashboard',       ratio: 'wide' },
  { src: '/images/projects/popxo.webp',           alt: 'PopXO',                     ratio: 'wide' },
  { src: '/images/projects/partnership.webp',     alt: 'Partnership flow',          ratio: 'tall' },
  { src: '/images/projects/download-screen.webp', alt: 'Download screen',           portrait: true },
  { src: '/images/projects/bigboss.webp',         alt: 'Bigg Boss Squad campaign',  portrait: true },
] as const

/** Edge-to-edge marquee of interface work, running inside a band. */
export default function UIRail() {
  const cards = [...CARDS, ...CARDS]

  return (
    <div className="uirail">
      <div className="uirail-track">
        {cards.map((c, i) => {
          const dupe = i >= CARDS.length
          const cls = [
            'uicard',
            'portrait' in c && c.portrait ? 'is-portrait' : '',
            'ratio' in c && c.ratio === 'wide' ? 'is-wide' : '',
            'ratio' in c && c.ratio === 'tall' ? 'is-tall' : '',
          ].filter(Boolean).join(' ')

          return (
            <figure key={i} className={cls} aria-hidden={dupe || undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.src}
                alt={dupe ? '' : c.alt}
                className={
                  'anchor' in c && c.anchor === 'bottom' ? 'anchor-bottom'
                  : 'anchor' in c && c.anchor === 'top' ? 'anchor-top'
                  : undefined
                }
              />
            </figure>
          )
        })}
      </div>

      <style>{`
        .uirail { overflow: hidden; padding: 30px 0 34px; border-bottom: 1px solid var(--line); }
        .uirail-track {
          display: flex; gap: 14px; width: max-content;
          padding: 0 14px;
          animation: uirail 46s linear infinite;
        }
        .uirail:hover .uirail-track { animation-play-state: paused; }
        .uicard {
          height: 290px; width: auto; aspect-ratio: 14 / 9;
          flex-shrink: 0; overflow: hidden; margin: 0;
          border: 1px solid var(--line); background: #fafafa;
        }
        .uicard.is-portrait { aspect-ratio: 9 / 14; }
        .uicard.is-wide { aspect-ratio: 12 / 9; }
        .uicard.is-tall { aspect-ratio: 9 / 12; }
        .uicard img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .uicard img.anchor-bottom { object-position: center 95%; }
        .uicard img.anchor-top { object-position: center 40%; }
        @keyframes uirail {
          from { transform: translateX(0); }
          to   { transform: translateX(calc(-50% - 7px)); }
        }
        @media (prefers-reduced-motion: reduce) { .uirail-track { animation: none; } }
        @media (max-width: 900px) { .uicard { height: 210px; } }
      `}</style>
    </div>
  )
}
