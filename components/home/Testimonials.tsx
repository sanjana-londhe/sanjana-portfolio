import Image from 'next/image'
import { testimonials } from '@/content/testimonials'
import AnimateIn from '@/components/ui/AnimateIn'

const CARD_IMAGES = [
  '/images/principle-1.jpg',
  '/images/principle-2.jpg',
  '/images/principle-3.jpg',
  '/images/principle-4.jpg',
]

export default function Testimonials() {
  return (
    <section id="testimonials" style={{ padding: '80px 0 120px' }}>
      <AnimateIn>
        <div style={{ marginBottom: 48, maxWidth: 1180, margin: '0 auto 48px', padding: '0 32px' }}>
          <h2 className="serif" style={{
            fontWeight: 700,
            fontSize: 'clamp(28px, 3.4vw, 46px)',
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
          }}>
            Some kind words.
          </h2>
          <p style={{
            marginTop: 14,
            fontSize: 16,
            lineHeight: 1.6,
            color: 'var(--mute)',
            maxWidth: '46ch',
          }}>
            What people I&rsquo;ve worked with have to say.
          </p>
        </div>
      </AnimateIn>

      <AnimateIn>
        <div className="t-marquee-viewport">
          <div className="t-marquee-track">
            {[...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="t-card">
                <Image className="t-card-bg" src={CARD_IMAGES[i % CARD_IMAGES.length]} alt="" fill sizes="(max-width: 600px) 86vw, 380px" />
                <div className="t-content">
                  <p className="t-quote">&ldquo;{t.quote}&rdquo;</p>
                  <div className="t-foot">
                    <span className="t-name">{t.name}</span>
                    <span className="t-title">&nbsp;&middot; {t.title}, {t.company}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimateIn>

      <style>{`
        .t-marquee-viewport {
          overflow: hidden;
          width: 100%;
          max-width: 100%;
          padding: 4px 0 8px;
          mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
        }
        .t-marquee-track {
          display: flex;
          gap: 20px;
          width: max-content;
          animation: t-scroll 36s linear infinite;
        }
        .t-marquee-viewport:hover .t-marquee-track {
          animation-play-state: paused;
        }
        @keyframes t-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .t-card {
          position: relative;
          flex-shrink: 0;
          width: min(380px, 86vw);
          display: flex;
          flex-direction: column;
          padding: 36px 20px;
          overflow: hidden;
          border: 1px solid rgba(0,0,0,.06);
          border-radius: 24px;
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .t-card-bg {
          object-fit: cover;
          z-index: 0;
        }
        .t-marquee-track:hover .t-card:not(:hover) {
          opacity: .5;
          filter: blur(.5px);
        }
        .t-card:hover {
          transform: translateY(-4px);
          box-shadow: rgba(0, 0, 0, 0.08) 0px 16px 32px -12px;
        }
        .t-content {
          position: relative;
          z-index: 1;
          flex: 1;
          display: flex;
          flex-direction: column;
          background: #fff;
          border-radius: 18px;
          padding: 24px;
        }
        .t-quote {
          flex: 1;
          font-size: 15.5px;
          line-height: 1.65;
          letter-spacing: -0.005em;
          color: var(--ink);
          margin: 0;
        }
        .t-foot {
          margin-top: 16px;
        }
        .t-name { font-size: 14px; font-weight: 600; letter-spacing: -0.01em; color: var(--ink); }
        .t-title { font-size: 13px; color: var(--mute); }
      `}</style>
    </section>
  )
}
