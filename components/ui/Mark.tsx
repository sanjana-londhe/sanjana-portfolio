export default function Mark({ children, color, rotate = -1 }: { children: React.ReactNode; color: string; rotate?: number }) {
  return (
    <span style={{
      display: 'inline-block',
      background: color,
      padding: '1px 10px',
      borderRadius: 3,
      transform: `rotate(${rotate}deg)`,
      boxShadow: '0 1px 0 rgba(255,255,255,.6) inset',
    }}>
      {children}
    </span>
  )
}
