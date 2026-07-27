const CARDS = [
  { src: '/images/projects/website-mockup.png', alt: 'Website mockup UI', anchor: 'bottom' },
  { src: '/images/projects/appstore.png', alt: 'App Store listing UI' },
  { src: '/images/projects/trace.png', alt: 'Trace UI', anchor: 'top-10' },
  { src: '/images/projects/graphs.png', alt: 'Analytics dashboard UI', ratio: '12-9' },
  { src: '/images/projects/popxo.png', alt: 'PopXo UI', ratio: '12-9' },
  { src: '/images/projects/partnership.png', alt: 'Partnership UI', ratio: '9-12' },
  { src: '/images/projects/download-screen.png', alt: 'Download screen UI', portrait: true },
  { src: '/images/projects/bigboss.png', alt: 'Bigg Boss Squad campaign UI', portrait: true },
] as const

export default function UICarousel() {
  const cards = [...CARDS, ...CARDS]

  return (
    <section style={{ padding: '0 0 100px', overflow: 'hidden' }}>
      <div className="ui-marquee">
        <div className="ui-marquee-track">
          {cards.map((c, i) => {
            const hidden = i >= CARDS.length
            const className = [
              'ui-card',
              'portrait' in c && c.portrait ? 'portrait' : '',
              'ratio' in c && c.ratio === '12-9' ? 'ratio-12-9' : '',
              'ratio' in c && c.ratio === '9-12' ? 'ratio-9-12' : '',
            ].filter(Boolean).join(' ')

            return (
              <div key={i} className={className} aria-hidden={hidden || undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className={'anchor' in c && c.anchor === 'bottom' ? 'anchor-bottom' : 'anchor' in c && c.anchor === 'top-10' ? 'anchor-top-10' : undefined}
                  src={c.src}
                  alt={hidden ? '' : c.alt}
                />
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        .ui-marquee { overflow: hidden; width: 100%; }
        .ui-marquee-track { display: flex; gap: 24px; width: max-content; animation: uiMarquee 34s linear infinite; padding: 0 24px; }
        .ui-marquee-track:hover { animation-play-state: paused; }
        .ui-card { height: 412.23px; width: auto; aspect-ratio: 14/9; flex-shrink: 0; border: none; border-radius: 0; background: #FAFAFA; display: flex; align-items: center; justify-content: center; color: var(--mute); font-size: 13px; overflow: hidden; }
        .ui-card img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .ui-card img.anchor-bottom { object-position: center 95%; }
        .ui-card img.anchor-top-10 { object-position: center 40%; }
        .ui-card.portrait { aspect-ratio: 9/14; }
        .ui-card.ratio-12-9 { aspect-ratio: 12/9; }
        .ui-card.ratio-9-12 { aspect-ratio: 9/12; }
        @keyframes uiMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .ui-marquee-track { animation: none; } }
        @media (max-width: 760px) {
          .ui-card { height: 303.75px; }
        }
      `}</style>
    </section>
  )
}
