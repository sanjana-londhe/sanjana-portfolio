const NOTES = [
  {
    h: 'Worked at',
    body: 'FutureAGI, FlyFin AI, Rigi, The Good Glamm Group, and 10kdesigners.',
    bg: 'var(--note-y)',
    rot: -0.6,
  },
  {
    h: 'Up to now',
    body: 'AI workflows, prompt-management, and voice & chat agents, figuring out the small choices that make each one feel easy to use.',
    bg: 'var(--note-p)',
    rot: 0.5,
  },
  {
    h: 'Outside work',
    body: 'Books, philosophy, and cooking by reels, the kind of recipes I save at 1am while scrolling.',
    bg: 'var(--note-b)',
    rot: -0.4,
  },
]

export default function StickyNotes() {
  return (
    <section style={{
      maxWidth: 1180,
      margin: '0 auto',
      padding: '20px 32px 60px',
    }}>
      <div className="stickies-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 24,
      }}>
        {NOTES.map((n) => (
          <article key={n.h} className="sticky" style={{
            position: 'relative',
            padding: '38px 28px 32px',
            borderRadius: 1,
            background: n.bg,
            transform: `rotate(${n.rot}deg)`,
            boxShadow:
              '0 1px 0 rgba(255,255,255,.4) inset, 0 12px 22px -14px rgba(0,0,0,.22), 0 2px 4px rgba(0,0,0,.04)',
            overflow: 'hidden',
            transition: 'transform .4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow .3s ease',
            zIndex: 0,
          }}>
            <span aria-hidden style={{
              position: 'absolute',
              top: 0, left: 0, right: 0,
              height: 24,
              background: 'linear-gradient(180deg, rgba(0,0,0,.07) 0%, rgba(0,0,0,0) 100%)',
              pointerEvents: 'none',
            }} />
            <span aria-hidden style={{
              position: 'absolute',
              bottom: 0, right: 0,
              width: 24, height: 24,
              background: 'linear-gradient(135deg, transparent 50%, rgba(0,0,0,.08) 50%)',
            }} />

            <div className="mono" style={{
              fontSize: 10.5,
              fontWeight: 500,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'rgba(0,0,0,.55)',
              marginBottom: 18,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}>
              <span style={{ width: 6, height: 6, background: 'rgba(0,0,0,.5)', borderRadius: '50%' }} />
              {n.h}
            </div>
            <p className="serif" style={{
              fontSize: 21,
              lineHeight: 1.3,
              letterSpacing: '-0.01em',
              color: 'var(--ink)',
            }}>
              {n.body}
            </p>
          </article>
        ))}
      </div>

      <style>{`
        @keyframes note-in-1 {
          from { opacity: 0; transform: rotate(-0.6deg) translateY(-18px); }
          to   { opacity: 1; transform: rotate(-0.6deg) translateY(0); }
        }
        @keyframes note-in-2 {
          from { opacity: 0; transform: rotate(0.5deg) translateY(-18px); }
          to   { opacity: 1; transform: rotate(0.5deg) translateY(0); }
        }
        @keyframes note-in-3 {
          from { opacity: 0; transform: rotate(-0.4deg) translateY(-18px); }
          to   { opacity: 1; transform: rotate(-0.4deg) translateY(0); }
        }
        .sticky:nth-child(1) { animation: note-in-1 .6s cubic-bezier(0.34, 1.4, 0.64, 1) both; }
        .sticky:nth-child(2) { animation: note-in-2 .6s cubic-bezier(0.34, 1.4, 0.64, 1) .1s both; }
        .sticky:nth-child(3) { animation: note-in-3 .6s cubic-bezier(0.34, 1.4, 0.64, 1) .2s both; }
        .sticky:hover {
          transform: translateY(-10px) scale(1.02) !important;
          box-shadow: 0 22px 40px -14px rgba(0,0,0,.2), 0 4px 8px rgba(0,0,0,.05), 0 1px 0 rgba(255,255,255,.4) inset !important;
          z-index: 2;
          position: relative;
        }
        @media (max-width: 880px) {
          .stickies-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
