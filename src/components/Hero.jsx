import { useEffect, useState } from 'react'
import './Hero.css'

function Hero({ scrolled }) {
  const [zeroOpacity, setZeroOpacity] = useState(0)
  const [binaryVisible, setBinaryVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setZeroOpacity(1), 500)
    setTimeout(() => setBinaryVisible(true), 1500)
  }, [])

  return (
    <section className="hero-section">
      <div className="gradient-bg">
        <div className="floating-elements">
          <span className="zero" style={{ opacity: zeroOpacity }}>0</span>
          {binaryVisible && (
            <div className="binary-code">
              <span>01001001</span>
              <span>01001110</span>
              <span>01000100</span>
            </div>
          )}
        </div>
        
        <div className="hero-content">
          <h1 className="hero-title">
            From Vedas to Vectors
            <span className="subtitle">India's Legacy of Innovation Continues.</span>
          </h1>
          
          <div className="hero-text">
            <p className="independence-message">
              Celebrating 79 Years of Independence! 
            </p>
            <p className="hero-description">
              Celebrating the nation that gifted the world 
              <span className="highlight"> Zero</span>, 
              <span className="highlight"> Yoga</span>, and the 
              <span className="highlight"> Digital Revolution</span> 🇮🇳
            </p>
          </div>

          <div className="flag-animation">
            <div className="flag-stripe saffron"></div>
            <div className="flag-stripe white">
              <div className="ashoka-chakra">
                <div className="chakra-spokes"></div>
              </div>
            </div>
            <div className="flag-stripe green"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero