import type { Metadata } from 'next'
import Link from 'next/link'
import { timeline } from '@/content/timeline'
import Mark from '@/components/ui/Mark'
import { RulerTicks } from '@/components/ui/Stationery'
import SkillsSection from '@/components/home/SkillsSection'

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

const POLAROIDS = [
  { caption: 'studio · 2025',     rot: -3,   accent: 'linear-gradient(135deg, #F1D0CB 0%, #B23A2A 100%)', glyph: 'S' },
  { caption: 'on shipping day',   rot: 1.5,  accent: 'linear-gradient(135deg, #F3E6A1 0%, #6C7A3F 100%)', glyph: 'L' },
  { caption: 'designerly things', rot: -1.5, accent: 'linear-gradient(135deg, #C9D7DE 0%, #3A4E78 100%)', glyph: '◆' },
]


export default function AboutPage() {
  return (
    <article>

      {/* ── HERO ── */}
      <section style={{ padding: '60px 32px 0', maxWidth: 1180, margin: '0 auto' }}>
        <div className="about-hero" style={{
          position: 'relative',
          background: 'linear-gradient(180deg, var(--canvas) 0%, var(--canvas-2) 100%)',
          border: '1px solid var(--line-2)',
          padding: '70px 72px 80px',
          minHeight: 520,
          boxShadow: '0 1px 0 rgba(255,255,255,.7) inset, 0 20px 50px -28px rgba(20,20,15,.18)',
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: 56,
          alignItems: 'center',
        }}>
          <RulerTicks />
          <span aria-hidden style={{ position: 'absolute', top: 22, left: 22, width: 6, height: 6, borderRadius: '50%', background: 'var(--paint-r)' }} />
          <span aria-hidden style={{ position: 'absolute', bottom: 18, right: 18, width: 10, height: 10, borderRight: '1px solid var(--mute-2)', borderBottom: '1px solid var(--mute-2)' }} />

          <div>
            <div className="mono" style={{ fontSize: 10.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 20 }}>
              ◆ Product designer · Bangalore
            </div>
            <h1 className="serif" style={{ fontWeight: 400, fontSize: 'clamp(32px, 4.2vw, 58px)', lineHeight: 1.05, letterSpacing: '-0.025em' }}>
              Designer.{' '}<em style={{ fontStyle: 'normal', color: 'var(--paint-r)' }}>Thinker.</em>{' '}Doodler.
            </h1>
            <p style={{ marginTop: 24, fontSize: 16, lineHeight: 1.7, color: 'var(--ink-2)', maxWidth: '50ch' }}>
              Hi, I&rsquo;m Sanjana. When I&rsquo;m not pushing pixels, you&rsquo;ll probably find me doodling in a notebook, collecting random stickers, reading fiction, or convincing friends to spend a Sunday morning at Cubbon Park.
            </p>
            <p style={{ marginTop: 16, fontSize: 16, lineHeight: 1.7, color: 'var(--ink-2)', maxWidth: '50ch' }}>
              I believe the best products come from paying attention to people, to details, and to the tiny moments that often go unnoticed. That mindset shapes both my work and the way I move through the world.
            </p>
            <a href="mailto:sanjanalondhe81@gmail.com" className="cta-pill" style={{ marginTop: 32, display: 'inline-block' }}>
              Say hello
            </a>
          </div>

          <div style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '3 / 4',
            overflow: 'hidden',
            border: '1px solid var(--line-2)',
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about-hero.jpg"
              alt="Sanjana"
              style={{ width: '100%', height: '115%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
            />
            {/* corner brackets */}
            <span aria-hidden style={{ position: 'absolute', top: 14, left: 14, width: 18, height: 18, borderTop: '2px solid rgba(255,255,255,.7)', borderLeft: '2px solid rgba(255,255,255,.7)' }} />
            <span aria-hidden style={{ position: 'absolute', top: 14, right: 14, width: 18, height: 18, borderTop: '2px solid rgba(255,255,255,.7)', borderRight: '2px solid rgba(255,255,255,.7)' }} />
            <span aria-hidden style={{ position: 'absolute', bottom: 14, left: 14, width: 18, height: 18, borderBottom: '2px solid rgba(255,255,255,.7)', borderLeft: '2px solid rgba(255,255,255,.7)' }} />
            <span aria-hidden style={{ position: 'absolute', bottom: 14, right: 14, width: 18, height: 18, borderBottom: '2px solid rgba(255,255,255,.7)', borderRight: '2px solid rgba(255,255,255,.7)' }} />
            {/* label */}
            <div className="mono" style={{
              position: 'absolute', bottom: 18, left: 0, right: 0,
              textAlign: 'center',
              fontSize: 9.5, letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,.8)',
            }}>
              Sanjana · Bangalore · 2025
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <SkillsSection />

      {/* ── TIMELINE ── */}
      <section style={{ padding: '0 32px 80px', maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 32, marginBottom: 56, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: '32ch' }}>
            <h2 className="serif" style={{ fontWeight: 400, fontSize: 'clamp(32px, 4.2vw, 58px)', lineHeight: 1.05, letterSpacing: '-0.025em' }}>
              Where I&rsquo;ve <Mark color="var(--paint-g)" rotate={1}><span style={{ color: 'var(--paper)' }}>been.</span></Mark>
            </h2>
          </div>
          <a href="/download/sanjana_londhe_resume.pdf" className="cta-pill">Download résumé</a>
        </div>

        <div style={{
          background: 'linear-gradient(180deg, var(--canvas) 0%, var(--canvas-2) 100%)',
          border: '1px solid var(--line-2)',
          boxShadow: '0 1px 0 rgba(255,255,255,.7) inset',
        }}>
          {timeline.map((t, i) => (
            <div key={`${t.company}-${t.role}-${i}`} style={{
              display: 'grid', gridTemplateColumns: '1fr auto',
              gap: '4px 40px', padding: '28px 36px',
              borderBottom: i < timeline.length - 1 ? '1px solid var(--line-2)' : 'none',
              alignItems: 'start',
            }} className="tl-row">
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 6, flexWrap: 'wrap' }}>
                  <h3 className="serif" style={{ fontWeight: 400, fontSize: 24, lineHeight: 1.15, letterSpacing: '-0.015em', color: 'var(--ink)' }}>{t.company}</h3>
                  <span className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--paint-r)', fontWeight: 500 }}>{t.role}</span>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--mute)', maxWidth: '64ch', marginBottom: t.highlights ? 14 : 0 }}>{t.description}</p>
                {t.highlights && (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {t.highlights.map((h, hi) => (
                      <li key={hi} style={{ display: 'flex', gap: 10, alignItems: 'baseline', fontSize: 13.5, lineHeight: 1.55, color: 'var(--ink-2)', maxWidth: '64ch' }}>
                        <span style={{ color: 'var(--paint-r)', flexShrink: 0, fontSize: 10 }}>↑</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="mono" style={{ fontSize: 10.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--mute)', fontWeight: 500, whiteSpace: 'nowrap', paddingTop: 4 }}>
                {t.dateRange}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── OFF-SCREEN HOURS ── */}
      <section style={{ padding: '0 32px 40px', maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 32, marginBottom: 0, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: '32ch' }}>
            <h2 className="serif" style={{ fontWeight: 400, fontSize: 'clamp(32px, 4.2vw, 58px)', lineHeight: 1.05, letterSpacing: '-0.025em' }}>
              Off-screen <Mark color="var(--paint-o)" rotate={-1.5}><span style={{ color: 'var(--paper)' }}>hours.</span></Mark>
            </h2>
          </div>
          <p className="section-subtext" style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--mute)', maxWidth: '32ch', textAlign: 'right' }}>
            Places I&rsquo;ve been, things I collect, moments I keep.
          </p>
        </div>
      </section>

      {/* ── IMAGE CAROUSEL ── */}
      <section style={{ padding: '32px 0 100px', overflow: 'hidden',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
        maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
      }}>
        {[GALLERY.slice(0, 8), GALLERY.slice(8, 16)].map((row, ri) => (
          <div key={ri} className={`img-track img-track-${ri}`} style={{ display: 'flex', gap: 16, width: 'max-content', marginBottom: ri === 0 ? 16 : 0 }}>
            {[...row, ...row].map((src, i) => (
              <div key={i} style={{ width: 300, aspectRatio: '12 / 10', flexShrink: 0, overflow: 'hidden' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            ))}
          </div>
        ))}
        <style>{`
          @keyframes scroll-left {
            0%   { transform: translateX(0); }
            100% { transform: translateX(calc(-300px * 8 - 16px * 8)); }
          }
          @keyframes scroll-right {
            0%   { transform: translateX(calc(-300px * 8 - 16px * 8)); }
            100% { transform: translateX(0); }
          }
          .img-track-0 { animation: scroll-left 38s linear infinite; }
          .img-track-1 { animation: scroll-right 38s linear infinite; }
          .img-track:hover { animation-play-state: paused; }
        `}</style>
      </section>

      <style>{`
        @media (max-width: 880px) {
          .about-hero { grid-template-columns: 1fr !important; padding: 48px 36px !important; }
          .tl-row { grid-template-columns: 1fr !important; }
          .section-subtext { text-align: left !important; }
        }
      `}</style>
    </article>
  )
}

/* ─── POLAROID STACK ─── */
function PolaroidStack() {
  return (
    <div style={{
      position: 'relative',
      minHeight: 420,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {POLAROIDS.map((p, i) => (
        <div key={p.caption} style={{
          position: 'absolute',
          width: 240, height: 290,
          background: 'var(--porcelain)',
          border: '1px solid rgba(20,20,15,.15)',
          padding: '14px 14px 0',
          transform: `rotate(${p.rot}deg) translate(${(i - 1) * 18}px, ${i * 10}px)`,
          boxShadow: '0 18px 32px -20px rgba(20,20,15,.32), 0 4px 6px rgba(20,20,15,.08)',
          zIndex: i,
          transition: 'transform .4s ease',
        }} className={`pl-${i}`}>
          {/* photo area */}
          <div style={{
            width: '100%',
            aspectRatio: '1',
            background: p.accent,
            position: 'relative',
            overflow: 'hidden',
          }}>
            <span aria-hidden style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(60% 40% at 40% 25%, rgba(255,255,255,.32), transparent 70%)',
            }} />
            <span className="serif" style={{
              position: 'absolute', inset: 0,
              display: 'grid', placeItems: 'center',
              fontSize: 96, fontStyle: 'normal',
              color: 'rgba(20,20,15,.65)',
              lineHeight: 1,
            }}>{p.glyph}</span>
          </div>
          {/* caption */}
          <div className="serif" style={{
            padding: '12px 4px 0',
            fontSize: 14, fontStyle: 'normal',
            color: 'var(--mute)',
            textAlign: 'center',
          }}>
            {p.caption}
          </div>
          {/* date stamp */}
          <div className="mono" style={{
            position: 'absolute', top: 22, right: 18,
            fontSize: 8, letterSpacing: '0.06em',
            color: 'rgba(20,20,15,.45)',
          }}>
            · {String(i + 1).padStart(2, '0')} ·
          </div>
        </div>
      ))}
      <style>{`
        .pl-0:hover, .pl-1:hover, .pl-2:hover {
          transform: rotate(0) translate(0,-6px) !important;
          z-index: 10 !important;
        }
      `}</style>
    </div>
  )
}


