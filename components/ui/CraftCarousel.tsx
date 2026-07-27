const CRAFT_IMAGES = [
  '/images/craft/2052b84f-e003-41c2-8358-74f1f0853e4d.jpg',
  '/images/craft/81e224e0-6338-4c72-9db9-bf944518fc11.jpg',
  '/images/craft/8a36ecb3-fe48-4edc-91ec-da56cd9c1a4e.jpg',
  '/images/craft/b2180a9a-8584-4303-aeb1-5996121006e1.jpg',
  '/images/craft/c9e15a0f-e909-410d-86e0-4ff6002f8b5a.jpg',
  '/images/craft/fea2132a-664b-4786-bc09-95c824d735e0.jpg',
  '/images/craft/img_3987.jpg',
  '/images/craft/img_7993.png',
  '/images/craft/img_7994.png',
  '/images/craft/img_7995.png',
  '/images/craft/img_7997.png',
  '/images/craft/img_8409.jpg',
  '/images/craft/untitled_artwork.png',
]

export default function CraftCarousel() {
  const cards = [...CRAFT_IMAGES, ...CRAFT_IMAGES]

  return (
    <section style={{ padding: '0 0 100px', maxWidth: 1180, margin: '0 auto' }}>
      <div style={{ padding: '0 32px' }}>
        <div className="mono" style={{ fontSize: 15, letterSpacing: '0.02em', color: 'var(--ink)' }}>
          Stuff I love
        </div>
      </div>

      <div className="craft-marquee">
        <div className="craft-marquee-track">
          {cards.map((src, i) => (
            <div key={i} className="craft-card" aria-hidden={i >= CRAFT_IMAGES.length || undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={i < CRAFT_IMAGES.length ? 'A sketch or craft piece' : ''} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .craft-marquee { overflow: hidden; width: 100%; margin-top: 24px; }
        .craft-marquee-track { display: flex; gap: 24px; width: max-content; animation: craftMarquee 34s linear infinite; padding: 0 32px; }
        .craft-marquee-track:hover { animation-play-state: paused; }
        .craft-card { width: 380px; aspect-ratio: 7/9; flex-shrink: 0; border: 1px dashed var(--line); background: var(--canvas-2); display: flex; align-items: center; justify-content: center; color: var(--mute); font-size: 13px; overflow: hidden; }
        .craft-card img { width: 100%; height: 100%; object-fit: cover; display: block; }
        @keyframes craftMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .craft-marquee-track { animation: none; } }
        @media (max-width: 760px) { .craft-card { width: 280px; } }
      `}</style>
    </section>
  )
}
