import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import TechStackSection from './sections/TechStackSection'
import WorksSection from './sections/WorksSection'
import ContactSection from './sections/ContactSection'
import Footer from './components/Footer'
import './styles/global.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <TechStackSection />
        <WorksSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
