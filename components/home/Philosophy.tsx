import AnimateIn from '@/components/ui/AnimateIn'
import Mark from '@/components/ui/Mark'
import { Paperclip } from '@/components/ui/Stationery'
import { FigmaIcon, ClaudeIcon, ChatGPTIcon, FramerIcon, NotionIcon, PencilIcon } from './TechIcons'

const PRINCIPLES = [
  {
    n: '01',
    title: 'Ask better questions.',
    body: 'Good design starts with understanding the problem.',
  },
  {
    n: '02',
    title: 'Learn by shipping.',
    body: 'I prefer real feedback over assumptions.',
  },
  {
    n: '03',
    title: 'Make it easy to explain.',
    body: 'If it\'s confusing to describe, it\'s probably confusing to use.',
  },
  {
    n: '04',
    title: 'Notice the small things.',
    body: 'The details are often what people remember.',
  },
]

const TOOLS = [
  { name: 'Pencil & paper', Icon: PencilIcon },
  { name: 'Figma',       Icon: FigmaIcon },
  { name: 'Claude Code', Icon: ClaudeIcon },
  { name: 'ChatGPT',     Icon: ChatGPTIcon },
  { name: 'Framer',      Icon: FramerIcon },
  { name: 'Notion',      Icon: NotionIcon },
]

export default function Philosophy() {
  return (
    <section id="philosophy" style={{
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
        <div style={{ maxWidth: '32ch' }}>
          <h2 className="serif" style={{
            fontWeight: 400,
            fontSize: 'clamp(32px, 4.2vw, 58px)',
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
          }}>
            How I like to <Mark color="var(--paint-p)" rotate={1}><span style={{ color: 'var(--paper)' }}>work.</span></Mark>
          </h2>
        </div>
        <p className="section-subtext" style={{
          fontSize: 14,
          lineHeight: 1.55,
          color: 'var(--mute)',
          maxWidth: '32ch',
          textAlign: 'right',
        }}>
          A few habits I rely on, and the tools that go with them.
        </p>
      </div>

      <div className="phil-grid">
        {/* ── Principles ── */}
        <AnimateIn style={{ position: 'relative' }}>
          <Paperclip rotate={-10} size={44} top={-22} left={28} />
          <div className="phil-cell">
            <h3 className="mono" style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 22 }}>
              ◆ Principles
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {PRINCIPLES.map(p => (
                <div key={p.n}>
                  <div className="mono" style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--paint-r)', fontWeight: 600, marginBottom: 6 }}>
                    ◆ {p.n}
                  </div>
                  <h4 className="serif" style={{ fontWeight: 500, fontSize: 20, lineHeight: 1.2, letterSpacing: '-0.01em', color: 'var(--ink)', marginBottom: 4 }}>
                    {p.title}
                  </h4>
                  <p style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--mute)', margin: 0 }}>
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </AnimateIn>

        {/* ── Tools ── */}
        <AnimateIn delay={0.07}>
          <div className="phil-cell">
            <h3 className="mono" style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--mute)', marginBottom: 22 }}>
              ◆ Tools in my kit
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '28px 16px' }}>
              {TOOLS.map(t => (
                <div key={t.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
                  <span aria-hidden style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 38, height: 38 }}><t.Icon size={32} /></span>
                  <span className="serif" style={{ fontWeight: 500, fontSize: 18, letterSpacing: '-0.01em', color: 'var(--ink)' }}>
                    {t.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AnimateIn>
      </div>

      <style>{`
        .phil-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          border: 1px solid var(--line);
          background: var(--porcelain);
        }
        .phil-cell {
          height: 100%;
          padding: 32px 36px;
          border-right: 1px solid var(--line);
          transition: background .25s ease;
        }
        .phil-cell:hover { background: var(--canvas-2); }
        .phil-grid > div:last-child .phil-cell { border-right: none; }
        @media (max-width: 880px) {
          .phil-grid { grid-template-columns: 1fr; }
          .phil-grid > div .phil-cell { border-right: none; border-bottom: 1px solid var(--line); }
          .phil-grid > div:last-child .phil-cell { border-bottom: none; }
          .section-subtext { text-align: left !important; }
        }
      `}</style>
    </section>
  )
}
