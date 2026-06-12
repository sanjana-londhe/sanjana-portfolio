import AnimateIn from '@/components/ui/AnimateIn'
import Mark from '@/components/ui/Mark'
import { Paperclip } from '@/components/ui/Stationery'
import { FigmaIcon, ClaudeIcon, ChatGPTIcon, FramerIcon, NotionIcon, PencilIcon } from './TechIcons'

const TOOLS = [
  { name: 'Pencil & paper', Icon: PencilIcon },
  { name: 'Figma',         Icon: FigmaIcon },
  { name: 'Claude Code',   Icon: ClaudeIcon },
  { name: 'ChatGPT',       Icon: ChatGPTIcon },
  { name: 'Framer',        Icon: FramerIcon },
  { name: 'Notion',        Icon: NotionIcon },
]

const SKILLS = {
  Methods: ['User research', 'Design systems', 'Prototyping', 'Workshop facilitation', 'Funnel analysis', 'IA', '0→1'],
  Domains: ['B2B SaaS', 'Fintech', 'AI tooling', 'Mobile commerce', 'Internal tooling', 'Evaluation'],
}

export default function SkillsSection() {
  return (
    <section style={{ padding: '40px 32px 80px', maxWidth: 1180, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 32, marginBottom: 56, flexWrap: 'wrap' }}>
        <div style={{ maxWidth: '32ch' }}>
          <h2 className="serif" style={{ fontWeight: 400, fontSize: 'clamp(32px, 4.2vw, 58px)', lineHeight: 1.05, letterSpacing: '-0.025em' }}>
            What I bring to <Mark color="var(--paint-b)" rotate={-1.5}><span style={{ color: 'var(--paper)' }}>the team.</span></Mark>
          </h2>
        </div>
        <p className="section-subtext" style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--mute)', maxWidth: '32ch', textAlign: 'right' }}>
          Tools I reach for, methods I rely on, and the domains I know well.
        </p>
      </div>

      <div className="skills-grid">

        {/* ── Tools — icon grid ── */}
        <AnimateIn delay={0}>
          <div className="skill-cell" style={{ position: 'relative' }}>
            <Paperclip rotate={-10} size={48} top={-22} left={28} />
            <h3 className="mono" style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 22 }}>
              ◆ Tools
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px 16px' }}>
              {TOOLS.map(t => (
                <div key={t.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9 }}>
                  <t.Icon size={32} />
                  <span className="mono" style={{ fontSize: 8.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--mute)', textAlign: 'center' }}>
                    {t.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AnimateIn>

        {/* ── Methods + Domains ── */}
        {Object.entries(SKILLS).map(([group, items], i) => (
          <AnimateIn key={group} delay={(i + 1) * 0.07}>
            <div className="skill-cell">
              <h3 className="mono" style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 18 }}>
                ◆ {group}
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {items.map(it => (
                  <li key={it} className="serif" style={{ fontSize: 19, lineHeight: 1.3, letterSpacing: '-0.005em', color: 'var(--ink)' }}>{it}</li>
                ))}
              </ul>
            </div>
          </AnimateIn>
        ))}
      </div>

      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border: 1px solid var(--line);
          background: var(--porcelain);
        }
        .skill-cell {
          height: 100%;
          padding: 32px 26px;
          border-right: 1px solid var(--line);
          transition: background .25s ease;
        }
        .skill-cell:hover { background: var(--canvas-2); }
        .skills-grid > div:last-child .skill-cell { border-right: none; }
        @media (max-width: 880px) {
          .skills-grid { grid-template-columns: 1fr !important; }
          .skills-grid > div .skill-cell { border-right: none; border-bottom: 1px solid var(--line); }
          .skills-grid > div:last-child .skill-cell { border-bottom: none; }
          .section-subtext { text-align: left !important; }
        }
      `}</style>
    </section>
  )
}
