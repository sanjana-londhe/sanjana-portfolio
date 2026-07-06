'use client'

import { useEffect, useState } from 'react'

export interface CaseRailSection {
  id: string
  num?: string
  label: string
}

interface CaseRailProps {
  title: string
  role: string
  org?: string
  timeline: string
  sections: CaseRailSection[]
}

export default function CaseRail({ title, role, org, timeline, sections }: CaseRailProps) {
  const [activeId, setActiveId] = useState('')
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const syncWidth = () => {
      const logo = document.querySelector<HTMLElement>('nav a[href="/"]')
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
    const els = sections
      .map(s => document.getElementById(s.id))
      .filter(Boolean) as HTMLElement[]

    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveId(e.target.id)
        })
      },
      { rootMargin: '-15% 0px -75% 0px' }
    )
    els.forEach(el => obs.observe(el))

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setPct(max > 0 ? Math.round((window.scrollY / max) * 100) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      obs.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [sections])

  return (
    <aside className="cr">
      <div className="cr-in">
        <a href="#overview" className="cr-title">
          {title}<span className="cr-accent">.</span>
        </a>

        <div className="cr-meta">
          <div className="cr-fact">
            <span>Role</span>
            <p>
              {role}
              {org && <em>{org}</em>}
            </p>
          </div>
          <div className="cr-fact">
            <span>Timeline</span>
            <p>{timeline}</p>
          </div>
        </div>

        <div className="cr-rule" />

        <p className="cr-toc-heading">Table of contents</p>

        <nav className="cr-toc">
          {sections.map(s => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`cr-row${activeId === s.id ? ' cr-on' : ''}`}
            >
              <span className="cr-row-num">{s.num ?? ''}</span>
              <span className="cr-row-label">{s.label}</span>
            </a>
          ))}
          <button
            className="cr-row-up"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
          >
            ∧
          </button>
        </nav>

        <div className="cr-spacer" />

        <div className="cr-foot">
          <div className="cr-bar">
            <i style={{ width: `${pct}%` }} />
          </div>
          <span className="cr-pct">{pct}%</span>
        </div>
      </div>

      <style>{`
        .cr {
          width: var(--cr-width, 219px);
          flex-shrink: 0;
        }
        .cr-in {
          position: sticky;
          top: 108px;
          width: var(--cr-width, 219px);
          height: calc(100vh - 108px - 24px);
          overflow-y: auto;
          scrollbar-width: none;
          display: flex;
          flex-direction: column;
          padding: 24px 16px 18px 20px;
          background: rgba(255,255,255,.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(21,35,63,.07);
          border-radius: 18px;
          box-shadow: 0 12px 32px rgba(21,35,63,.14);
          z-index: 30;
        }
        .cr-in::-webkit-scrollbar { display: none; }
        .cr-title {
          font-family: var(--font-inter), 'Inter', sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
          text-decoration: none;
          letter-spacing: -0.02em;
          line-height: 1.25;
          margin-bottom: 20px;
          display: block;
        }
        .cr-accent { color: var(--paint-r); }
        .cr-meta { display: flex; flex-direction: column; gap: 8px; }
        .cr-fact {
          display: flex;
          align-items: baseline;
          gap: 6px;
          flex-wrap: wrap;
        }
        .cr-fact span {
          font-family: var(--font-inter), 'Inter', sans-serif;
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--mute-2);
          white-space: nowrap;
          flex-shrink: 0;
        }
        .cr-fact p {
          font-family: var(--font-inter), 'Inter', sans-serif;
          font-size: 12.5px;
          color: var(--ink-2);
          font-style: normal;
          line-height: 1.5;
          margin: 0;
        }
        .cr-fact p em {
          display: inline;
          font-style: normal;
          color: var(--mute);
          font-size: 12px;
        }
        .cr-rule { height: 1px; background: var(--line); margin: 16px 0 14px; }

        /* ── Table of contents ── */
        .cr-toc-heading {
          font-family: var(--font-inter), 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
          margin: 0 0 10px;
        }
        .cr-toc {
          overflow: hidden;
        }
        .cr-row {
          display: flex;
          align-items: stretch;
          text-decoration: none;
          border-bottom: 1px solid var(--line);
          transition: background 0.15s ease, color 0.15s ease;
          min-height: 34px;
        }
        .cr-row:last-child { border-bottom: none; }
        .cr-row-num {
          width: 34px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-inter), 'Inter', sans-serif;
          font-size: 9.5px;
          font-weight: 700;
          color: var(--mute-2);
          font-variant-numeric: tabular-nums;
          letter-spacing: 0.03em;
        }
        .cr-row-label {
          flex: 1;
          padding: 8px 9px;
          font-family: var(--font-inter), 'Inter', sans-serif;
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--mute);
          display: flex;
          align-items: center;
          line-height: 1.3;
        }
        .cr-row:hover { background: rgba(21,35,63,.04); }
        .cr-row:hover .cr-row-label { color: var(--ink-2); }
        .cr-row:hover .cr-row-num { color: var(--mute); }
        .cr-row.cr-on { background: var(--ink); border-radius: 8px; }
        .cr-row.cr-on .cr-row-num {
          color: rgba(255,255,255,.45);
        }
        .cr-row.cr-on .cr-row-label { color: #fff; }
        .cr-row-up {
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: center;
          padding: 10px;
          border: none;
          background: transparent;
          cursor: pointer;
          color: var(--mute-2);
          font-size: 12px;
          letter-spacing: 0.05em;
          border-radius: 8px;
          transition: color 0.15s ease, background 0.15s ease;
        }
        .cr-row-up:hover { background: rgba(21,35,63,.04); color: var(--ink-2); }

        /* ── Progress ── */
        .cr-spacer { flex: 1; min-height: 16px; }
        .cr-foot { padding-top: 14px; }
        .cr-bar {
          height: 2px;
          background: var(--line-2);
          border-radius: 1px;
          overflow: hidden;
          margin-bottom: 5px;
        }
        .cr-bar i {
          display: block;
          height: 100%;
          background: var(--ink);
          transition: width 0.12s;
          border-radius: 1px;
        }
        .cr-pct { font-family: var(--font-inter), 'Inter', sans-serif; font-size: 11px; color: var(--mute-2); font-variant-numeric: tabular-nums; }
        @media (max-width: 900px) { .cr { display: none; } }
      `}</style>
    </aside>
  )
}
