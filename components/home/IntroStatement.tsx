'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import AnimateIn from '@/components/ui/AnimateIn'
import { useIsMobile } from '@/lib/hooks/useIsMobile'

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
  const videoRef = useRef<HTMLVideoElement>(null)
  const isMobile = useIsMobile()

  useEffect(() => {
    const video = videoRef.current
    if (!video || isMobile) return
    video.muted = true
    video.defaultMuted = true
    video.setAttribute('muted', '')
    video.setAttribute('webkit-playsinline', 'true')
    video.playbackRate = 0.5
    const playPromise = video.play()
    if (playPromise) playPromise.catch(() => {})
  }, [isMobile])

  return (
    <>
      <section className="hero-full" style={{
        position: 'relative',
        marginTop: -108,
        paddingTop: 108,
        minHeight: 'calc(88vh + 108px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>
        {isMobile ? (
          <img
            alt=""
            src="/images/hero-bg-poster.jpg"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              filter: 'saturate(1.25) brightness(1.03)',
            }}
          />
        ) : (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/hero-bg-poster.jpg"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              filter: 'saturate(1.25) brightness(1.03)',
            }}
          >
            <source src="/videos/hero-bg.mp4" type="video/mp4" />
          </video>
        )}
        <div className="hero-scrim" />
        <div className="hero-bottom-fade" />

        <div className="hero-text-wrap" style={{ position: 'relative', zIndex: 1, textAlign: 'center', width: '70%', margin: '0 auto', boxSizing: 'border-box', padding: '0 32px' }}>
          <AnimateIn delay={0}>
            <div className="hero-eyebrow">
              <span aria-hidden>✦</span> Product Designer
            </div>
          </AnimateIn>

          <AnimateIn delay={0.08}>
            <h1 className="serif" style={{
              fontWeight: 700,
              fontSize: 'clamp(32px, 6vw, 56px)',
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              color: 'var(--ink)',
              margin: 0,
              marginBottom: 22,
            }}>
              I&rsquo;m Sanjana,<br />Crafting experiences with intention, clarity, and curiosity
            </h1>
          </AnimateIn>

          <AnimateIn delay={0.16}>
            <p style={{
              fontSize: 19,
              lineHeight: 1.6,
              color: 'var(--ink-2)',
              maxWidth: '52ch',
              margin: '0 auto',
              marginBottom: 36,
            }}>
              5+ years of experience building AI-native products across SaaS, fintech, and ecommerce.
            </p>
          </AnimateIn>

          <AnimateIn delay={0.24}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, flexWrap: 'wrap' }}>
              <Link href="/work" className="hero-primary-btn">
                See my work
              </Link>
            </div>
          </AnimateIn>
        </div>

        <style>{`
          @media (max-width: 880px) {
            .hero-text-wrap { width: 100% !important; }
          }
          .hero-scrim {
            position: absolute;
            inset: 0;
            background: radial-gradient(55% 50% at 50% 42%, rgba(255,255,255,.5) 0%, rgba(255,255,255,.28) 55%, rgba(255,255,255,.08) 100%);
          }
          .hero-bottom-fade {
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            height: 22%;
            background: linear-gradient(to bottom, rgba(255,255,255,0) 0%, var(--paper) 100%);
          }
          .hero-eyebrow {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-size: 13px;
            font-weight: 500;
            color: var(--ink);
            background: rgba(255,255,255,.7);
            border: 1px solid rgba(21,35,63,.12);
            padding: 7px 16px;
            border-radius: 999px;
            margin-bottom: 22px;
          }
          .hero-primary-btn {
            display: inline-flex;
            align-items: center;
            height: 48px;
            padding: 0 26px;
            background: #fff;
            color: var(--ink);
            font-size: 15px;
            font-weight: 600;
            border-radius: 12px;
            border: 1px solid rgba(21,35,63,.06);
            box-shadow: 0 8px 20px rgba(21,35,63,.15);
            transition: transform .15s ease, box-shadow .15s ease;
          }
          .hero-primary-btn:hover {
            transform: translateY(-1px);
            box-shadow: 0 12px 26px rgba(21,35,63,.2);
          }
        `}</style>
      </section>

      <section style={{ padding: '64px 32px 80px', maxWidth: 1180, margin: '0 auto' }}>
        <AnimateIn>
          <div style={{
            fontFamily: 'var(--font-inter), "Inter", sans-serif',
            fontSize: 15,
            fontWeight: 400,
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
