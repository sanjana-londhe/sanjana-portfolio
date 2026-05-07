import Hero from '@/components/home/Hero'
import CompaniesStrip from '@/components/home/CompaniesStrip'
import WorkSection from '@/components/home/WorkSection'
import Philosophy from '@/components/home/Philosophy'
import Testimonials from '@/components/home/Testimonials'
import Contact from '@/components/home/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CompaniesStrip />
      <WorkSection />
      <Philosophy />
      <Testimonials />
      <Contact />
    </>
  )
}
