import { ContactSection } from './components/ContactSection'
import { FooterSection } from './components/FooterSection'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ProcessSection } from './components/ProcessSection'
import { ServicesSection } from './components/ServicesSection'
import { WorkSection } from './components/WorkSection'

export default function App() {
  return (
    <div className="min-h-screen bg-[#030303] text-white flex flex-col justify-between overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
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
