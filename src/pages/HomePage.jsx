import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import HeroSection from '../components/sections/HeroSection'
import StatsSection from '../components/sections/StatsSection'
import ProjetosPreview from '../components/sections/ProjetosPreview'
import ComoFuncionaSection from '../components/sections/ComoFuncionaSection'
import SobreSection from '../components/sections/SobreSection'
import Footer from '../components/layout/Footer'

export default function HomePage() {
  const location = useLocation()

  // Scroll para seção se veio de outra página
  useEffect(() => {
    if (location.state?.scrollTo) {
      setTimeout(() => {
        const el = document.getElementById(location.state.scrollTo)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.state])

  return (
    <div className="pt-16">
      <HeroSection />
      <StatsSection />
      <ProjetosPreview />
      <ComoFuncionaSection />
      <SobreSection />
      <Footer />
    </div>
  )
}
