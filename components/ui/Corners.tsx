export function Corner({ flip, flipY }: { flip?: boolean; flipY?: boolean }) {
  return (
    <svg
      width="12" height="12" viewBox="0 0 12 12" fill="none"
      style={{ transform: `scale(${flip ? -1 : 1},${flipY ? -1 : 1})`, display: 'block' }}
    >
      <path d="M0 12 L0 0 L12 0" stroke="#aaa" strokeWidth="1.5" fill="none" />
    </svg>
  )
}

export function BoxCorners() {
  const s: React.CSSProperties = { position: 'absolute', lineHeight: 0 }
  return (
    <>
      <span style={{ ...s, top: -1,    left: -1  }}><Corner /></span>
      <span style={{ ...s, top: -1,    right: -1 }}><Corner flip /></span>
      <span style={{ ...s, bottom: -1, left: -1  }}><Corner flipY /></span>
      <span style={{ ...s, bottom: -1, right: -1 }}><Corner flip flipY /></span>
    </>
  )
}

export function DividerWithCorners() {
  const s: React.CSSProperties = { position: 'absolute', lineHeight: 0 }
  return (
    <div style={{ position: 'relative', borderTop: '1px solid var(--border)' }}>
      <span style={{ ...s, top: -1, left: -1  }}><Corner /></span>
      <span style={{ ...s, top: -1, right: -1 }}><Corner flip /></span>
    </div>
  )
}
