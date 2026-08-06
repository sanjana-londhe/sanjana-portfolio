import WorkFeed, { HOME_WORK } from '@/components/home/WorkFeed'

export default function HomePage() {
  return (
    <>
      <p className="bio">
        A Product Designer with 4.5+ years of experience{' '}
        <span className="dim">specializing in how people build, test and ship with AI.</span>
      </p>
      <p className="bio dim">
        Currently working on making complex agent systems legible, not just functional.
      </p>

      <div className="feed-head">
        <span>Selected work</span>
        <span className="count">({HOME_WORK.length})</span>
      </div>

      <WorkFeed items={HOME_WORK} />
    </>
  )
}
