'use client'

import { useEffect, useRef, useState } from 'react'
import { testimonials } from '@/content/testimonials'

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const restart = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setIndex(i => (i + 1) % testimonials.length), 7000)
  }

  useEffect(() => {
    restart()
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [])

  const goTo = (i: number) => {
    setIndex(i)
    restart()
  }

  return (
    <div
      className="testi-viewport"
      onMouseEnter={() => { if (timerRef.current) clearInterval(timerRef.current) }}
      onMouseLeave={restart}
    >
      <div className="testi-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {testimonials.map(t => (
          <div key={t.name} className="testi-slide">
            <div className="testi-mark">&ldquo;</div>
            <p>{t.quote}</p>
            <div className="who"><strong>{t.name}</strong> · {t.title}, {t.company}</div>
          </div>
        ))}
      </div>
      <div className="testi-nav">
        <div className="testi-dots">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              className={`testi-dot${i === index ? ' active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <style>{`
        .testi-viewport { overflow: hidden; width: 100%; min-width: 0; margin-top: 8px; border-top: 1px solid var(--line-2); }
        .testi-track { display: flex; width: 100%; min-width: 0; transition: transform .45s cubic-bezier(.4,0,.2,1); align-items: flex-start; }
        .testi-slide { flex: 1 0 100%; min-width: 0; padding: 40px 0 8px; }
        .testi-mark { font-family: Georgia, 'Times New Roman', serif; font-size: 64px; line-height: 1; color: var(--line-2); margin-bottom: 4px; }
        .testi-slide p { font-size: 26px; line-height: 1.5; letter-spacing: -0.015em; color: var(--ink); font-weight: 600; max-width: 60ch; margin: 0; }
        .testi-slide .who { margin-top: 26px; font-size: 15px; color: var(--mute); }
        .testi-slide .who strong { color: var(--ink); font-weight: 700; }
        .testi-nav { display: flex; align-items: center; justify-content: flex-start; margin-top: 8px; padding-top: 22px; border-top: 1px solid var(--line-2); }
        .testi-dots { display: flex; gap: 8px; }
        .testi-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--line-2); border: none; padding: 0; cursor: pointer; }
        .testi-dot.active { background: var(--ink); }
        @media (max-width: 760px) { .testi-slide p { font-size: 21px; } }
      `}</style>
    </div>
  )
}
