'use client'

import { useEffect, useRef } from 'react'

// Profile now sits above the greeting in the left rail, so it's out of the pile.
const STICKERS = [
  { src: '/images/stickers/Cat.svg',        scale: 0.9 },
  { src: '/images/stickers/Flowers.svg',    scale: 0.9 },
  { src: '/images/stickers/Laptop.svg',     scale: 0.9 },
  { src: '/images/stickers/Novel.svg',      scale: 0.9 },
  { src: '/images/stickers/Paintbrush.svg', scale: 0.9 },
  { src: '/images/stickers/Starfish.svg',   scale: 0.9 },
  { src: '/images/stickers/Sunflower.svg',  scale: 0.9 },
  { src: '/images/stickers/tulips.svg',     scale: 0.9 },
]

/** Base sticker diameter as a share of the container's smaller dimension. */
const SIZE_RATIO = 0.42

type Body = {
  x: number; y: number
  vx: number; vy: number
  r: number
  scale: number
  a: number       // fixed tilt, set once on placement — never touched by physics
  el: HTMLImageElement
  asleep: boolean
  quiet: number
}

const GRAVITY = 0.42
const DAMP = 0.992
const BOUNCE = 0.52
const FLOOR_FRICTION = 0.9
// A resting body can pick up a fresh, tiny collision impulse every frame —
// gravity pushes it back into a neighbour right after the overlap is
// corrected, so a "new" collision fires again next frame, forever. That
// jitter never fully decays on its own, so bodies get a real sleep state:
// once truly quiet for a few frames, velocity is zeroed and the body is
// skipped entirely until grabbed or struck hard enough to wake it.
const SLEEP_SPEED = 0.05
const SLEEP_FRAMES = 12
const WAKE_IMPULSE = 0.6

/**
 * A physics sticker wall. On first load the pile visibly falls in and settles;
 * after that it sits at rest until someone grabs a sticker. A resize re-solves
 * the pile silently — no second fall-in — so nothing drifts on its own once
 * the wall has already settled. Position, collisions, dragging and throwing
 * are fully simulated; rotation is not — each sticker keeps the tilt it was
 * given on placement, so nothing ever spins.
 */
export default function StickerWall() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) host.classList.add('is-static')

    let w = 0
    let h = 0
    let settled = false
    let everSolved = false
    let fallFrames = 0

    const baseRadius = () => Math.max(16, (Math.min(w, h) * SIZE_RATIO) / 2)

    const bodies: Body[] = STICKERS.map(({ src, scale }) => {
      const el = document.createElement('img')
      el.className = 'sticker'
      el.src = src
      el.alt = ''
      el.draggable = false
      el.style.opacity = '0'          // hidden until placed for the first time
      host.appendChild(el)
      return { x: 0, y: 0, vx: 0, vy: 0, r: 20, scale, a: 0, el, asleep: false, quiet: 0 }
    })

    // ── drag ───────────────────────────────────────
    let held: Body | null = null
    let px = 0, py = 0, lastX = 0, lastY = 0

    const pointFrom = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const onDown = (e: PointerEvent) => {
      if (!settled) return
      const p = pointFrom(e)
      if (p.x < 0 || p.y < 0 || p.x > w || p.y > h) return
      const hit = [...bodies].reverse().find(b => Math.hypot(b.x - p.x, b.y - p.y) < b.r)
      if (!hit) return
      held = hit
      held.asleep = false
      held.quiet = 0
      px = lastX = p.x; py = lastY = p.y
      host.classList.add('is-grabbing')
    }
    const onMove = (e: PointerEvent) => {
      if (!held) return
      lastX = px; lastY = py
      const p = pointFrom(e)
      px = p.x; py = p.y
    }
    const onUp = () => {
      if (held) {
        held.vx = (px - lastX) * 1.6
        held.vy = (py - lastY) * 1.6
      }
      held = null
      host.classList.remove('is-grabbing')
    }
    if (!reduceMotion) {
      window.addEventListener('pointerdown', onDown)
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onUp)
    }

    // ── simulation ─────────────────────────────────
    const integrate = () => {
      for (const b of bodies) {
        if (b.asleep && b !== held) continue   // truly at rest — untouched by gravity too

        if (b === held) {
          b.vx = px - b.x
          b.vy = py - b.y
          b.x = px; b.y = py
        } else {
          b.vy += GRAVITY
          b.vx *= DAMP
          b.vy *= DAMP
          b.x += b.vx
          b.y += b.vy
        }

        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * BOUNCE }
        if (b.x > w - b.r) { b.x = w - b.r; b.vx = -Math.abs(b.vx) * BOUNCE }
        if (b.y > h - b.r) {
          b.y = h - b.r
          b.vy = -Math.abs(b.vy) * BOUNCE
          b.vx *= FLOOR_FRICTION
        }
        if (b.y < -600) { b.y = -600; b.vy = 0 }
      }

      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i]!, c = bodies[j]!
          const aFixed = a.asleep && a !== held
          const cFixed = c.asleep && c !== held
          if (aFixed && cFixed) continue   // neither can move — nothing to resolve

          const dx = c.x - a.x, dy = c.y - a.y
          const d = Math.hypot(dx, dy) || 0.01
          const overlap = a.r + c.r - d
          if (overlap > 0) {
            const nx = dx / d, ny = dy / d
            if (!aFixed && !cFixed) {
              const push = overlap / 2
              if (a !== held) { a.x -= nx * push; a.y -= ny * push }
              if (c !== held) { c.x += nx * push; c.y += ny * push }
            } else if (cFixed) {
              if (a !== held) { a.x -= nx * overlap; a.y -= ny * overlap }
            } else {
              if (c !== held) { c.x += nx * overlap; c.y += ny * overlap }
            }

            const rel = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny
            if (rel < 0) {
              const imp = rel * BOUNCE
              if (!aFixed) { a.vx += imp * nx; a.vy += imp * ny }
              if (!cFixed) { c.vx -= imp * nx; c.vy -= imp * ny }
              // A sleeping body only wakes if actually struck, not nudged by jitter.
              if (aFixed && Math.abs(imp) > WAKE_IMPULSE) { a.asleep = false; a.quiet = 0 }
              if (cFixed && Math.abs(imp) > WAKE_IMPULSE) { c.asleep = false; c.quiet = 0 }
            }
          }
        }
      }

      // Put genuinely quiet bodies to sleep so gravity can't re-wake them
      // from nothing — this is what breaks the infinite-jitter loop.
      for (const b of bodies) {
        if (b === held || b.asleep) continue
        const speed = Math.max(Math.abs(b.vx), Math.abs(b.vy))
        if (speed < SLEEP_SPEED) {
          if (++b.quiet > SLEEP_FRAMES) { b.asleep = true; b.vx = b.vy = 0 }
        } else {
          b.quiet = 0
        }
      }
    }

    const paint = () => {
      for (const b of bodies) {
        b.el.style.transform =
          `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0) rotate(${b.a}deg)`
      }
    }

    const place = () => {
      const r = baseRadius()
      bodies.forEach((b, i) => {
        b.r = r * b.scale
        b.el.style.width = b.el.style.height = `${b.r * 2}px`
        b.x = b.r + Math.random() * Math.max(1, w - b.r * 2)
        b.y = -b.r - i * (r * 0.6)
        b.vx = (Math.random() - 0.5) * 1.2
        b.vy = 0
        b.a = (Math.random() - 0.5) * 30   // a gentle, fixed lean — never animated
        b.asleep = false
        b.quiet = 0
      })
    }

    /** Silent re-solve for resizes after the first fall-in has already played. */
    const resolveInstantly = () => {
      place()
      for (let i = 0; i < 1200; i++) integrate()
      for (const b of bodies) { b.vx = b.vy = 0; b.asleep = true; b.quiet = 0 }
      paint()
      bodies.forEach(b => { b.el.style.opacity = '1' })
      settled = true
    }

    const ro = new ResizeObserver(() => {
      const nw = host.clientWidth, nh = host.clientHeight
      if (nw < 40 || nh < 60) return
      const changed = Math.abs(nw - w) > 4 || Math.abs(nh - h) > 4
      w = nw; h = nh
      if (!everSolved) {
        // First time we have real dimensions: either drop the pile in frame by
        // frame (motion allowed) or settle it instantly (reduced motion).
        everSolved = true
        place()
        paint()
        if (reduceMotion) {
          for (let i = 0; i < 1200; i++) integrate()
          for (const b of bodies) { b.vx = b.vy = 0; b.asleep = true; b.quiet = 0 }
          paint()
        }
        bodies.forEach(b => { b.el.style.opacity = '1' })
        if (reduceMotion) settled = true
      } else if (changed) {
        resolveInstantly()
      }
    })
    ro.observe(host)

    let raf = 0
    const step = () => {
      if (!everSolved) {
        const nw = host.clientWidth, nh = host.clientHeight
        if (nw >= 40 && nh >= 60) { w = nw; h = nh; everSolved = true; place(); paint(); bodies.forEach(b => { b.el.style.opacity = '1' }) }
      } else if (!settled) {
        // Falling in: integrate every frame until every body has gone to sleep.
        integrate()
        paint()
        fallFrames++
        if (bodies.every(b => b.asleep) || fallFrames > 600) {
          // The frame cap is a safety net — sleep should always resolve this
          // on its own well before 10s, but nothing should be able to wedge
          // "settled" at false forever and block dragging.
          for (const b of bodies) { b.vx = b.vy = 0; b.asleep = true; b.quiet = 0 }
          settled = true
        }
      } else {
        const moving = !!held || bodies.some(b => !b.asleep)
        if (moving) { integrate(); paint() }
      }
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      bodies.forEach(b => b.el.remove())
    }
  }, [])

  return <div ref={hostRef} className="stickers" aria-hidden="true" />
}
