import type { Metadata } from 'next'
import Link from 'next/link'
import WorkFeed, { ALL_WORK } from '@/components/home/WorkFeed'

export const metadata: Metadata = {
  title: 'Work — Sanjana Londhe',
  description: 'Case studies and projects.',
}

const FILTERS = ['All', 'AI tool, Saas', 'B2C, Consumer Products', 'Old work'] as const

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>
}) {
  const { cat } = await searchParams
  const active = FILTERS.find(f => f === cat) ?? 'All'
  const items = active === 'All' ? ALL_WORK : ALL_WORK.filter(w => w.cat === active)

  return (
    <>
      <h1 className="page-title">My Work.</h1>

      <div className="filters">
        {FILTERS.map(f => (
          <Link
            key={f}
            href={f === 'All' ? '/work' : `/work?cat=${encodeURIComponent(f)}`}
            className={f === active ? 'on' : undefined}
            scroll={false}
          >
            {f}
          </Link>
        ))}
      </div>

      <WorkFeed items={items} />
    </>
  )
}
