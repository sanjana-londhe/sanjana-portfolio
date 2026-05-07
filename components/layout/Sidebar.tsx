'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const HOME_SECTIONS = ['hero', 'work', 'philosophy', 'testimonials', 'contact']

function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    )
    HOME_SECTIONS.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return active
}

type ItemProps = { href: string; label: string; active?: boolean }

function Item({ href, label, active }: ItemProps) {
  return (
    <Link
      href={href}
      style={{
        display:    'flex',
        alignItems: 'center',
        padding:    '6px 20px',
        fontSize:   13,
        textDecoration: 'none',
        color:      active ? 'var(--text-primary)' : 'var(--text-secondary)',
        fontWeight: active ? 500 : 400,
        background: active ? 'var(--active-bg)' : 'transparent',
        transition: 'background 0.12s, color 0.12s',
      }}
    >
      {label}
    </Link>
  )
}

function GroupLabel({ label }: { label: string }) {
  return (
    <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', padding: '8px 20px 4px' }}>
      {label}
    </p>
  )
}

function Divider() {
  return <div style={{ borderTop: '1px solid var(--border)', margin: '12px 0' }} />
}

export default function Sidebar() {
  const pathname      = usePathname()
  const activeSection = useActiveSection()

  const isPage    = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href))
  const isSection = (id: string)   => pathname === '/' && activeSection === id

  return (
    <aside style={{
      width:        'var(--sidebar-w)',
      flexShrink:   0,
      position:     'sticky',
      top:          'var(--nav-h)',
      height:       'calc(100vh - var(--nav-h))',
      overflowY:    'auto',
      borderRight:  '1px solid var(--border)',
      padding:      '20px 0',
      background:   '#fafaf8',
    }}>

      <GroupLabel label="Home Page" />
      <Item href="/#hero"         label="Intro"        active={isSection('hero')} />
      <Item href="/#work"         label="Work"         active={isSection('work')} />
      <Item href="/#philosophy"   label="Philosophy"   active={isSection('philosophy')} />
      <Item href="/#testimonials" label="Testimonials" active={isSection('testimonials')} />

      <Divider />

      <GroupLabel label="Pages" />
      <Item href="/about"     label="About Me"  active={isPage('/about')} />
      <Item href="/interests" label="Interests" active={isPage('/interests')} />

    </aside>
  )
}
