import type { Metadata } from 'next'
import { books } from '@/content/books'
import { Band } from '../parts'

export const metadata: Metadata = {
  title: 'Reviews — Sanjana Londhe',
  description: 'Everything I’ve read, and what I actually thought of it.',
}

const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

function stars(rating: number) {
  return '★'.repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? '½' : '')
}

const STATUS_LABEL: Record<string, string> = {
  reading: 'Reading',
  shelf: 'Shelf',
}

export default function IterationReading() {
  const years = [...new Set(books.map(b => b.year).filter((y): y is number => y != null))]
    .sort((a, b) => b - a)

  return (
    <>
      <Band className="mast" pad={false} ticks={false}>
        <h2><span className="hl">Book reviews</span></h2>
        <p>
          Everything I&rsquo;ve read, and what I actually thought of it. No summaries — just the
          bits that stayed with me.
        </p>
      </Band>

      {years.map(y => {
        const list = books.filter(b => b.year === y)
        return (
          <div key={y} id={`y${y}`} className="year-card">
            <div className="year-card-head">
              <h2>{y}</h2>
              <span className="count mono">{list.length} books</span>
            </div>
            {list.map(b => (
              <div key={b.title} id={`book-${slug(b.title)}`} className="book">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {b.cover ? <img src={b.cover} alt={b.title} /> : <span className="book-blank" />}
                <div>
                  <div className="book-title-row">
                    <h3>{b.title}</h3>
                    {b.status && <span className="book-status">{STATUS_LABEL[b.status]}</span>}
                  </div>
                  {b.rating != null && <span className="rate mono">{stars(b.rating)}</span>}
                  <div className="by">{b.author}</div>
                  {b.review && <p>{b.review}</p>}
                </div>
              </div>
            ))}
          </div>
        )
      })}
    </>
  )
}
