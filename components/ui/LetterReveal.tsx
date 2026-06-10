'use client'

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, type CSSProperties } from 'react'

type Props = {
  text: string
  highlight?: string
  highlightColor?: string
  delay?: number
  className?: string
  style?: CSSProperties
}

export default function LetterReveal({
  text, highlight, highlightColor = 'var(--paint-r)', delay = 0, className, style,
}: Props) {
  const ref    = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduce = useReducedMotion()

  const start = highlight ? text.indexOf(highlight) : -1
  const end   = start >= 0 ? start + (highlight as string).length : -1

  // group letters into words so the browser only wraps at real spaces —
  // adjacent per-letter inline-block spans would otherwise let it break mid-word
  const words = text.split(/( )/)
  let idx = 0

  return (
    <span ref={ref} className={className} style={style} aria-label={text}>
      {words.map((word, wi) => {
        if (word === ' ') {
          idx++
          // plain text node — keeps normal space behavior between word spans
          // (an animated inline-block wrapper here risks the gap collapsing/looking off)
          return ' '
        }
        return (
          <span key={wi} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            {word.split('').map((char) => {
              const i = idx++
              return (
                <motion.span
                  key={i}
                  aria-hidden
                  style={{
                    display: 'inline-block',
                    color: i >= start && i < end ? highlightColor : undefined,
                  }}
                  initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : delay + i * 0.04, ease: 'easeOut' }}
                >
                  {char}
                </motion.span>
              )
            })}
          </span>
        )
      })}
    </span>
  )
}
