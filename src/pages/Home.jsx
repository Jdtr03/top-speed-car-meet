import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar      from '../components/Navbar'
import Hero        from '../components/Hero'
import EventsGrid  from '../components/EventsGrid'
import Schedule    from '../components/Schedule'
import CtaSection  from '../components/CtaSection'
import Footer      from '../components/Footer'

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <EventsGrid />
        <Schedule />
        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
