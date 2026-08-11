'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'

export default function LazyVideo({
  src,
  caption,
  maxWidth,
  figureStyle,
}: {
  src: string
  caption?: string
  maxWidth?: number
  figureStyle?: CSSProperties
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || reducedMotion) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {})
        else el.pause()
      },
      { threshold: 0.35 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [reducedMotion])

  return (
    <figure style={figureStyle}>
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        autoPlay={!reducedMotion}
        controls={reducedMotion}
        preload="auto"
        style={{ maxWidth, width: '100%', height: 'auto', display: 'block', margin: maxWidth ? '0 auto' : undefined, background: '#f5f5f3', borderRadius: 8 }}
      />
      {caption && (
        <figcaption style={{ fontSize: 12, color: '#111', marginTop: 10, lineHeight: 1.5, textAlign: 'center' }}>
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
