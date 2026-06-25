'use client'

import { motion, useReducedMotion } from 'framer-motion'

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
  const reduce = useReducedMotion()
  const offset = OFFSETS[direction]

  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: reduce ? 0 : duration, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
