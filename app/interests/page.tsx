import type { Metadata } from 'next'
import Link from 'next/link'
import { books } from '@/content/books'

export const metadata: Metadata = {
  title:       'Interests — Sanjana Londhe',
  description: 'Travel, books, cats, and the other things that make up a life outside of work.',
}

const sectionStyle: React.CSSProperties = {
  padding:      '48px 0',
  borderBottom: '1px solid var(--border)',
}

const eyebrow: React.CSSProperties = {
  fontSize:      11,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color:         'var(--text-muted)',
  marginBottom:  14,
}

const heading: React.CSSProperties = {
  fontSize:      22,
  fontWeight:    500,
  letterSpacing: '-0.02em',
  marginBottom:  32,
}

export default function InterestsPage() {
  return (
    <article style={{ maxWidth: 720, margin: '0 auto', padding: '48px 32px 120px' }}>

      {/* Breadcrumb */}
      <nav style={{ display: 'flex', gap: 8, fontSize: 12, color: 'var(--text-muted)', marginBottom: 40, alignItems: 'center' }}>
        <Link href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</Link>
        <span>›</span>
        <span>Interests</span>
      </nav>

      <header style={{ marginBottom: 48, paddingBottom: 48, borderBottom: '1px solid var(--border)' }}>
        <p style={eyebrow}>Interests</p>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.15, marginBottom: 16 }}>
          Outside of work.
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.75 }}>
          The things that keep me curious — and occasionally distracted.
        </p>
      </header>

      {/* Travel */}
      <section style={sectionStyle}>
        <p style={eyebrow}>01</p>
        <h2 style={heading}>Travel</h2>
        <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 24 }}>
          I try to travel somewhere new every year. There&rsquo;s something about navigating an unfamiliar city that resets how I see design — signage, wayfinding, public transport UX. Everything is a product.
        </p>
        {/* Photo grid placeholder — replace with real next/image once assets are added */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {['Kyoto', 'Lisbon', 'Tbilisi', 'Oaxaca', 'Seoul', 'Porto'].map(place => (
            <div
              key={place}
              style={{ aspectRatio: '3/2', background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 8, display: 'flex', alignItems: 'flex-end', padding: 10 }}
            >
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{place}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Books */}
      <section style={sectionStyle}>
        <p style={eyebrow}>02</p>
        <h2 style={heading}>Books</h2>
        <div>
          {books.map((book, i) => (
            <div
              key={book.title}
              style={{ display: 'grid', gridTemplateColumns: '56px 1fr', gap: '0 20px', padding: '20px 0', borderTop: i === 0 ? '1px solid var(--border)' : undefined, borderBottom: '1px solid var(--border)' }}
            >
              {/* Cover placeholder */}
              <div style={{ aspectRatio: '2/3', background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 4 }} />
              <div>
                <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 2 }}>{book.title}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>{book.author}</p>
                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{book.review}</p>
                {book.rating && (
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
                    {'★'.repeat(book.rating)}{'☆'.repeat(5 - book.rating)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cats */}
      <section style={sectionStyle}>
        <p style={eyebrow}>03</p>
        <h2 style={heading}>The cats</h2>
        <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 24 }}>
          I have two cats. They have strong opinions about when I should stop working.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              style={{ aspectRatio: '1', background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 8 }}
            />
          ))}
        </div>
      </section>

      {/* Fun stuff */}
      <section style={{ padding: '48px 0' }}>
        <p style={eyebrow}>04</p>
        <h2 style={heading}>Fun stuff</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {[
            { label: 'Currently listening', value: 'Khruangbin — A La Sala' },
            { label: 'Side project',        value: 'A typeface inspired by Mumbai street signage' },
            { label: 'Learning',            value: 'Pottery. Slowly.' },
            { label: 'Favourite tool',      value: 'A good notebook and a 0.5mm pencil' },
          ].map(({ label, value }, i) => (
            <div
              key={label}
              style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '0 24px', padding: '16px 0', borderTop: '1px solid var(--border)' }}
            >
              <p style={{ fontSize: 12, color: 'var(--text-muted)', paddingTop: 1 }}>{label}</p>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{value}</p>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--border)' }} />
        </div>
      </section>
    </article>
  )
}
