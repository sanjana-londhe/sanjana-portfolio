'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Saturn's scroll-reveal statement: the sentence starts grey and fills to ink
 * word by word as the band passes through the viewport.
 */
export default function Reveal({ text, lead }: { text: string; lead?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1)
      return
    }

    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const r = el.getBoundingClientRect()
        const vh = window.innerHeight
        // 0 when the block's top reaches 80% down the viewport, 1 by 35%.
        const p = (vh * 0.8 - r.top) / (vh * 0.45)
        setProgress(Math.min(1, Math.max(0, p)))
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const words = text.split(' ')
  const lit = progress * words.length

  return (
    <p ref={ref} className="reveal">
      {lead && <span className="reveal-lead">{lead} </span>}
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className={i < lit ? 'on' : undefined}>{w} </span>
      ))}
    </p>
  )
}
