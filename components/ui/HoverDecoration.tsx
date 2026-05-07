'use client'

import { useState } from 'react'

type Props = {
  normalSvg:  string
  hoveredSvg: string
  style:      React.CSSProperties
}

export default function HoverDecoration({ normalSvg, hoveredSvg, style }: Props) {
  const [hov, setHov] = useState(false)

  return (
    <div
      style={{ position: 'absolute', width: 80, height: 80, ...style }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div
        style={{ width: 80, height: 80, position: 'absolute', top: 0, left: 0, transition: 'opacity 0.3s ease', opacity: hov ? 0 : 1 }}
        dangerouslySetInnerHTML={{ __html: normalSvg }}
      />
      <div
        style={{ width: 80, height: 80, position: 'absolute', top: 0, left: 0, transition: 'opacity 0.3s ease', opacity: hov ? 1 : 0 }}
        dangerouslySetInnerHTML={{ __html: hoveredSvg }}
      />
    </div>
  )
}
