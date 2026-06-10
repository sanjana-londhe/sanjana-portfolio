import { companies } from '@/content/companies'
import AnimateIn from '@/components/ui/AnimateIn'

const ROTATIONS = [-3, 1.5, -1, 2, -2.5, 1, -1.5, 2.5]
const STAMP_COLORS = ['var(--paint-r)', 'var(--paint-b)', 'var(--paint-g)', 'var(--paint-r)']

export default function CompaniesStrip() {
  return (
    <section style={{
      borderTop: '1px solid var(--line)',
      borderBottom: '1px solid var(--line)',
      background: 'var(--canvas)',
      padding: '60px 32px 70px',
      position: 'relative',
    }}>
      <div style={{
        maxWidth: 1180, margin: '0 auto',
      }}>
        <div className="stamps-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 28,
          alignItems: 'center',
          justifyItems: 'center',
        }}>
          {companies.map((c, i) => (
            <AnimateIn key={c.name} delay={i * 0.07}>
              <Stamp
                name={c.name}
                role={c.role}
                color={STAMP_COLORS[i % STAMP_COLORS.length]}
                rotation={ROTATIONS[i % ROTATIONS.length]}
              />
            </AnimateIn>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 880px) { .stamps-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 540px) { .stamps-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

function Stamp({ name, role, color, rotation }: { name: string; role: string; color: string; rotation: number }) {
  return (
    <div style={{
      position: 'relative',
      width: 200, height: 130,
      transform: `rotate(${rotation}deg)`,
      transition: 'transform .4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow .3s ease, filter .3s ease',
      cursor: 'default',
    }} className="stamp">
      <div className="stamp-border" style={{
        position: 'absolute', inset: 0,
        border: `2px solid ${color}`,
        opacity: 0.7,
        boxShadow: `inset 0 0 0 4px var(--canvas), inset 0 0 0 6px ${color}`,
        transition: 'opacity .3s ease',
      }} />
      <div aria-hidden style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 130'%3E%3Cfilter id='nb'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.6' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23nb)'/%3E%3C/svg%3E")`,
        backgroundSize: '200px 130px',
        opacity: 0.55,
        mixBlendMode: 'screen',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        padding: 10,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: 4,
        color,
        textAlign: 'center',
      }}>
        <span className="mono" style={{
          fontSize: 9,
          letterSpacing: '0.18em',
          fontWeight: 600,
          opacity: 0.85,
          textTransform: 'uppercase',
        }}>
          ◆ {role} ◆
        </span>
        <span className="serif" style={{
          fontStyle: 'normal',
          fontSize: 22,
          lineHeight: 1.05,
          fontWeight: 400,
          letterSpacing: '-0.01em',
          maxWidth: '90%',
        }}>
          {name}
        </span>
      </div>

      <style>{`
        .stamp:hover {
          transform: rotate(0deg) translateY(-8px) scale(1.06) !important;
          box-shadow: 0 20px 36px -12px rgba(20,20,15,.18);
          filter: brightness(1.05) saturate(1.15);
        }
        .stamp:hover .stamp-border {
          opacity: 1 !important;
        }
      `}</style>
    </div>
  )
}
