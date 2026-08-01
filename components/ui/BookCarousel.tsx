import { books } from '@/content/books'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="book-stars" aria-label={`${rating} out of 5 stars`}>
      <span className="book-stars-track">★★★★★</span>
      <span className="book-stars-fill" style={{ width: `${(rating / 5) * 100}%` }}>★★★★★</span>
    </div>
  )
}

export default function BookCarousel() {
  const cards = [...books, ...books]

  return (
    <section style={{ padding: '0 0 100px', maxWidth: 1180, margin: '0 auto' }}>
      <div style={{ padding: '0 32px' }}>
        <div className="mono" style={{ fontSize: 15, letterSpacing: '0.02em', color: 'var(--ink)' }}>
          Reading
        </div>
      </div>

      <div className="book-marquee">
        <div className="book-marquee-track">
          {cards.map((b, i) => (
            <div key={i} className="book-item" aria-hidden={i >= books.length || undefined}>
              <div className="book-cover">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.cover} alt={i < books.length ? b.title : ''} />
              </div>
              <div className="book-title">{b.title}</div>
              <div className="book-author">{b.author}</div>
              {b.rating !== undefined && <Stars rating={b.rating} />}
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '32px 32px 0', textAlign: 'center' }}>
        <a
          href="https://app.notion.com/p/sanjana-londhe/Reviews-and-Thoughts-29928366b33080b28bdcedbf87b3137d?source=copy_link"
          target="_blank"
          rel="noopener noreferrer"
          className="reviews-link"
        >
          View all reviews ↗
        </a>
      </div>

      <style>{`
        .reviews-link { display: inline-flex; align-items: center; gap: 6px; font-size: 17px; font-weight: 500; color: var(--ink); border-bottom: 1px solid var(--ink); padding-bottom: 2px; }
        .reviews-link:hover { gap: 10px; transition: gap .15s ease; }
        .book-marquee { overflow: hidden; width: 100%; margin-top: 28px; }
        .book-marquee-track { display: flex; gap: 36px; width: max-content; animation: bookMarquee 46s linear infinite; padding: 0 32px; align-items: flex-start; }
        .book-marquee-track:hover { animation-play-state: paused; }
        .book-item { width: 170px; flex-shrink: 0; }
        .book-cover { width: 100%; aspect-ratio: 2/3; overflow: hidden; background: var(--canvas-2); }
        .book-cover img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .book-title { margin-top: 14px; font-size: 14.5px; font-weight: 600; letter-spacing: -0.01em; line-height: 1.35; color: var(--ink); }
        .book-author { margin-top: 4px; font-size: 12px; color: var(--mute); }
        .book-stars { position: relative; display: inline-block; margin-top: 10px; font-size: 13px; letter-spacing: 2px; line-height: 1; }
        .book-stars-track { color: var(--line-2); }
        .book-stars-fill { position: absolute; inset: 0; overflow: hidden; white-space: nowrap; color: var(--paint-r); }
        @keyframes bookMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .book-marquee-track { animation: none; } }
        @media (max-width: 760px) { .book-item { width: 130px; } }
      `}</style>
    </section>
  )
}
