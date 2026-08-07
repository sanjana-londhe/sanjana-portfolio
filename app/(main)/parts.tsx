import Link from 'next/link'

/** Registration ticks at the four corners of a band or box. */
export function Cross() {
  return (
    <>
      <i className="x tl" /><i className="x tr" /><i className="x bl" /><i className="x br" />
    </>
  )
}

/**
 * A full-width horizontal band inside the ruled column — the unit the whole
 * layout is built from. Every band carries corner ticks and a closing hairline.
 */
export function Band({
  id, className = '', pad = true, ticks = true, children,
}: {
  id?: string
  className?: string
  pad?: boolean
  ticks?: boolean
  children: React.ReactNode
}) {
  return (
    <section id={id} className={`band ${pad ? 'band-pad' : ''} ${className}`}>
      {ticks && <Cross />}
      {children}
    </section>
  )
}

/** Mono uppercase kicker above a band heading. */
export function Eyebrow({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return <div className={`eyebrow-lf mono ${center ? 'is-center' : ''}`}>{children}</div>
}

/**
 * Alternating feature band: kicker, heading, prose and a link on one side,
 * media on the other.
 */
export function Feature({
  id, kicker, title, body, points, href, linkLabel = 'Read case study', img, alt, flip, mediaRatio,
}: {
  id?: string
  kicker: string
  title: string
  body: string[]
  points?: string[]
  href?: string | null
  linkLabel?: string
  img?: string
  alt?: string
  flip?: boolean
  mediaRatio?: '4:3' | '16:9'
}) {
  const inner = (
    <>
      <div className="feature-copy">
        <Eyebrow>{kicker}</Eyebrow>
        <h2>{title}</h2>
        {body.map(p => <p key={p}>{p}</p>)}
        {points && (
          <ul className="cs-points">
            {points.map(pt => <li key={pt}>{pt}</li>)}
          </ul>
        )}
        {href && <span className="btn ghost feature-btn">{linkLabel}</span>}
      </div>
      <div className={`feature-media ${mediaRatio === '16:9' ? 'is-16x9' : ''}`}>
        {img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt={alt ?? title} />
        )}
      </div>
    </>
  )

  // The whole band is the click target.
  if (!href) return <Band id={id} className={`feature ${flip ? 'is-flip' : ''}`}>{inner}</Band>

  const cls = `band feature is-link htch ${flip ? 'is-flip' : ''}`
  return href.startsWith('/')
    ? <Link id={id} href={href} className={cls}><Cross />{inner}</Link>
    : (
      <a id={id} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        <Cross />{inner}
      </a>
    )
}

/**
 * A case-study section: one bordered container holding a header and a body of
 * boxes. Sections are visually separate from each other, boxes nest inside.
 */
export function Section({
  id, kicker, title, count, ticks = true, children,
}: {
  id?: string
  kicker?: string
  title: string
  count?: string
  ticks?: boolean
  children: React.ReactNode
}) {
  return (
    <section id={id} className="cs-section">
      {ticks && <Cross />}
      <header className="cs-section-head">
        <div>
          {kicker && <Eyebrow>{kicker}</Eyebrow>}
          <h2>{title}</h2>
        </div>
        {count && <span className="count mono">{count}</span>}
      </header>
      <div className="cs-section-body">{children}</div>
    </section>
  )
}

/** A bordered box inside a section. */
export function Box({
  className = '', children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return <div className={`cs-box ${className}`}>{children}</div>
}

export type Row = {
  title: string
  kind?: string
  meta?: string
  right?: string
  href?: string | null
}

/** Hairline row list, used inside bands that hold a table of things. */
export function Rows({ rows }: { rows: Row[] }) {
  return (
    <div className="rows">
      {rows.map(r => {
        const inner = (
          <>
            <span className="r-title">{r.title}</span>
            <span className="r-kind">{r.kind}</span>
            <span className="r-cat mono">{r.meta}</span>
            <span className="r-year mono">{r.right}</span>
          </>
        )
        if (!r.href) return <div key={r.title} className="row is-off">{inner}</div>
        if (r.href.startsWith('/')) return <Link key={r.title} href={r.href} className="row brk htch">{inner}</Link>
        return (
          <a key={r.title} href={r.href} target="_blank" rel="noopener noreferrer" className="row brk htch">
            {inner}
          </a>
        )
      })}
    </div>
  )
}

export type Metric = { v: string; label: string; note: string }

/** A metric table — value, label, note as one row per metric, no hover. */
export function MetricRows({ items }: { items: Metric[] }) {
  return (
    <div className="metric-table">
      {items.map(m => (
        <div key={m.label} className="metric-row">
          <span className="metric-v mono">{m.v}</span>
          <span className="metric-label">{m.label}</span>
          <span className="metric-note">{m.note}</span>
        </div>
      ))}
    </div>
  )
}

/** A bordered label/value table with a header band, e.g. a case snapshot. */
export function SnapshotTable({ heading, rows }: { heading: string; rows: { title: string; kind: string }[] }) {
  return (
    <div className="snap-table">
      <div className="band-head-inner"><h2>{heading}</h2></div>
      {rows.map(r => (
        <div key={r.title} className="snap-row">
          <div className="snap-row-label mono">{r.title}</div>
          <div className="snap-row-value">{r.kind}</div>
        </div>
      ))}
    </div>
  )
}

/** Two cells split by a vertical rule, each a big numeral plus a caption. */
export function StatPair({ items }: { items: { value: string; note: string }[] }) {
  return (
    <Band className="statpair" pad={false}>
      {items.map(s => (
        <div key={s.value} className="statcell">
          <span className="statnum">{s.value}</span>
          <span className="statnote">{s.note}</span>
        </div>
      ))}
    </Band>
  )
}

/** Label + pill row. */
export function PillRow({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="pill-row">
      <div className="pill-row-label">{label}</div>
      <div className="pill-row-items">
        {items.map(i => <span key={i} className="pill">{i}</span>)}
      </div>
    </div>
  )
}
