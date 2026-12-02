import Lenis from 'lenis'
import { useEffect } from 'react'
import { ContactSection } from './components/ContactSection'
import { FooterSection } from './components/FooterSection'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ProcessSection } from './components/ProcessSection'
import { ServicesSection } from './components/ServicesSection'
import { WorkSection } from './components/WorkSection'

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between overflow-x-hidden">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Hero />
        <ServicesSection />
        <ProcessSection />
        <WorkSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  )
}
