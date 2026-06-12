export function Paperclip({ rotate = -8, size = 52, color = '#A8ADBA', top = -22, left = 24 }: { rotate?: number; size?: number; color?: string; top?: number | string; left?: number | string }) {
  return (
    <span aria-hidden style={{
      position: 'absolute',
      top, left,
      transform: `rotate(${rotate}deg)`,
      zIndex: 4,
      pointerEvents: 'none',
      filter: 'drop-shadow(1px 3px 3px rgba(0,0,0,.18))',
    }}>
      <svg width={size} height={size * 1.7} viewBox="0 0 34 58" fill="none">
        <path
          d="M25 10 C25 5 21 2 16.5 2 C12 2 8 5 8 10 L8 46 C8 52 12.5 56 18 56 C23.5 56 28 52 28 46 L28 16 C28 12.5 25.5 10 22 10 C18.5 10 16 12.5 16 16 L16 42"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </span>
  )
}

export function RulerTicks() {
  return (
    <div aria-hidden style={{
      position: 'absolute', top: 0, left: 16, right: 16, height: 14,
      backgroundImage: 'repeating-linear-gradient(to right, var(--line-2) 0 1px, transparent 1px 12px), repeating-linear-gradient(to right, var(--line-2) 0 1px, transparent 1px 60px)',
      backgroundSize: '12px 6px, 60px 10px',
      backgroundPosition: 'bottom left, bottom left',
      backgroundRepeat: 'repeat-x, repeat-x',
    }} />
  )
}

export function Pencil({ rotate = -8, color = 'var(--paint-g)' }: { rotate?: number; color?: string }) {
  return (
    <svg
      aria-hidden
      width="120" height="20" viewBox="0 0 120 20"
      style={{ transform: `rotate(${rotate}deg)`, display: 'block' }}
    >
      <rect x="0" y="6" width="92" height="8" fill={color} />
      <rect x="0" y="6" width="92" height="2.5" fill="rgba(255,255,255,.35)" />
      <rect x="0" y="11.5" width="92" height="2.5" fill="rgba(0,0,0,.18)" />
      <rect x="86" y="6" width="10" height="8" fill="#E7DFCB" />
      <rect x="94" y="6" width="6" height="8" fill="#D8B26B" />
      <polygon points="100,6 116,10 100,14" fill="#5C4632" />
      <polygon points="112,8.6 116,10 112,11.4" fill="#222" />
    </svg>
  )
}
