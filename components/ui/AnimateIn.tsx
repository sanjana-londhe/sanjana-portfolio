'use client'

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

type Direction = 'up' | 'left' | 'right'

type Props = {
  children: React.ReactNode
  delay?: number
  duration?: number
  className?: string
  direction?: Direction
  style?: React.CSSProperties
}

const OFFSETS: Record<Direction, { x: number; y: number }> = {
  up:    { x: 0,   y: 24 },
  left:  { x: -48, y: 0 },
  right: { x: 48,  y: 0 },
}

export default function AnimateIn({ children, delay = 0, duration = 0.5, className, direction = 'up', style }: Props) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduce = useReducedMotion()
  const offset = OFFSETS[direction]

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, x: reduce ? 0 : offset.x, y: reduce ? 0 : offset.y }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: reduce ? 0 : duration, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
