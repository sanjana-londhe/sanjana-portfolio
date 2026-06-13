export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden
      style={{ flexShrink: 0, transform: 'rotate(-4deg)' }}
    >
      {/* hand-drawn-ish circle */}
      <path
        d="M20 2.5
           C 30 2, 37.5 9.5, 37.5 20
           C 37.5 30.5, 30 38, 20 37.5
           C 9.5 37, 2.5 30, 2.5 20
           C 2.5 10, 10 3, 20 2.5 Z"
        fill="var(--paint-r)"
      />
      <text
        x="50%"
        y="56%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="var(--font-serif), serif"
        fontSize="22"
        fill="var(--paper)"
      >
        S
      </text>
    </svg>
  )
}
