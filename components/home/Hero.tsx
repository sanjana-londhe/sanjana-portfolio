'use client'

import { motion, useReducedMotion } from 'framer-motion'

export default function Hero() {
  const reduce = useReducedMotion()
  const dur    = reduce ? 0 : 0.55

  return (
    <section
      style={{
        minHeight:    '100vh',
        display:      'flex',
        alignItems:   'center',
        padding:      '120px 48px 80px',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur, delay: reduce ? 0 : 0.05, ease: 'easeOut' }}
          style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 24 }}
        >
          Product Designer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur, delay: reduce ? 0 : 0.15, ease: 'easeOut' }}
          style={{ fontSize: 'clamp(36px, 5.5vw, 68px)', fontWeight: 400, lineHeight: 1.1, letterSpacing: '-0.03em', color: 'var(--text-primary)', maxWidth: 820, marginBottom: 28 }}
        >
          Designing things that{' '}
          <em style={{ fontStyle: 'italic', fontWeight: 300 }}>actually make sense.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur, delay: reduce ? 0 : 0.25, ease: 'easeOut' }}
          style={{ fontSize: 18, color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: 520, marginBottom: 48 }}
        >
          I work at the intersection of clarity and craft — turning complex problems into experiences people enjoy using. Five years of shipping products, building systems, and sweating the details that matter.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur, delay: reduce ? 0 : 0.35, ease: 'easeOut' }}
          style={{ fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.06em', display: 'flex', alignItems: 'center', gap: 10 }}
        >
          <span style={{ display: 'block', width: 24, height: 1, background: 'var(--border)' }} />
          Scroll to explore
        </motion.p>

      </div>
    </section>
  )
}
