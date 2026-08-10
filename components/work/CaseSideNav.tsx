'use client'

import { useEffect, useState } from 'react'

export interface CaseSideNavItem {
  id: string
  label: string
}

export default function CaseSideNav({ items }: { items: CaseSideNavItem[] }) {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const els = items.map(it => document.getElementById(it.id)).filter(Boolean) as HTMLElement[]
    if (els.length === 0) return

    const THRESHOLD = 160
    const onScroll = () => {
      let current = els[0].id
      for (const el of els) {
        if (el.getBoundingClientRect().top <= THRESHOLD) current = el.id
        else break
      }
      setActiveId(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [items])

  return (
    <nav className="cs-sidenav" aria-label="Case study sections">
      {items.map(it => (
        <a key={it.id} href={`#${it.id}`} className={it.id === activeId ? 'active' : ''}>
          {it.label}
        </a>
      ))}

      <style>{`
        .cs-sidenav { position: sticky; top: 100px; display: flex; flex-direction: column; gap: 13px; align-self: start; }
        .cs-sidenav a { font-size: 14px; color: #999; text-decoration: none; line-height: 1.4; transition: color 0.15s ease; }
        .cs-sidenav a:hover { color: #111; }
        .cs-sidenav a.active { color: #111; font-weight: 600; }
        @media (max-width: 900px) {
          .cs-sidenav { display: none; }
        }
      `}</style>
    </nav>
  )
}
