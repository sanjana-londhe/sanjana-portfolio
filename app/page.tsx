import { projects } from '@/content/projects'
import FeaturedWorkCard from '@/components/home/FeaturedWorkCard'
import TestimonialCarousel from '@/components/home/TestimonialCarousel'
import UICarousel from '@/components/ui/UICarousel'

const FEATURED = ['workbench', 'agent-simulation', 'orin']

export default function HomePage() {
  const featured = FEATURED.map(slug => projects.find(p => p.slug === slug)).filter(Boolean) as typeof projects

  return (
    <>
      <section style={{ padding: '56px 32px 0', maxWidth: 1180, margin: '0 auto' }}>
        <div className="split hero-row">
          <div />
          <div>
            <p className="hero-copy">
              Sanjana is a Bangalore-based product designer exploring how design and AI shape the way people build and ship.
              <span className="fade"> Her work blends clarity, structure, and craft — always built on curiosity and care.</span>
            </p>
            <div className="hero-links">
              <a href="#contact">Get in touch →</a>
            </div>
          </div>
        </div>

        <div className="split" style={{ marginTop: 56 }}>
          <div className="label">Featured work<span className="sub">2025 — 2026</span></div>
          <div>
            {featured.map((p, i) => (
              <div key={p.slug} className="proj" style={{ marginTop: i === 0 ? 40 : 56 }}>
                <FeaturedWorkCard project={p} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 32px', maxWidth: 1180, margin: '0 auto' }}>
        <div className="split">
          <div className="label">Some kind words<span className="sub">What people I&rsquo;ve worked with have to say.</span></div>
          <div>
            <TestimonialCarousel />
          </div>
        </div>
      </section>

      <UICarousel />

      <style>{`
        .split { display: grid; grid-template-columns: 190px 1fr; gap: 40px; align-items: start; }
        .split > div { min-width: 0; }
        .split .label { font-size: 17px; color: var(--ink); }
        .split .label .sub { display: block; margin-top: 4px; color: var(--mute); font-size: 16px; }
        .hero-row { padding-top: 56px; align-items: start; }
        .hero-copy { font-size: clamp(26px, 3.2vw, 38px); line-height: 1.4; letter-spacing: -0.03em; max-width: 56ch; font-weight: 500; color: var(--ink); }
        .hero-copy .fade { color: var(--mute); font-weight: 400; }
        .hero-links { display: flex; justify-content: space-between; gap: 36px; margin-top: 28px; font-size: 17px; font-weight: 500; }
        .hero-links a { display: inline-flex; align-items: center; gap: 6px; color: var(--ink); border-bottom: 1px solid var(--ink); padding-bottom: 2px; }
        .hero-links a:hover { gap: 10px; transition: gap .15s ease; }
        @media (max-width: 760px) {
          .split { grid-template-columns: 1fr; gap: 18px; }
        }
      `}</style>
    </>
  )
}
