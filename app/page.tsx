import IntroSplash    from '@/components/home/IntroSplash'
import Hero           from '@/components/home/Hero'
import StickyNotes    from '@/components/home/StickyNotes'
import CompaniesStrip from '@/components/home/CompaniesStrip'
import WorkSection    from '@/components/home/WorkSection'
import WeekendBuilds  from '@/components/home/WeekendBuilds'
import Philosophy     from '@/components/home/Philosophy'
import Testimonials   from '@/components/home/Testimonials'

export default function HomePage() {
  return (
    <>
      <IntroSplash />
      <Hero />
      <StickyNotes />
      <CompaniesStrip />
      <WorkSection />
      <WeekendBuilds />
      <Philosophy />
      <Testimonials />
    </>
  )
}
