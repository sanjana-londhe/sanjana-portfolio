'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

const SESSION_KEY = 'intro-splash-shown'

export default function IntroSplash() {
  const [visible, setVisible] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce || sessionStorage.getItem(SESSION_KEY)) return

    setVisible(true)
    sessionStorage.setItem(SESSION_KEY, '1')

    const timer = setTimeout(() => setVisible(false), 1100)
    return () => clearTimeout(timer)
  }, [reduce])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--paper)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{ width: 200 }}
          >
            <Image
              src="/images/open-peeps-bust.png"
              alt=""
              aria-hidden
              width={480}
              height={580}
              priority
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
