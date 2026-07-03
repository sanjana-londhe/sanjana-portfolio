import Image from 'next/image'
import AnimateIn from '@/components/ui/AnimateIn'

const LOGOS = [
  { src: '/images/logos/futureagi.png', alt: 'FutureAGI', width: 101, height: 53 },
  { src: '/images/logos/flyfinai.png', alt: 'FlyFin AI', width: 66, height: 35 },
  { src: '/images/logos/rigi.png', alt: 'Rigi', width: 66, height: 35 },
  { src: '/images/logos/goodglammgroup.png', alt: 'The Good Glamm Group', width: 66, height: 35 },
  { src: '/images/logos/scoopwhoop.jpg', alt: 'ScoopWhoop', width: 56, height: 32 },
  { src: '/images/logos/popxo.jpg', alt: 'POPxo', width: 73, height: 28 },
  { src: '/images/logos/babychakra.png', alt: 'BabyChakra', width: 99, height: 40 },
  { src: '/images/logos/sirona.png', alt: 'Sirona', width: 90, height: 45 },
]

export default function IntroStatement() {
  return (
    <>
      <section style={{
        padding: '84px 32px',
        maxWidth: 1180,
        margin: '0 auto',
        minHeight: 'calc(100vh - 60px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}>
        <div className="hero-text" style={{ maxWidth: '80%' }}>
          <AnimateIn delay={0}>
            <div className="hero-avatar" style={{ position: 'relative', width: 148, height: 100, borderRadius: 8, overflow: 'hidden', marginBottom: 24, border: '1px solid var(--line-2)' }}>
              <Image
                src="/images/home-hero-2.jpg"
                alt="Sanjana"
                fill
                priority
                className="hero-avatar-default"
                style={{ objectFit: 'cover', objectPosition: 'center' }}
              />
              <Image
                src="/images/hero-hover-rainbow.jpg"
                alt=""
                fill
                className="hero-avatar-hover"
                style={{ objectFit: 'cover', objectPosition: 'center' }}
              />
            </div>
          </AnimateIn>

          <AnimateIn delay={0.08}>
            <h1 className="serif" style={{
              fontWeight: 700,
              fontSize: 'clamp(30px, 6vw, 52px)',
              lineHeight: 1.2,
              letterSpacing: '-0.025em',
              color: 'var(--ink)',
              margin: 0,
              marginBottom: 28,
            }}>
              I&rsquo;m Sanjana, a product designer crafting experiences with{' '}
              <span style={{ background: 'rgba(100,181,246,0.7)', padding: '0 6px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>intention, clarity and curiosity</span>
            </h1>
          </AnimateIn>

          <AnimateIn delay={0.16}>
            <p style={{
              fontSize: 19,
              lineHeight: 1.6,
              color: 'var(--ink)',
              maxWidth: '52ch',
              marginBottom: 28,
            }}>
              On my journey, I designed AI-native products across SaaS, fintech, and developer tools.
            </p>
          </AnimateIn>

          <AnimateIn delay={0.24}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <a href="mailto:sanjanalondhe81@gmail.com" className="cta-pill secondary" style={{ border: '1px solid rgba(0,0,0,0.05)' }}>
                Contact now
              </a>
            </div>
          </AnimateIn>
        </div>

        <style>{`
          @media (max-width: 880px) {
            .hero-text { max-width: 100% !important; }
          }
          .hero-avatar-hover {
            position: absolute;
            inset: 0;
            opacity: 0;
            transition: opacity .35s ease;
          }
          .hero-avatar:hover .hero-avatar-hover {
            opacity: 1;
          }
        `}</style>
      </section>

      <section style={{ padding: '0 32px 80px', maxWidth: 1180, margin: '0 auto' }}>
        <AnimateIn>
          <div className="mono" style={{
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--mute)',
            marginBottom: 24,
          }}>
            Worked for
          </div>
          <div className="logos-marquee-viewport">
            <div className="logos-marquee-track">
              {[...LOGOS, ...LOGOS].map((logo, i) => (
                <div key={`${logo.alt}-${i}`} className="logos-row-item">
                  <div style={{ position: 'relative', width: logo.width * 1.8, height: logo.height * 1.8 }}>
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      fill
                      sizes="200px"
                      style={{ objectFit: 'contain', objectPosition: 'center' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimateIn>

        <style>{`
          .logos-marquee-viewport {
            overflow: hidden;
            width: 100%;
            mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
            -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
          }
          .logos-marquee-track {
            display: flex;
            align-items: center;
            gap: 64px;
            width: max-content;
            animation: logos-scroll 24s linear infinite;
          }
          .logos-marquee-viewport:hover .logos-marquee-track { animation-play-state: paused; }
          .logos-row-item { flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
          @keyframes logos-scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </section>
    </>
  )
}
