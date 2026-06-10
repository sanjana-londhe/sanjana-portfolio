import Image from 'next/image'
import AnimateIn from '@/components/ui/AnimateIn'

const DISKS = [
  {
    id: '01',
    title: 'Orin',
    blurb: 'A quiet productivity surface for the in-between work: capture, plan, and close the loop on the small tasks that never made it onto the big roadmap.',
    href: 'https://orin-hazel.vercel.app',
    plastic: '#1A1A1A',
    plasticHi: '#3A3A33',
    label: '#FCFAF3',
    tag: 'productivity · built with Claude Code',
    tilt: -2.2,
    icon: 'orin',
    preview: '/images/projects/orin-energy.png',
  },
  {
    id: '02',
    title: 'Nook',
    blurb: 'A daily canvas for the small things — photos, moods, music, stickers. A blank day, every day.',
    href: 'https://nook-journal.vercel.app/',
    plastic: '#7BC3A6',
    plasticHi: '#A6D9C0',
    label: '#FCFAF3',
    tag: 'daily canvas · built with Claude Code',
    tilt: 1.6,
    icon: 'nook',
    preview: '/images/projects/nook-preview.svg',
    wip: true,
  },
]

export default function WeekendBuilds({
  heading = 'Experiments with',
  highlight = 'AI agents.',
  subtext = 'Playing with AI.',
}: {
  heading?: string
  highlight?: string
  subtext?: string
}) {
  return (
    <section style={{
      padding: '40px 32px 80px',
      maxWidth: 1180,
      margin: '0 auto',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 32,
        marginBottom: 28,
        flexWrap: 'wrap',
      }}>
        <div style={{ maxWidth: '34ch' }}>
          <h2 className="serif" style={{
            fontWeight: 400,
            fontSize: 'clamp(32px, 4vw, 52px)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
          }}>
            {heading} <em style={{ fontStyle: 'normal', color: 'var(--paint-g)' }}>{highlight}</em>
          </h2>
        </div>
        <p style={{
          fontSize: 14,
          lineHeight: 1.55,
          color: 'var(--mute)',
          maxWidth: '34ch',
          textAlign: 'right',
        }}>
          {subtext}
        </p>
      </div>

      {/* shelved floppies row */}
      <div className="disks-shelf" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 36,
        position: 'relative',
        padding: '20px 0 40px',
      }}>
        {/* shelf line */}
        <span aria-hidden style={{
          position: 'absolute',
          left: 0, right: 0, bottom: 18,
          height: 8,
          background: 'linear-gradient(180deg, #B5A88A 0%, #8A7E62 100%)',
          boxShadow: '0 8px 14px -8px rgba(20,20,15,.35)',
          zIndex: 0,
        }} />
        <span aria-hidden style={{
          position: 'absolute',
          left: 0, right: 0, bottom: 14,
          height: 2,
          background: 'rgba(20,20,15,.5)',
          zIndex: 0,
        }} />

        {DISKS.map((d, i) => (
          <AnimateIn key={d.id} delay={i * 0.1} direction={i % 2 === 0 ? 'left' : 'right'}>
            <FloppyDisk {...d} />
          </AnimateIn>
        ))}
      </div>

      <style>{`
        @media (max-width: 720px) {
          .disks-shelf { grid-template-columns: 1fr !important; gap: 28px !important; }
        }
      `}</style>
    </section>
  )
}

function FloppyDisk({
  id, title, blurb, href, plastic, plasticHi, label, tag, tilt, icon, preview, wip,
}: {
  id: string
  title: string
  blurb: string
  href: string
  plastic: string
  plasticHi: string
  label: string
  tag: string
  tilt: number
  icon: string
  preview: string | null
  wip?: boolean
}) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="floppy"
      style={{
        position: 'relative',
        display: 'block',
        zIndex: 2,
        transform: `rotate(${tilt}deg)`,
        transition: 'transform .35s ease, filter .35s ease',
        filter: 'drop-shadow(0 16px 28px rgba(20,20,15,.22))',
        textDecoration: 'none',
      }}
    >
      <div style={{
        position: 'relative',
        background: plastic,
        borderRadius: '4px 4px 4px 12px',
        padding: 14,
        paddingBottom: 14,
        boxShadow:
          `inset 0 1px 0 ${plasticHi}, inset 0 -2px 0 rgba(0,0,0,.4), inset 2px 0 0 rgba(0,0,0,.18), inset -2px 0 0 rgba(0,0,0,.18)`,
      }}>

        {/* paper label — in normal flow so it grows with content */}
        <div style={{
          position: 'relative',
          background: label,
          padding: '16px 18px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,.7), 0 1px 2px rgba(0,0,0,.18)',
          overflow: 'hidden',
        }}>
          {/* ruled lines */}
          <span aria-hidden style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(180deg, transparent 23px, rgba(43,121,194,.18) 24px, rgba(43,121,194,.18) 25px, transparent 25px)',
            backgroundSize: '100% 25px',
            opacity: .5,
            pointerEvents: 'none',
          }} />
          {/* red margin line */}
          <span aria-hidden style={{
            position: 'absolute',
            top: 0, bottom: 0, left: 38,
            width: 1,
            background: 'rgba(225,76,76,.35)',
            pointerEvents: 'none',
          }} />

          {/* disk id */}
          <div className="mono" style={{
            fontSize: 9.5,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--mute)',
            position: 'relative',
            zIndex: 1,
          }}>
            ◆ DISK {id}
          </div>

          {/* thumbnail — only when present */}
          {preview && (
            <div style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 9',
              overflow: 'hidden',
              borderRadius: 2,
              border: '1px solid rgba(20,20,15,.12)',
              flexShrink: 0,
              zIndex: 1,
            }}>
              <Image
                src={preview}
                alt={`${title} preview`}
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 720px) 100vw, 50vw"
              />
              {wip && (
                <span className="wip-overlay mono">
                  Still working on it ✦
                </span>
              )}
            </div>
          )}

          {/* title */}
          <div className="serif" style={{
            fontWeight: 400,
            fontSize: 28,
            lineHeight: 1.05,
            letterSpacing: '-0.015em',
            color: 'var(--ink)',
            position: 'relative',
            zIndex: 1,
          }}>
            {title}
          </div>

          {/* tag */}
          <div className="mono" style={{
            fontSize: 9,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'var(--paint-r)',
            position: 'relative',
            zIndex: 1,
          }}>
            {tag}
          </div>

          {/* blurb */}
          <p style={{
            fontSize: 12.5,
            lineHeight: 1.5,
            color: 'var(--ink-2)',
            position: 'relative',
            zIndex: 1,
            margin: 0,
          }}>
            {blurb}
          </p>

          {/* open link */}
          <div className="mono floppy-open" style={{
            fontSize: 10,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            fontWeight: 500,
            position: 'relative',
            zIndex: 1,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            paddingTop: 6,
          }}>
            Open · {icon}.app
          </div>
        </div>

        {/* write-protect tab notch */}
        <span aria-hidden style={{
          position: 'absolute',
          top: 14, left: 8,
          width: 4, height: 16,
          background: 'rgba(0,0,0,.5)',
          borderRadius: 1,
        }} />
        {/* corner cut */}
        <span aria-hidden style={{
          position: 'absolute',
          bottom: 0, left: 0,
          width: 14, height: 14,
          background: 'var(--paper)',
          clipPath: 'polygon(0 0, 100% 100%, 0 100%)',
        }} />
      </div>

      <style>{`
        .floppy:hover { transform: rotate(0deg) translateY(-6px) !important; filter: drop-shadow(0 24px 36px rgba(20,20,15,.3)) !important; }
        .floppy:hover .floppy-open { gap: 10px; color: var(--paint-r); }
        .wip-overlay {
          position: absolute; inset: 0;
          display: flex; align-items: center; justify-content: center;
          font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase;
          color: #fff; background: rgba(20,20,15,.6);
          opacity: 0; transition: opacity .25s ease;
          backdrop-filter: blur(2px);
        }
        .floppy:hover .wip-overlay { opacity: 1; }
      `}</style>
    </a>
  )
}
