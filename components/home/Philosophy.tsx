'use client'

import { useState } from 'react'
import Image from 'next/image'
import AnimateIn from '@/components/ui/AnimateIn'
import Mark from '@/components/ui/Mark'

const PRINCIPLES = [
  {
    n: '01',
    title: 'Ask better questions.',
    body: 'Good design starts with understanding the problem.',
    flip: 'Go watch a sunset.',
    gradient: 'linear-gradient(135deg, #BFD7FF 0%, #6E9BFF 55%, #3B6FE0 100%)',
    image: '/images/principle-1.jpg' as string | undefined,
    video: undefined as string | undefined,
  },
  {
    n: '02',
    title: 'Learn by shipping.',
    body: 'I prefer real feedback over assumptions.',
    flip: 'Book the vacation.',
    gradient: 'linear-gradient(135deg, #FFD2E6 0%, #FF8FC0 55%, #E0529A 100%)',
    image: '/images/principle-2.jpg' as string | undefined,
    video: undefined as string | undefined,
  },
  {
    n: '03',
    title: 'Make it easy to explain.',
    body: 'If it’s confusing to describe, it’s probably confusing to use.',
    flip: 'Take a deep breath.',
    gradient: 'linear-gradient(135deg, #D7E4D9 0%, #9CB8A2 55%, #6E8F76 100%)',
    image: '/images/principle-3.jpg' as string | undefined,
    video: undefined as string | undefined,
  },
  {
    n: '04',
    title: 'Notice the small things.',
    body: 'The details are often what people remember.',
    flip: 'Create fun things.',
    gradient: 'linear-gradient(135deg, #E5D9FF 0%, #B89CFF 55%, #8A5FE0 100%)',
    image: '/images/principle-4.jpg' as string | undefined,
    video: undefined as string | undefined,
  },
]

export default function Philosophy() {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({})

  return (
    <section id="philosophy" style={{
      padding: '80px 32px 120px',
      maxWidth: 1180,
      margin: '0 auto',
    }}>
      <AnimateIn>
        <div style={{ marginBottom: 48 }}>
          <h2 className="serif" style={{
            fontWeight: 700,
            fontSize: 'clamp(28px, 3.4vw, 46px)',
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
          }}>
            How I like to <Mark color="var(--paint-p)" rotate={1}><span style={{ color: 'var(--paper)' }}>work.</span></Mark>
          </h2>
          <p style={{
            marginTop: 14,
            fontSize: 16,
            lineHeight: 1.6,
            color: 'var(--mute)',
            maxWidth: '46ch',
          }}>
            A few principles that guide how I think, build, and ship.
          </p>
        </div>
      </AnimateIn>

      <div className="principle-grid">
        {PRINCIPLES.map((p, i) => {
          return (
            <AnimateIn key={p.n} delay={i * 0.07}>
              <div
                className={`principle-flip${flipped[p.n] ? ' is-flipped' : ''}`}
                onClick={() => setFlipped(f => ({ ...f, [p.n]: !f[p.n] }))}
                role="button"
                tabIndex={0}
              >
                <div className="principle-flip-inner">
                  <div className="principle-card principle-front">
                    {p.video ? (
                      <video
                        className="principle-bg"
                        src={p.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                    ) : p.image ? (
                      <Image className="principle-bg" src={p.image} alt="" fill sizes="(max-width: 980px) 50vw, 25vw" />
                    ) : (
                      <div className="principle-bg" style={{ background: p.gradient }} />
                    )}
                    <div className="principle-scrim" />

                    <div className="principle-body">
                      <h3 className="serif" style={{ fontWeight: 600, fontSize: 21, lineHeight: 1.2, letterSpacing: '-0.01em', color: '#fff', marginBottom: 10 }}>
                        {p.title}
                      </h3>
                      <p style={{ fontSize: 14, lineHeight: 1.55, color: 'rgba(255,255,255,.85)', margin: 0 }}>
                        {p.body}
                      </p>
                    </div>
                  </div>

                  <div className="principle-card principle-back">
                    {p.video ? (
                      <video
                        className="principle-bg"
                        src={p.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                    ) : p.image ? (
                      <Image className="principle-bg" src={p.image} alt="" fill sizes="(max-width: 980px) 50vw, 25vw" />
                    ) : (
                      <div className="principle-bg" style={{ background: p.gradient }} />
                    )}
                    <div className="principle-scrim principle-scrim-back" />
                    <span className="principle-flip-text">{p.flip}</span>
                  </div>
                </div>
              </div>
            </AnimateIn>
          )
        })}
      </div>

      <style>{`
        .principle-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        .principle-flip {
          height: 320px;
          perspective: 1400px;
          cursor: pointer;
          border-radius: 20px;
          overflow: hidden;
        }
        .principle-flip-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transition: transform .6s cubic-bezier(.4, .2, .2, 1);
          -webkit-transform-style: preserve-3d;
          transform-style: preserve-3d;
        }
        .principle-flip:hover .principle-flip-inner,
        .principle-flip.is-flipped .principle-flip-inner {
          transform: rotateY(180deg);
        }
        .principle-card {
          position: absolute;
          inset: 0;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          -webkit-transform: translateZ(0);
          transform: translateZ(0);
          padding: 22px;
          display: flex;
          flex-direction: column;
        }
        .principle-back {
          transform: rotateY(180deg);
          align-items: center;
          justify-content: center;
        }
        .principle-scrim-back {
          background: rgba(0,0,0,.45);
        }
        .principle-flip-text {
          position: relative;
          z-index: 1;
          font-family: var(--font-caveat), cursive;
          font-weight: 700;
          font-size: 34px;
          color: #fff;
          text-align: center;
          padding: 0 16px;
        }
        .principle-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .principle-scrim {
          position: absolute;
          inset: 0;
          background:
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),
            linear-gradient(180deg, rgba(0,0,0,.15) 0%, rgba(0,0,0,.6) 100%);
          background-size: 240px 240px, 100% 100%;
          mix-blend-mode: normal;
        }
        .principle-body {
          position: relative;
          z-index: 1;
          margin-top: auto;
        }
        @media (max-width: 980px) {
          .principle-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 540px) {
          .principle-grid { grid-template-columns: 1fr; }
          .principle-flip { height: 220px; }
        }
      `}</style>
    </section>
  )
}
