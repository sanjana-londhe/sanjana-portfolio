import Image from 'next/image'
import AnimateIn from '@/components/ui/AnimateIn'

const LOGOS = [
  { src: '/images/logos/futureagi.png', alt: 'FutureAGI', width: 101, height: 53 },
  { src: '/images/logos/flyfinai.png', alt: 'FlyFin AI', width: 66, height: 35 },
  { src: '/images/logos/rigi.png', alt: 'Rigi', width: 66, height: 35 },
  { src: '/images/logos/goodglammgroup.png', alt: 'The Good Glamm Group', width: 66, height: 35 },
]

export default function IntroStatement() {
  return (
    <section style={{
      padding: '60px 32px 120px',
      maxWidth: 1180,
      margin: '0 auto',
    }}>
      <div className="hero-text" style={{ marginBottom: 64 }}>
        <AnimateIn delay={0}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <span className="mono" style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--mute)',
            }}>
              I&rsquo;m Sanjana
            </span>
            <span aria-hidden style={{ width: 3, height: 3, borderRadius: '50%', background: 'var(--mute-2)' }} />
            <span className="mono" style={{ fontSize: 12, color: 'var(--mute)' }}>/2026</span>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.08}>
          <h1 className="serif" style={{
            fontWeight: 700,
            fontSize: 'clamp(36px, 5vw, 64px)',
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
            maxWidth: '18ch',
            margin: 0,
            marginBottom: 22,
          }}>
            Designing products that make sense.
          </h1>
        </AnimateIn>

        <AnimateIn delay={0.16}>
          <p style={{
            fontSize: 17,
            lineHeight: 1.6,
            color: 'var(--mute)',
            maxWidth: '52ch',
            marginBottom: 28,
          }}>
            Product designer with 4.5+ years across AI, fintech, and consumer products.
          </p>
        </AnimateIn>

        <AnimateIn delay={0.24}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <a href="mailto:sanjanalondhe81@gmail.com" className="cta-pill">
              Contact now
            </a>
          </div>
        </AnimateIn>
      </div>

      <div className="hero-split">
        <AnimateIn delay={0.3} direction="left" style={{ height: '100%' }}>
          <div className="testimonial-panel">
            <div className="mono" style={{
              fontSize: 10.5,
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--mute)',
              marginBottom: 24,
            }}>
              ◆ What I&rsquo;m up to now
            </div>
            <p className="serif" style={{
              fontSize: 19,
              lineHeight: 1.4,
              letterSpacing: '-0.01em',
              color: 'var(--ink)',
              margin: 0,
              marginBottom: 28,
            }}>
              Building agent observability and evaluation tools — where design decisions directly shape how trustworthy an AI product feels.
            </p>
            <div style={{ marginTop: 'auto' }}>
              <div className="mono" style={{
                fontSize: 10.5,
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--mute)',
                marginBottom: 12,
              }}>
                Worked for
              </div>
              <div className="logos-marquee-viewport">
                <div className="logos-marquee-track">
                  {[...LOGOS, ...LOGOS].map((logo, i) => (
                    <div key={`${logo.alt}-${i}`} style={{ position: 'relative', width: logo.width, height: logo.height, flexShrink: 0 }}>
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        fill
                        sizes={`${logo.width}px`}
                        style={{ objectFit: 'contain', objectPosition: 'left center' }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.38} direction="right" style={{ height: '100%' }}>
          <div className="photo-panel">
            <Image
              src="/images/home-hero.jpg"
              alt="Sanjana"
              fill
              priority
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
          </div>
        </AnimateIn>
      </div>

      <style>{`
        .hero-split {
          display: grid;
          grid-template-columns: 45% 55%;
          gap: 24px;
          align-items: stretch;
        }
        .testimonial-panel {
          background: var(--porcelain);
          border: 1px solid var(--line);
          border-radius: 16px;
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          min-width: 0;
          height: 100%;
          overflow: hidden;
        }
        .photo-panel {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          min-height: 420px;
          height: 100%;
          border: 1px solid var(--line-2);
          min-width: 0;
        }
        .logos-marquee-viewport {
          overflow: hidden;
          width: 100%;
          mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
        }
        .logos-marquee-track {
          display: flex;
          align-items: center;
          gap: 32px;
          width: max-content;
          animation: logos-scroll 16s linear infinite;
        }
        .logos-marquee-viewport:hover .logos-marquee-track { animation-play-state: paused; }
        @keyframes logos-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (max-width: 880px) {
          .hero-split { grid-template-columns: 1fr !important; }
          .photo-panel { display: none; }
        }
      `}</style>
    </section>
  )
}
