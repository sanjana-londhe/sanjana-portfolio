import type { Metadata } from 'next'
import Link from 'next/link'
import { timeline } from '@/content/timeline'

export const metadata: Metadata = {
  title: 'About — Sanjana Londhe',
  description: 'About Sanjana Londhe — senior product designer, Bombay → San Francisco.',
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

const TOOLS = [
  { name: 'Figma',   logo: 'https://cdn.brandfetch.io/figma.com/w/64/h/64' },
  { name: 'Framer',  logo: 'https://cdn.brandfetch.io/framer.com/w/64/h/64' },
  { name: 'Linear',  logo: 'https://cdn.brandfetch.io/linear.app/w/64/h/64' },
  { name: 'Notion',  logo: 'https://cdn.brandfetch.io/notion.so/w/64/h/64' },
  { name: 'Claude Code', logo: 'https://cdn.brandfetch.io/claude.ai/w/64/h/64' },
  { name: 'Cursor',  logo: 'https://cdn.brandfetch.io/cursor.com/w/64/h/64' },
  { name: 'VS Code', logo: 'https://cdn.brandfetch.io/visualstudio.com/w/64/h/64' },
  { name: 'FigJam',  logo: 'https://cdn.brandfetch.io/figma.com/w/64/h/64' },
]

const SKILLS = {
  Methods: ['User research', 'Design systems', 'Prototyping', 'Workshop facilitation', 'Funnel analysis', 'IA', '0→1'],
  Domains: ['B2B SaaS', 'Fintech', 'AI tooling', 'Mobile commerce', 'Internal tooling', 'Evaluation'],
}
const SKILL_BG: Record<string, string> = {
  Methods: 'var(--note-p)', Domains: 'var(--note-b)',
}
const SKILL_ROT: Record<string, number> = {
  Methods: 0.6, Domains: -0.3,
}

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
      <section style={{ padding: '60px 32px 60px', maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 32, marginBottom: 32, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: '32ch' }}>
            <h2 className="serif" style={{ fontWeight: 400, fontSize: 'clamp(36px, 4.5vw, 60px)', lineHeight: 1.02, letterSpacing: '-0.025em' }}>
              What I bring to <em style={{ fontStyle: 'normal', color: 'var(--paint-b)' }}>the team.</em>
            </h2>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--mute)', maxWidth: '32ch', textAlign: 'right' }}>
            Tools I reach for, methods I rely on, and the domains I know well.
          </p>
        </div>
        <div className="divider" style={{ marginBottom: 40 }} />

        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>

          {/* ── Tools — logo grid ── */}
          <article style={{
            padding: '32px 26px',
            background: 'var(--note-y)',
            transform: 'rotate(-0.5deg)',
            boxShadow: '0 1px 0 rgba(255,255,255,.4) inset, 0 12px 22px -14px rgba(0,0,0,.22), 0 2px 4px rgba(0,0,0,.04)',
            position: 'relative', overflow: 'hidden', minHeight: 320,
          }}>
            <span aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 24, background: 'linear-gradient(180deg, rgba(0,0,0,.07) 0%, rgba(0,0,0,0) 100%)' }} />
            <h3 className="mono" style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(0,0,0,.55)', marginBottom: 22 }}>
              ◆ Tools
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px 16px' }}>
              {TOOLS.map(t => (
                <div key={t.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={t.logo}
                    alt={t.name}
                    width={32}
                    height={32}
                    style={{ display: 'block', borderRadius: 6 }}
                  />
                  <span className="mono" style={{ fontSize: 8.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(20,20,15,.6)', textAlign: 'center' }}>
                    {t.name}
                  </span>
                </div>
              ))}
            </div>
          </article>

          {/* ── Methods + Domains ── */}
          {Object.entries(SKILLS).map(([group, items]) => (
            <article key={group} style={{
              padding: '32px 26px',
              background: SKILL_BG[group],
              transform: `rotate(${SKILL_ROT[group]}deg)`,
              boxShadow: '0 1px 0 rgba(255,255,255,.4) inset, 0 12px 22px -14px rgba(0,0,0,.22), 0 2px 4px rgba(0,0,0,.04)',
              position: 'relative', overflow: 'hidden', minHeight: 320,
            }}>
              <span aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 24, background: 'linear-gradient(180deg, rgba(0,0,0,.07) 0%, rgba(0,0,0,0) 100%)' }} />
              <h3 className="mono" style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(0,0,0,.55)', marginBottom: 18 }}>
                ◆ {group}
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {items.map(it => (
                  <li key={it} className="serif" style={{ fontSize: 19, lineHeight: 1.3, letterSpacing: '-0.005em', color: 'var(--ink)' }}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section style={{ padding: '0 32px 80px', maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 32, marginBottom: 32, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: '32ch' }}>
            <h2 className="serif" style={{ fontWeight: 400, fontSize: 'clamp(36px, 4.5vw, 60px)', lineHeight: 1.02, letterSpacing: '-0.025em' }}>
              Where I&rsquo;ve <em style={{ fontStyle: 'normal', color: 'var(--paint-g)' }}>been.</em>
            </h2>
          </div>
          <a href="/resume.pdf" className="cta-pill">Download résumé</a>
        </div>
        <div className="divider" style={{ marginBottom: 32 }} />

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
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 32, marginBottom: 32, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: '32ch' }}>
            <h2 className="serif" style={{ fontWeight: 400, fontSize: 'clamp(36px, 4.5vw, 60px)', lineHeight: 1.02, letterSpacing: '-0.025em' }}>
              Off-screen <em style={{ fontStyle: 'normal', color: 'var(--paint-r)' }}>hours.</em>
            </h2>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--mute)', maxWidth: '32ch', textAlign: 'right' }}>
            Places I&rsquo;ve been, things I collect, moments I keep.
          </p>
        </div>
        <div className="divider" />
      </section>

      {/* ── IMAGE CAROUSEL ── */}
      <section style={{ padding: '32px 0 100px', overflow: 'hidden',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
        maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
      }}>
        {[GALLERY.slice(0, 8), GALLERY.slice(8, 16)].map((row, ri) => (
          <div key={ri} className={`img-track img-track-${ri}`} style={{ display: 'flex', gap: 16, width: 'max-content', marginBottom: ri === 0 ? 16 : 0 }}>
            {[...row, ...row].map((src, i) => (
              <div key={i} style={{ width: 300, height: 320, flexShrink: 0, overflow: 'hidden' }}>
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
          .skills-grid { grid-template-columns: 1fr !important; }
          .tl-row { grid-template-columns: 1fr !important; }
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
          background: '#FCFAF3',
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


