import type { Metadata } from 'next'
import Link from 'next/link'
import { books } from '@/content/books'
import { Band, Eyebrow, Rows, StatPair } from '../parts'
import Reveal from '../Reveal'

export const metadata: Metadata = {
  title: 'Interests — Sanjana Londhe',
  description: 'What I’m building, reading, listening to, and thinking about.',
}

const LOG = [
  { date: 'Jun 02', tag: 'Listening', text: 'On a Satinder Sartaj and PCRC loop this week.' },
  { date: 'May 21', tag: 'Thinking',  text: 'Reading more about AI agents and what “good” design means in that context.' },
  { date: 'May 14', tag: 'Outside',   text: 'Mixing bowls, finding healthy recipes on reels at 1am.' },
]

const CRAFT_IMAGES = [
  '/images/craft/2052b84f-e003-41c2-8358-74f1f0853e4d.webp',
  '/images/craft/81e224e0-6338-4c72-9db9-bf944518fc11.webp',
  '/images/craft/8a36ecb3-fe48-4edc-91ec-da56cd9c1a4e.webp',
  '/images/craft/b2180a9a-8584-4303-aeb1-5996121006e1.webp',
  '/images/craft/c9e15a0f-e909-410d-86e0-4ff6002f8b5a.webp',
  '/images/craft/fea2132a-664b-4786-bc09-95c824d735e0.webp',
  '/images/craft/img_3987.webp',
  '/images/craft/img_7993.webp',
  '/images/craft/img_7994.webp',
  '/images/craft/img_7995.webp',
  '/images/craft/img_7997.webp',
  '/images/craft/img_8409.webp',
  '/images/craft/untitled_artwork.webp',
]

export default function IterationInterests() {
  const recent = books.slice(0, 6)
  const thisYear = books.filter(b => b.year === 2026).length

  return (
    <>
      <Band className="mast" pad={false}>
        <h2><span className="hl">A few things I&rsquo;m into</span></h2>
        <p>
          A running log of what I&rsquo;m building, reading, listening to, and thinking about.
          Updated whenever something is worth writing down.
        </p>
      </Band>

      <Band className="statement" pad={false}>
        <Eyebrow center>Outside the work</Eyebrow>
        <Reveal
          lead="Doodling"
          text="in notebooks, collecting random stickers, reading more fiction than is strictly reasonable, and convincing friends to spend a Sunday morning at Cubbon Park."
        />
      </Band>

      <div className="band-head">
        <h2>Running log</h2>
        <span className="count mono">{LOG.length} entries</span>
      </div>
      <Rows rows={LOG.map(l => ({
        title: l.tag, kind: l.text, right: l.date, href: null,
      }))} />

      <StatPair
        items={[
          { value: String(books.length), note: 'Books read and reviewed, going back to 2024' },
          { value: String(thisYear),     note: 'Finished so far this year' },
        ]}
      />

      <div className="band-head">
        <div>
          <Eyebrow>Most recent first</Eyebrow>
          <h2>Reviews</h2>
        </div>
        <Link href="/reviews" className="learn">All {books.length} reviews</Link>
      </div>
      <Rows rows={recent.map(b => ({
        title: b.title, kind: b.author, meta: '★'.repeat(Math.floor(b.rating ?? 0)), right: b.year != null ? String(b.year) : '', href: null,
      }))} />

      <div className="band-head" id="craft">
        <h2>Stuff I love</h2>
      </div>
      <div className="craft-marquee">
        <div className="craft-marquee-track">
          {[...CRAFT_IMAGES, ...CRAFT_IMAGES].map((src, i) => (
            <div key={i} className="craft-card" aria-hidden={i >= CRAFT_IMAGES.length || undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={i < CRAFT_IMAGES.length ? 'A sketch or craft piece' : ''} />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
