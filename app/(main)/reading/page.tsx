import type { Metadata } from 'next'
import { books } from '@/content/books'
import { Band, Eyebrow, StatPair } from '../parts'

export const metadata: Metadata = {
  title: 'Reading — Sanjana Londhe',
  description: 'Everything I’ve read, and what I actually thought of it.',
}

function stars(rating: number) {
  return '★'.repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? '½' : '')
}

export default function IterationReading() {
  const years = [...new Set(books.map(b => b.year).filter((y): y is number => y != null))]
    .sort((a, b) => b - a)
  const best = books.filter(b => (b.rating ?? 0) >= 4).length

  return (
    <>
      <Band className="mast" pad={false}>
        <h2><span className="hl">Book reviews</span></h2>
        <p>
          Everything I&rsquo;ve read, and what I actually thought of it. No summaries — just the
          bits that stayed with me.
        </p>
      </Band>

      <StatPair
        items={[
          { value: String(books.length), note: 'Books reviewed since 2024' },
          { value: String(best),         note: 'Rated four stars or higher' },
        ]}
      />

      {years.map(y => {
        const list = books.filter(b => b.year === y)
        return (
          <div key={y} id={`y${y}`}>
            <div className="band-head">
              <div>
                <Eyebrow>Year</Eyebrow>
                <h2>{y}</h2>
              </div>
              <span className="count mono">{list.length} books</span>
            </div>
            {list.map(b => (
              <div key={b.title} className="book">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {b.cover ? <img src={b.cover} alt={b.title} /> : <span className="book-blank" />}
                <div>
                  <h3>{b.title}</h3>
                  <div className="by">{b.author}</div>
                  {b.review && <p>{b.review}</p>}
                </div>
                <span className="rate mono">{b.rating != null ? stars(b.rating) : ''}</span>
              </div>
            ))}
          </div>
        )
      })}
    </>
  )
}
