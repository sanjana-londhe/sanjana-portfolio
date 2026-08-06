'use client'

import { useState } from 'react'

export default function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div>
      {items.map((f, i) => (
        <div key={f.q} className="qa">
          <button type="button" className="brk" onClick={() => setOpen(open === i ? null : i)}>
            {f.q}<span className="sign">{open === i ? '−' : '+'}</span>
          </button>
          {open === i && <p>{f.a}</p>}
        </div>
      ))}
    </div>
  )
}
