import Link from 'next/link'

export type WorkItem = {
  title: string
  kind: string
  cat: 'AI tool, Saas' | 'B2C, Consumer Products' | 'Old work'
  year: string
  img: string
  href: string | null
}

export const ALL_WORK: WorkItem[] = [
  { title: 'Workbench',            kind: 'Internal Tooling', cat: 'AI tool, Saas',          year: "'26", img: '/images/projects/workbench-cover-figma.webp',        href: '/work/workbench' },
  { title: 'Simulation',           kind: 'AI Evaluation',    cat: 'AI tool, Saas',          year: "'25", img: '/images/projects/simulation-cover-figma.webp', href: 'https://www.figma.com/deck/0ocjWH0gT9aSC1RBTqyRY7/Agent-simulation-casestudy?node-id=1-175&t=Wchn9lFRrCzyOj8m-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1' },
  { title: 'Orin',                 kind: 'Productivity',     cat: 'B2C, Consumer Products', year: "'25", img: '/images/projects/orin-cover-figma.webp',            href: 'https://orin-hazel.vercel.app' },
  { title: 'Nook',                 kind: 'Daily Canvas',     cat: 'B2C, Consumer Products', year: "'26", img: '/images/projects/nook-preview.svg',                href: null },
  { title: 'FlyFin Membership',    kind: 'Fintech',          cat: 'Old work',               year: "'24", img: '/images/projects/flyfin-membership.png',           href: 'https://www.figma.com/proto/bFiWN5BgMZjCX35EGmYvcV/FlyFin-Casestudy?node-id=3-83&t=U7qUFLvJXMs30Cin-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A83' },
  { title: 'The Good Creator Co.', kind: 'SaaS Platform',    cat: 'Old work',               year: "'23", img: '/images/projects/good-creator-co.png',             href: 'https://www.figma.com/proto/6IjeovpjwRZpEKU0yhoIPz/GCC-casestudy?node-id=13-206&t=YEgpcQI49Uu0Xk0T-1&scaling=contain&content-scaling=fixed&page-id=0%3A1' },
  { title: 'SW Premier League',    kind: 'Prediction Game',  cat: 'Old work',               year: "'23", img: '/images/projects/sw-premier-league.png',           href: 'https://app.notion.com/p/sanjanaa/ScoopWhoop-Live-on-31st-March-3f5e5fd8f6d945859abfd10da7178d81?source=copy_link' },
]

export const HOME_WORK = ALL_WORK.slice(0, 6)

export default function WorkFeed({ items }: { items: WorkItem[] }) {
  return (
    <>
      {items.map(w => {
        const body = (
          <>
            <div className="shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={w.img} alt={w.title} />
            </div>
            <div className="cap">
              <span>
                <b>{w.title}</b> <span className="dim">• {w.kind}</span>
              </span>
              <span className="dim">{w.year}</span>
            </div>
          </>
        )

        if (!w.href) return <div key={w.title} className="item">{body}</div>
        if (w.href.startsWith('/')) return <Link key={w.title} href={w.href} className="item">{body}</Link>
        return (
          <a key={w.title} href={w.href} target="_blank" rel="noopener noreferrer" className="item">
            {body}
          </a>
        )
      })}
    </>
  )
}
