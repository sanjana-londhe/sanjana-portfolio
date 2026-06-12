import AnimateIn from '@/components/ui/AnimateIn'

const NOTES = [
  {
    h: 'Worked at',
    body: 'FutureAGI, FlyFin AI, Rigi, The Good Glamm Group, and 10kdesigners.',
  },
  {
    h: 'Up to now',
    body: 'AI workflows, prompt-management, and voice & chat agents, figuring out the small choices that make each one feel easy to use.',
  },
  {
    h: 'Outside work',
    body: 'Books and cooking by reels, the kind of recipes I save at 1am while scrolling.',
  },
]

export default function StickyNotes() {
  return (
    <section style={{
      maxWidth: 1180,
      margin: '0 auto',
      padding: '20px 32px 60px',
    }}>
      <div className="notes-grid">
        {NOTES.map((n, i) => (
          <AnimateIn key={n.h} delay={i * 0.07}>
            <div className="note-cell">
              <div className="mono" style={{
                fontSize: 10.5,
                fontWeight: 500,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--mute)',
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}>
                ◆ {n.h}
              </div>
              <p className="serif" style={{
                fontSize: 19,
                fontWeight: 500,
                lineHeight: 1.45,
                letterSpacing: '-0.005em',
                color: 'var(--ink)',
              }}>
                {n.body}
              </p>
            </div>
          </AnimateIn>
        ))}
      </div>

      <style>{`
        .notes-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border: 1px solid var(--line);
          background: var(--porcelain);
        }
        .note-cell {
          height: 100%;
          padding: 32px 28px;
          border-right: 1px solid var(--line);
          transition: background .25s ease;
        }
        .note-cell:hover { background: var(--canvas-2); }
        .notes-grid > div:last-child .note-cell { border-right: none; }
        @media (max-width: 880px) {
          .notes-grid { grid-template-columns: 1fr; }
          .notes-grid > div .note-cell { border-right: none; border-bottom: 1px solid var(--line); }
          .notes-grid > div:last-child .note-cell { border-bottom: none; }
        }
      `}</style>
    </section>
  )
}
