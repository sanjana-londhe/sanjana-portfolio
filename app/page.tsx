import IntroStatement from '@/components/home/IntroStatement'
import StickyNotes    from '@/components/home/StickyNotes'
import WorkSection    from '@/components/home/WorkSection'
import WeekendBuilds  from '@/components/home/WeekendBuilds'
import Philosophy     from '@/components/home/Philosophy'
import Testimonials   from '@/components/home/Testimonials'
import IdeasCTA       from '@/components/home/IdeasCTA'

export default function HomePage() {
  return (
    <>
      <IntroStatement />
      <StickyNotes />
      <WorkSection />
      <WeekendBuilds />
      <Philosophy />
      <Testimonials />
      <IdeasCTA />
    </>
  )
}
