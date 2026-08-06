import type { Metadata } from 'next'
import Link from 'next/link'
import { books } from '@/content/books'
import ReviewsRail, { type ReviewsRailGroup } from '@/components/ui/ReviewsRail'

export const metadata: Metadata = {
  title: 'Book reviews — Sanjana Londhe',
  description: 'Every book I have read and what I thought of it.',
}

function slugify(title: string) {
  return 'book-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="book-stars" aria-label={`${rating} out of 5 stars`}>
      <span className="book-stars-track">★★★★★</span>
      <span className="book-stars-fill" style={{ width: `${(rating / 5) * 100}%` }}>★★★★★</span>
    </div>
  )
}

export default function ReviewsPage() {
  const hasYears = books.some(b => b.year !== undefined)

  const groups: ReviewsRailGroup[] = hasYears
    ? [...new Set(books.map(b => b.year ?? null))]
        .sort((a, b) => (b ?? 0) - (a ?? 0))
        .map(year => ({
          year,
          items: books
            .filter(b => (b.year ?? null) === year)
            .map(b => ({ id: slugify(b.title), title: b.title })),
        }))
    : [{ year: null, items: books.map(b => ({ id: slugify(b.title), title: b.title })) }]

  return (
    <div style={{ display: 'flex', background: '#fff' }}>
      <ReviewsRail groups={groups} total={books.length} />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="rv-body">
          <div style={{ marginBottom: 20 }}>
            <Link href="/landedalotofinterviews/sanjana/now" className="rv-back">← Interests</Link>
          </div>

          <h1 className="rv-h1">
            Book reviews<span className="rv-accent">.</span>
          </h1>
          <p className="rv-intro">
            Everything I&rsquo;ve read, and what I actually thought of it. No summaries,
            just the bits that stayed with me.
          </p>

          {groups.map(g => (
            <details
              key={g.year ?? 'all'}
              className="rv-year-block"
              id={g.year !== null ? `year-${g.year}` : undefined}
              open={g.year === null || g.year >= 2025}
            >
              <summary className="rv-year">
                <span className="rv-year-num">{g.year ?? 'All'}</span>
                <span className="rv-year-count">
                  {g.items.length} {g.items.length === 1 ? 'book' : 'books'}
                </span>
                <span className="rv-year-chev" aria-hidden="true">›</span>
              </summary>

              <div className="rv-list">
                {books
                  .filter(b => (b.year ?? null) === g.year)
                  .map(b => (
                    <article
                      key={b.title}
                      id={slugify(b.title)}
                      className={b.cover || b.review ? 'rv-item' : 'rv-item rv-item-brief'}
                    >
                      {b.cover ? (
                        <div className="rv-cover">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={b.cover} alt={b.title} />
                        </div>
                      ) : (
                        <div className="rv-cover rv-cover-empty" aria-hidden="true" />
                      )}
                      <div className="rv-text">
                        <h3>{b.title}</h3>
                        <div className="rv-author">{b.author}</div>
                        {b.status && (
                          <span className="rv-status">
                            {b.status === 'reading' ? 'Currently reading' : 'On the shelf'}
                          </span>
                        )}
                        {b.rating !== undefined && <Stars rating={b.rating} />}
                        {b.review && <p>{b.review}</p>}
                      </div>
                    </article>
                  ))}
              </div>
            </details>
          ))}

          <div className="rv-foot">
            <Link href="/landedalotofinterviews/sanjana/now" className="rv-back">← Back to Interests</Link>
          </div>
        </div>
      </div>

      <style>{`
        .rv-body { max-width: 860px; margin: 0 auto; padding: 56px 40px 90px; }
        .rv-back {
          font-size: 11px; font-weight: 600; letter-spacing: 0.08em;
          text-transform: uppercase; color: var(--mute); text-decoration: none;
        }
        .rv-back:hover { color: var(--ink); }
        .rv-h1 {
          font-size: clamp(32px, 5vw, 52px); font-weight: 800; line-height: 1.06;
          letter-spacing: -0.03em; color: var(--ink); margin: 0 0 16px;
        }
        .rv-accent { color: var(--paint-r); }
        .rv-intro {
          font-size: 18px; line-height: 1.7; color: var(--mute);
          max-width: 56ch; margin: 0 0 8px;
        }
        .rv-year-block { margin-top: 56px; scroll-margin-top: 96px; }
        .rv-year {
          display: flex; align-items: baseline; gap: 12px;
          padding-bottom: 14px; border-bottom: 1px solid var(--ink);
          cursor: pointer; list-style: none; user-select: none;
        }
        .rv-year::-webkit-details-marker { display: none; }
        .rv-year-num {
          font-size: 13px; font-weight: 800; letter-spacing: 0.12em;
          text-transform: uppercase; color: var(--ink);
        }
        .rv-year-count {
          font-size: 11px; font-weight: 600; letter-spacing: 0.06em;
          color: var(--mute-2);
        }
        .rv-year-chev {
          margin-left: auto; font-size: 17px; line-height: 1; color: var(--mute-2);
          transform: rotate(90deg); transition: transform .18s ease;
        }
        .rv-year-block[open] .rv-year-chev { transform: rotate(-90deg); }
        .rv-year:hover .rv-year-chev { color: var(--ink); }
        .rv-list { display: flex; flex-direction: column; }
        .rv-item {
          display: grid; grid-template-columns: 150px 1fr; gap: 32px;
          padding: 40px 0; border-bottom: 1px solid var(--line-2);
          align-items: start; scroll-margin-top: 96px;
        }
        .rv-item-brief { grid-template-columns: 1fr; gap: 0; padding: 18px 0; align-items: center; }
        .rv-item-brief .rv-cover-empty { display: none; }
        .rv-cover { width: 100%; aspect-ratio: 2/3; overflow: hidden; background: var(--canvas-2); }
        .rv-cover img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .rv-cover-empty {
          aspect-ratio: auto; height: 1px; background: none;
        }
        .rv-text h3 {
          font-size: 22px; font-weight: 700; letter-spacing: -0.03em;
          color: var(--ink); margin: 0 0 4px;
        }
        .rv-item-brief .rv-text h3 { font-size: 17px; }
        .rv-author { font-size: 14px; color: var(--mute); margin-bottom: 10px; }
        .rv-status {
          display: inline-block; font-size: 10px; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.08em; color: var(--mute);
          border: 1px solid var(--line-2); padding: 4px 10px;
        }
        .rv-text p {
          font-size: 15.5px; line-height: 1.75; color: var(--text, #444);
          margin: 14px 0 0; max-width: 62ch;
        }
        .rv-foot { margin-top: 40px; }

        .book-stars { position: relative; display: inline-block; font-size: 13px; letter-spacing: 2px; line-height: 1; }
        .book-stars-track { color: var(--line-2); }
        .book-stars-fill { position: absolute; inset: 0; overflow: hidden; white-space: nowrap; color: var(--paint-r); }

        @media (max-width: 900px) { .rv-body { padding: 40px 20px 70px; } }
        @media (max-width: 640px) {
          .rv-item { grid-template-columns: 110px 1fr; gap: 20px; }
        }
      `}</style>
    </div>
  )
}
