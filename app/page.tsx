import IntroStatement from '@/components/home/IntroStatement'
import WorkSection    from '@/components/home/WorkSection'
import Philosophy     from '@/components/home/Philosophy'
import Testimonials   from '@/components/home/Testimonials'
import UICarousel     from '@/components/ui/UICarousel'

export default function HomePage() {
  return (
    <>
      <IntroStatement />
      <WorkSection />
      <Philosophy />
      <Testimonials />
      <UICarousel />
    </>
  )
}
