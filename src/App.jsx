import { useState, useEffect } from 'react'
import './App.css'
import Hero from './components/Hero'
import Innovations from './components/Innovations'
import DigitalBharat from './components/DigitalBharat'
import TeamMessage from './components/TeamMessage'
import Footer from './components/Footer'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      <Hero scrolled={scrolled} />
      <Innovations />
      <DigitalBharat />
      <TeamMessage />
      <Footer />
    </div>
  )
}

export default App