import Image from 'next/image'
import AnimateIn from '@/components/ui/AnimateIn'
import Mark from '@/components/ui/Mark'

const BUILDS = [
  {
    id: '01',
    title: 'Orin',
    blurb: 'A quiet productivity surface for the in-between work: capture, plan, and close the loop on the small tasks that never made it onto the big roadmap.',
    href: 'https://orin-hazel.vercel.app',
    accent: 'var(--paint-g)',
    tag: 'productivity · built with Claude Code',
    tilt: -1.2,
    icon: 'orin',
    preview: '/images/projects/orin-energy.png',
    tape: 'rgba(255, 214, 64, .7)',
    overlay: 'Try it now',
  },
  {
    id: '02',
    title: 'Nook',
    blurb: 'A daily canvas for the small things — photos, moods, music, stickers. A blank day, every day.',
    href: '',
    accent: 'var(--paint-b)',
    tag: 'daily canvas · built with Claude Code',
    tilt: 1.2,
    icon: 'nook',
    preview: '/images/projects/nook-preview.svg',
    tape: 'rgba(120, 220, 160, .6)',
    overlay: 'Still iterating',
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
        marginBottom: 56,
        flexWrap: 'wrap',
      }}>
        <div style={{ maxWidth: '34ch' }}>
          <h2 className="serif" style={{
            fontWeight: 400,
            fontSize: 'clamp(32px, 4.2vw, 58px)',
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
          }}>
            {heading} <Mark color="var(--paint-g)" rotate={-1}><span style={{ color: 'var(--paper)' }}>{highlight}</span></Mark>
          </h2>
        </div>
        <p className="section-subtext" style={{
          fontSize: 14,
          lineHeight: 1.55,
          color: 'var(--mute)',
          maxWidth: '34ch',
          textAlign: 'right',
        }}>
          {subtext}
        </p>
      </div>

      <div className="builds-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 28,
      }}>
        {BUILDS.map((d, i) => (
          <AnimateIn key={d.id} delay={i * 0.1} direction={i % 2 === 0 ? 'left' : 'right'}>
            <BuildCard {...d} />
          </AnimateIn>
        ))}
      </div>

      <style>{`
        @media (max-width: 720px) {
          .builds-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
          .section-subtext { text-align: left !important; }
        }
      `}</style>
    </section>
  )
}

function BuildCard({
  id, title, blurb, href, accent, tag, tilt, icon, preview, overlay,
}: {
  id: string
  title: string
  blurb: string
  href: string
  accent: string
  tag: string
  tilt: number
  icon: string
  preview: string | null
  overlay?: string
}) {
  const Tag = href ? 'a' : 'div'
  return (
    <Tag
      href={href || undefined}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="build-card"
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: 'var(--porcelain)',
        border: '1px solid var(--line-2)',
        borderTop: `3px solid ${accent}`,
        transform: `rotate(${tilt}deg)`,
        boxShadow: '0 1px 0 rgba(255,255,255,.9) inset, 0 1px 2px rgba(20,20,30,.05), 0 18px 36px -22px rgba(20,20,30,.24)',
        transition: 'transform .35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow .3s ease',
        textDecoration: 'none',
        cursor: href ? 'pointer' : 'default',
      }}
    >
      {/* preview */}
      {preview && (
        <div style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 9',
          overflow: 'hidden',
          borderBottom: '1px solid var(--line-2)',
        }}>
          <Image
            src={preview}
            alt={`${title} preview`}
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 720px) 100vw, 50vw"
          />
          {overlay && (
            <span className="wip-overlay mono">
              {overlay}
            </span>
          )}
        </div>
      )}

      <div style={{ padding: '22px 26px 26px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        {/* label */}
        <div className="mono" style={{
          fontSize: 9.5,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--mute)',
        }}>
          ◆ BUILD {id}
        </div>

        {/* title */}
        <div className="serif" style={{
          fontWeight: 700,
          fontSize: 28,
          lineHeight: 1.05,
          letterSpacing: '-0.015em',
          color: 'var(--ink)',
        }}>
          {title}
        </div>

        {/* tag */}
        <div className="mono" style={{
          fontSize: 9,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: accent,
          fontWeight: 600,
        }}>
          {tag}
        </div>

        {/* blurb */}
        <p style={{
          fontSize: 12.5,
          lineHeight: 1.5,
          color: 'var(--ink-2)',
          margin: 0,
        }}>
          {blurb}
        </p>

        {/* open link */}
        {href && (
          <div className="mono build-open" style={{
            fontSize: 10,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--ink)',
            fontWeight: 500,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            paddingTop: 6,
            marginTop: 'auto',
          }}>
            Open · {icon}.app <span aria-hidden>→</span>
          </div>
        )}
      </div>

      <style>{`
        .build-card:hover { transform: rotate(0deg) translateY(-6px) !important; box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 28px 48px -22px rgba(20,20,30,.3) !important; }
        .build-card:hover .build-open { gap: 10px; color: ${accent}; }
        .wip-overlay {
          position: absolute; inset: 0;
          display: flex; align-items: center; justify-content: center;
          font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase;
          color: #fff; background: rgba(20,20,15,.6);
          opacity: 0; transition: opacity .25s ease;
          backdrop-filter: blur(2px);
        }
        .build-card:hover .wip-overlay { opacity: 1; }
      `}</style>
    </Tag>
  )
}
