'use client'

import { motion, useReducedMotion } from 'framer-motion'

export default function Hero() {
  const reduce = useReducedMotion()
  const dur    = reduce ? 0 : 0.55

  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '120px 48px 80px', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>

        {/* ── Left: text ── */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, delay: reduce ? 0 : 0.05, ease: 'easeOut' }}
            style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 24 }}
          >
            Product Designer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: reduce ? 0 : 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, delay: reduce ? 0 : 0.15, ease: 'easeOut' }}
            style={{ fontSize: 'clamp(36px, 4.5vw, 64px)', fontWeight: 400, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: 28 }}
          >
            Designing things that{' '}
            <em style={{ fontStyle: 'italic', fontWeight: 300 }}>actually make sense.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, delay: reduce ? 0 : 0.25, ease: 'easeOut' }}
            style={{ fontSize: 17, color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: 440, marginBottom: 48 }}
          >
            I work at the intersection of clarity and craft — turning complex problems into experiences people enjoy using.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur, delay: reduce ? 0 : 0.35, ease: 'easeOut' }}
            style={{ fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.06em', display: 'flex', alignItems: 'center', gap: 10 }}
          >
            <span style={{ display: 'block', width: 24, height: 1, background: 'var(--border)' }} />
            Scroll to explore
          </motion.p>
        </div>

        {/* ── Right: collage ── */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur, delay: reduce ? 0 : 0.3, ease: 'easeOut' }}
          style={{ position: 'relative', height: 540, userSelect: 'none' }}
        >

          {/* ── Ticket ── */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 40,
            background: '#fff', borderRadius: 10, display: 'flex',
            boxShadow: '0 4px 24px rgba(0,0,0,0.10)', overflow: 'hidden', zIndex: 3,
          }}>
            {/* Stub */}
            <div style={{ background: '#111', width: 36, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 0' }}>
              <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', color: '#fff', fontSize: 7, letterSpacing: '0.12em', opacity: 0.7 }}>
                0123456789
              </span>
            </div>

            {/* Main */}
            <div style={{ padding: '18px 20px', flex: 1 }}>
              <p style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: 10, textTransform: 'uppercase' }}>
                Design &times;<br />Technology
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, border: '1px solid #e4e4e0', borderRadius: 4, padding: '4px 10px', fontSize: 11, marginBottom: 12 }}>
                EST. 2019 → PRESENT
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#555', marginBottom: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#111', flexShrink: 0 }} />
                Design tour
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 0', fontSize: 10, color: '#888' }}>
                <div><span style={{ display: 'block', color: '#aaa', fontSize: 9, marginBottom: 1 }}>Time:</span>Anytime</div>
                <div><span style={{ display: 'block', color: '#aaa', fontSize: 9, marginBottom: 1 }}>Price:</span>Free</div>
                <div style={{ marginTop: 6 }}><span style={{ display: 'block', color: '#aaa', fontSize: 9, marginBottom: 1 }}>Address:</span>Mumbai + Online<br />Open worldwide</div>
              </div>
            </div>

            {/* Perforated divider */}
            <div style={{ width: 1, background: 'repeating-linear-gradient(to bottom, #e4e4e0 0, #e4e4e0 4px, transparent 4px, transparent 8px)', margin: '12px 0', flexShrink: 0 }} />

            {/* Barcode side */}
            <div style={{ width: 52, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '10px 8px', gap: 6 }}>
              {/* Scallop circles */}
              {[0,1,2,3].map(i => (
                <div key={i} style={{ width: 14, height: 14, borderRadius: '50%', background: '#f2f2ef', border: '1px solid #e4e4e0' }} />
              ))}
              {/* Barcode lines */}
              <div style={{ display: 'flex', gap: 1.5, marginTop: 4 }}>
                {[3,1,2,1,3,1,2,2,1].map((w, i) => (
                  <div key={i} style={{ width: w, background: '#111', height: 40, borderRadius: 1 }} />
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2, marginTop: 4 }}>
                {[['Seat','001'],['Row','BLD'],['Gate','A1']].map(([l,v]) => (
                  <div key={l} style={{ textAlign: 'right' }}>
                    <span style={{ display: 'block', fontSize: 7, color: '#aaa' }}>{l}</span>
                    <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.04em' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── LED Display ── */}
          <div style={{
            position: 'absolute', top: 160, left: -20, width: 120, height: 120,
            background: '#1a1a1a', borderRadius: 14, zIndex: 4,
            boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
          }}>
            {/* Dot matrix background */}
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
              backgroundSize: '7px 7px',
            }} />
            {/* Lit letters */}
            <span style={{ position: 'relative', zIndex: 1, fontSize: 36, fontWeight: 800, color: '#fff', letterSpacing: '-0.04em', fontFamily: 'monospace' }}>
              SL
            </span>
          </div>

          {/* ── Polaroid collage ── */}
          <div style={{
            position: 'absolute', bottom: 0, right: -10, left: 60, top: 180,
            background: '#c8a882', borderRadius: 12, zIndex: 2,
            boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
            overflow: 'hidden',
          }}>
            {/* Torn top edge illusion */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 20, background: 'linear-gradient(to bottom, rgba(0,0,0,0.08), transparent)' }} />

            {/* Polaroid photos */}
            {[
              { top: 14,  left: 50,  w: 110, h: 90,  rotate: -6,  bg: '#b8d4c8' },
              { top: 10,  left: 170, w: 100, h: 85,  rotate:  4,  bg: '#c8c4d4' },
              { top: 100, left: 10,  w: 95,  h: 80,  rotate:  2,  bg: '#d4c4b0' },
              { top: 90,  left: 120, w: 105, h: 90,  rotate: -3,  bg: '#b0c8b8' },
              { top: 180, left: 55,  w: 100, h: 85,  rotate:  5,  bg: '#d4b8a0' },
              { top: 190, left: 165, w: 90,  h: 80,  rotate: -7,  bg: '#c4d4b8' },
            ].map((p, i) => (
              <div key={i} style={{
                position: 'absolute', top: p.top, left: p.left,
                width: p.w, height: p.h + 24,
                background: '#fff',
                boxShadow: '0 3px 10px rgba(0,0,0,0.18)',
                transform: `rotate(${p.rotate}deg)`,
                padding: '5px 5px 18px',
                borderRadius: 2,
              }}>
                <div style={{ width: '100%', height: p.h, background: p.bg, borderRadius: 1 }} />
              </div>
            ))}

            {/* Leaves */}
            {[
              { top: 40,  left: 30,  r: '60% 40% 70% 30% / 50% 60% 40% 50%', rotate: -20, color: '#5a7a4a' },
              { top: 150, left: 230, r: '40% 60% 30% 70% / 60% 40% 60% 40%', rotate:  30, color: '#4a6a3a' },
              { top: 260, left: 15,  r: '60% 40% 60% 40% / 40% 60% 40% 60%', rotate: -10, color: '#6a8a5a' },
            ].map((l, i) => (
              <div key={i} style={{
                position: 'absolute', top: l.top, left: l.left,
                width: 40, height: 60,
                background: l.color,
                borderRadius: l.r,
                transform: `rotate(${l.rotate}deg)`,
                opacity: 0.85,
              }} />
            ))}

            {/* "capture moments" script text */}
            <p style={{
              position: 'absolute', bottom: 16, right: 16,
              fontSize: 18, fontStyle: 'italic', fontWeight: 300,
              color: '#4a3a2a', lineHeight: 1.2, textAlign: 'right',
              fontFamily: 'Georgia, serif',
            }}>
              capture<br />moments
            </p>
          </div>

        </motion.div>
      </div>
    </section>
  )
}
