import type { Metadata } from 'next'
import { timeline } from '@/content/timeline'

export const metadata: Metadata = {
  title: 'About — Sanjana Londhe',
  description: 'About Sanjana Londhe — product designer based in Bangalore.',
}

const GALLERY = [
  '/images/gallery/img_1811.jpg',
  '/images/gallery/img_0240.jpg',
  '/images/gallery/img_5793.jpg',
  '/images/gallery/img_2222.jpg',
  '/images/gallery/img_4863.jpg',
  '/images/gallery/img_8431.jpg',
  '/images/gallery/img_7635.jpg',
  '/images/gallery/img_7013.jpg',
  '/images/gallery/img_8668.jpg',
  '/images/gallery/img_2499_original.jpg',
  '/images/gallery/img_7799.jpg',
  '/images/gallery/img_4063.jpg',
  '/images/gallery/img_1580.jpg',
  '/images/gallery/img_8517.jpg',
  '/images/gallery/img_2167.jpg',
  '/images/gallery/img_1586.jpg',
]

const GIVE = {
  Tools: ['Figma', 'Pencil & paper', 'Claude Code', 'ChatGPT', 'Framer', 'Notion'],
  Methods: ['User research', 'Design systems', 'Prototyping', 'Workshop facilitation', 'Funnel analysis', 'IA', '0→1'],
  Domains: ['B2B SaaS', 'Fintech', 'AI tooling', 'Mobile commerce', 'Internal tooling', 'Evaluation'],
}

const PRINCIPLES = [
  { num: '01', title: 'Ask better questions.', body: 'Good design starts with understanding the problem.' },
  { num: '02', title: 'Learn by shipping.', body: 'I prefer real feedback over assumptions.' },
  { num: '03', title: 'Make it easy to explain.', body: 'If it’s confusing to describe, it’s probably confusing to use.' },
  { num: '04', title: 'Notice the small things.', body: 'The details are often what people remember.' },
]

export default function AboutPage() {
  return (
    <>
      <h1 className="page-title">Info.</h1>

      <section style={{ padding: '56px 32px 0', maxWidth: 1180, margin: '0 auto' }}>
        <div className="split">
          <div />
          <div>
            <p className="hero-copy">
              Hi, I&rsquo;m Sanjana — a Bangalore-based product designer who believes the best products come from paying attention to people, to details, and to the tiny moments that often go unnoticed.
              <span className="fade"> When I&rsquo;m not pushing pixels, you&rsquo;ll probably find me doodling in a notebook, collecting random stickers, reading fiction, or convincing friends to spend a Sunday morning at Cubbon Park.</span>
            </p>
            <div className="about-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/about-hero.jpg" alt="Sanjana Londhe" />
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 32px', maxWidth: 1180, margin: '0 auto' }}>
        <div className="split">
          <div className="label">What I bring<span className="sub">to the team.</span></div>
          <div className="give-grid">
            {Object.entries(GIVE).map(([group, items]) => (
              <div key={group}>
                <h4>{group}</h4>
                <ul>{items.map(it => <li key={it}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 32px', maxWidth: 1180, margin: '0 auto' }}>
        <div className="split">
          <div className="label">How I like to work<span className="sub">A few principles that guide how I think, build, and ship.</span></div>
          <div className="principle-grid">
            {PRINCIPLES.map(p => (
              <div key={p.num} className="principle-cell">
                <span className="num">{p.num}</span>
                <h4>{p.title}</h4>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 32px', maxWidth: 1180, margin: '0 auto' }}>
        <div className="split">
          <div className="label">Experience<span className="sub">Mar 2022 — Present</span></div>
          <div className="exp2">
            {timeline.map((t, i) => (
              <div key={`${t.company}-${i}`} className="exp2-row">
                <div className="exp2-head">
                  <div>
                    <div className="exp2-co">{t.company}</div>
                    <div className="exp2-role">{t.role}</div>
                  </div>
                  <div className="exp2-when">{t.dateRange}</div>
                </div>
                {t.highlights && (
                  <ul className="exp2-wins">
                    {t.highlights.map((h, hi) => <li key={hi}>{h}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 0', maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ padding: '0 32px' }}>
          <div className="label">Off-screen hours</div>
        </div>
        <div className="photo-marquee">
          <div className="photo-marquee-track">
            {[...GALLERY, ...GALLERY].map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" aria-hidden={i >= GALLERY.length || undefined} />
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .split { display: grid; grid-template-columns: 190px 1fr; gap: 40px; align-items: start; }
        .split > div { min-width: 0; }
        .split .label { font-size: 17px; color: var(--ink); }
        .split .label .sub { display: block; margin-top: 4px; color: var(--mute); font-size: 16px; }
        .hero-copy { font-size: clamp(26px, 3.2vw, 38px); line-height: 1.4; letter-spacing: -0.03em; max-width: 62ch; font-weight: 600; color: var(--ink); }
        .hero-copy .fade { color: var(--mute); font-weight: 500; }
        .about-photo { margin-top: 48px; max-width: 640px; border-radius: 0; overflow: hidden; }
        .about-photo img { width: 100%; display: block; aspect-ratio: 3/4; object-fit: cover; }

        .give-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 32px; }
        .give-grid h4 { font-size: 15px; text-transform: uppercase; letter-spacing: 0.06em; font-weight: 700; color: var(--mute); margin: 0 0 14px; }
        .give-grid ul { list-style: none; display: flex; flex-direction: column; gap: 9px; padding: 0; margin: 0; }
        .give-grid li { color: var(--ink); font-size: 16.5px; }

        .principle-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: var(--line-2); border: 1px solid var(--line-2); }
        .principle-cell { background: var(--paper); padding: 30px 28px; }
        .principle-cell .num { display: block; font-size: 15px; color: var(--mute-2); font-variant-numeric: tabular-nums; margin-bottom: 16px; }
        .principle-cell h4 { font-size: 19px; font-weight: 700; letter-spacing: -0.03em; margin: 0 0 8px; color: var(--ink); }
        .principle-cell p { font-size: 16.5px; color: var(--mute); line-height: 1.55; margin: 0; }

        .exp2 { display: flex; flex-direction: column; }
        .exp2-row { padding: 22px 0; border-bottom: 1px solid var(--line-2); }
        .exp2-row:first-child { border-top: 1px solid var(--line-2); }
        .exp2-head { display: flex; justify-content: space-between; align-items: baseline; gap: 20px; flex-wrap: wrap; }
        .exp2-co { font-size: 18px; font-weight: 700; letter-spacing: -0.02em; color: var(--ink); }
        .exp2-role { font-size: 15px; color: var(--mute); margin-top: 3px; }
        .exp2-when { font-size: 15px; color: var(--mute); font-variant-numeric: tabular-nums; white-space: nowrap; }
        .exp2-wins { list-style: none; display: flex; flex-direction: column; gap: 6px; margin-top: 14px; padding: 0; }
        .exp2-wins li { font-size: 14.5px; color: var(--mute-2); line-height: 1.5; padding-left: 15px; position: relative; }
        .exp2-wins li::before { content: '↑'; position: absolute; left: 0; }

        .photo-marquee { overflow: hidden; margin-top: 24px; width: 100%; }
        .photo-marquee-track { display: flex; gap: 12px; width: max-content; animation: photoMarquee 45s linear infinite; padding: 0 32px; }
        .photo-marquee-track:hover { animation-play-state: paused; }
        .photo-marquee-track img { flex-shrink: 0; width: 200px; height: 260px; object-fit: cover; border-radius: 0; }
        @keyframes photoMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) { .photo-marquee-track { animation: none; } }

        @media (max-width: 760px) {
          .split { grid-template-columns: 1fr; gap: 18px; }
          .about-photo { max-width: 100%; }
          .give-grid { grid-template-columns: 1fr 1fr; }
          .principle-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  )
}
