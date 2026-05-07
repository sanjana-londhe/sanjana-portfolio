'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef   = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const rafRef   = useRef<number>(0)
  const pos      = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }

      cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        const { x, y } = pos.current
        if (dotRef.current) {
          dotRef.current.style.left = `${x}px`
          dotRef.current.style.top  = `${y}px`
        }
        if (labelRef.current) {
          labelRef.current.style.left = `${x}px`
          labelRef.current.style.top  = `${y}px`
        }
      })

      const target = e.target as HTMLElement
      const isCard = !!target.closest('[data-cursor="view-study"]')
      if (dotRef.current)   dotRef.current.style.opacity   = isCard ? '0' : '1'
      if (labelRef.current) labelRef.current.style.opacity = isCard ? '1' : '0'
    }

    window.addEventListener('mousemove', move)
    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      {/* Default dot */}
      <div
        ref={dotRef}
        aria-hidden
        style={{
          position:        'fixed',
          width:           8,
          height:          8,
          background:      'var(--black)',
          borderRadius:    '50%',
          pointerEvents:   'none',
          zIndex:          9999,
          transform:       'translate(-50%, -50%)',
          transition:      'opacity 0.15s ease',
        }}
      />
      {/* View Study label */}
      <div
        ref={labelRef}
        aria-hidden
        style={{
          position:        'fixed',
          pointerEvents:   'none',
          zIndex:          9999,
          background:      'var(--black)',
          color:           '#fff',
          fontSize:        11,
          fontWeight:      500,
          letterSpacing:   '0.06em',
          padding:         '8px 16px',
          borderRadius:    99,
          transform:       'translate(-50%, -50%)',
          opacity:         0,
          transition:      'opacity 0.15s ease',
          whiteSpace:      'nowrap',
        }}
      >
        View Case Study
      </div>
    </>
  )
}
