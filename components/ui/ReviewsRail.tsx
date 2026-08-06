'use client'

import { useEffect, useState } from 'react'

export interface ReviewsRailGroup {
  /** Year read, or null when no year is set on those books. */
  year: number | null
  items: { id: string; title: string }[]
}

export default function ReviewsRail({ groups, total }: { groups: ReviewsRailGroup[]; total: number }) {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const syncWidth = () => {
      const logo = document.querySelector<HTMLElement>('a.brand')
      if (logo) {
        const right = logo.getBoundingClientRect().right
        document.documentElement.style.setProperty('--cr-width', `${right}px`)
      }
    }
    syncWidth()
    window.addEventListener('resize', syncWidth)
    return () => window.removeEventListener('resize', syncWidth)
  }, [])

  useEffect(() => {
    const ids = groups.flatMap(g => g.items.map(i => i.id))
    const els = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]

    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveId(e.target.id)
        })
      },
      { rootMargin: '-15% 0px -75% 0px' }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [groups])

  return (
    <aside className="rr">
      <div className="rr-in">
        <a href="/landedalotofinterviews/sanjana/now" className="rr-title">
          Reading<span className="rr-accent">.</span>
        </a>

        <div className="rr-fact">
          <span>Reviews</span>
          <p>{total}</p>
        </div>

        <div className="rr-rule" />

        <nav className="rr-toc">
          {groups.map(g => (
            <div key={g.year ?? 'all'} className="rr-group">
              {g.year !== null && <p className="rr-year">{g.year}</p>}
              {g.items.map(it => (
                <a
                  key={it.id}
                  href={`#${it.id}`}
                  className={`rr-row${activeId === it.id ? ' rr-on' : ''}`}
                  onClick={e => {
                    const el = document.getElementById(it.id)
                    if (!el) return
                    // The year section may be collapsed — open it before scrolling.
                    const block = el.closest('details')
                    if (block && !block.open) {
                      e.preventDefault()
                      block.open = true
                      requestAnimationFrame(() =>
                        el.scrollIntoView({ block: 'start', behavior: 'smooth' })
                      )
                    }
                  }}
                >
                  {it.title}
                </a>
              ))}
            </div>
          ))}
        </nav>

        <div className="rr-spacer" />

        <button
          className="rr-up"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
        >
          ∧
        </button>
      </div>

      <style>{`
        .rr { width: var(--cr-width, 219px); flex-shrink: 0; }
        .rr-in {
          position: sticky;
          top: 64px;
          width: var(--cr-width, 219px);
          height: calc(100vh - 64px - 24px);
          overflow-y: auto;
          scrollbar-width: none;
          display: flex;
          flex-direction: column;
          padding: 24px 16px 18px 20px;
          background: rgba(255,255,255,.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(21,35,63,.07);
          border-radius: 0;
          box-shadow: 0 12px 32px rgba(21,35,63,.14);
          z-index: 30;
        }
        .rr-in::-webkit-scrollbar { display: none; }
        .rr-title {
          font-family: var(--font-geist), 'Geist', sans-serif;
          font-size: 15px;
          font-weight: 800;
          color: var(--ink);
          text-decoration: none;
          letter-spacing: -0.02em;
          line-height: 1.25;
          margin-bottom: 14px;
          display: block;
        }
        .rr-accent { color: var(--paint-r); }
        .rr-fact { display: flex; align-items: baseline; gap: 6px; }
        .rr-fact span {
          font-family: var(--font-geist), 'Geist', sans-serif;
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--mute-2);
        }
        .rr-fact p {
          font-family: var(--font-geist), 'Geist', sans-serif;
          font-size: 12.5px;
          color: var(--ink-2);
          margin: 0;
        }
        .rr-rule { height: 1px; background: var(--line); margin: 16px 0 14px; }
        .rr-toc { display: flex; flex-direction: column; gap: 14px; }
        .rr-group { display: flex; flex-direction: column; gap: 2px; }
        .rr-year {
          font-family: var(--font-geist), 'Geist', sans-serif;
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--mute-2);
          margin: 0 0 6px;
          padding: 0 6px;
        }
        .rr-row {
          font-family: var(--font-geist), 'Geist', sans-serif;
          font-size: 12.5px;
          line-height: 1.45;
          color: var(--mute);
          text-decoration: none;
          padding: 5px 6px;
          border-left: 2px solid transparent;
          transition: color .15s ease, border-color .15s ease;
        }
        .rr-row:hover { color: var(--ink); }
        .rr-on { color: var(--ink); font-weight: 700; border-left-color: var(--ink); }
        .rr-spacer { flex: 1; min-height: 14px; }
        .rr-up {
          align-self: flex-start;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 14px;
          color: var(--mute-2);
          padding: 4px 6px;
        }
        .rr-up:hover { color: var(--ink); }
        @media (max-width: 900px) { .rr { display: none; } }
      `}</style>
    </aside>
  )
}
