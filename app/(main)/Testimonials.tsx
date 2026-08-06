'use client'

import { useState } from 'react'
import type { Testimonial } from '@/lib/types'
import { Cross } from './parts'

function initials(name: string) {
  return name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('')
}

export default function Testimonials({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0)
  const t = items[i]
  if (!t) return null

  const go = (step: number) => setI(prev => (prev + step + items.length) % items.length)

  return (
    <div className="tst-single">
      <div className="tst-card">
        <Cross />

        <div className="tst-face" aria-hidden="true">
          <span>{initials(t.name)}</span>
        </div>

        <p className="tst-quote">{t.quote}</p>

        <div className="tst-rule" />

        <div className="tst-who">
          <b>{t.name}</b>
          <span>{t.title}</span>
          <span>{t.company}</span>
        </div>

        <div className="tst-count mono">
          {String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </div>
      </div>

      {items.length > 1 && (
        <div className="tst-nav-row">
          <button type="button" className="tst-nav brk" onClick={() => go(-1)} aria-label="Previous testimonial">‹</button>
          <button type="button" className="tst-nav brk" onClick={() => go(1)} aria-label="Next testimonial">›</button>
        </div>
      )}
    </div>
  )
}
