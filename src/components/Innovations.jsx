import { useEffect, useRef } from 'react'
import './Innovations.css'

const innovations = [
  {
    id: 1,
    title: "Sanskrit: The Perfect Language",
    year: "1500 BCE",
    description: "NASA declared it the most suitable language for AI",
    icon: "🕉️",
    impact: "Foundation of computational linguistics & AI",
    fact: "Only language with zero ambiguity in syntax",
    color: "card-gradient-1"
  },
  {
    id: 2,
    title: "Aryabhata's Zero & Pi",
    year: "476 CE",
    description: "Invented zero, calculated Pi to 4 decimals, knew Earth rotates",
    icon: "0️⃣",
    impact: "Without Zero, no binary, no computers, no digital world",
    fact: "Calculated Earth's circumference 1000 years before Columbus",
    color: "card-gradient-2"
  },
  {
    id: 3,
    title: "Surgery Pioneer: Sushruta",
    year: "600 BCE",
    description: "Father of Surgery - performed cataract surgery, plastic surgery",
    icon: "⚕️",
    impact: "300+ surgical procedures documented, still used today",
    fact: "First to use anesthesia and sterilization",
    color: "card-gradient-3"
  },
  {
    id: 4,
    title: "Chess: Chaturanga",
    year: "6th Century",
    description: "Invented the game that trains strategic minds globally",
    icon: "♟️",
    impact: "600M+ players worldwide, foundation of AI research",
    fact: "Indian GMs dominate world chess - Vishy, Gukesh, Praggnanandhaa",
    color: "card-gradient-4"
  },
  {
    id: 5,
    title: "UPI: The Payment Revolution",
    year: "2016-Present",
    description: "10 Billion transactions/month, inspired global digital payments",
    icon: "💳",
    impact: "46% of global real-time payments happen in India",
    fact: "France, Singapore, UAE adopted Indian UPI system",
    color: "card-gradient-5"
  },
  {
    id: 6,
    title: "ISRO: Space on a Shoestring",
    year: "1969-Present",
    description: "Mars for $74M, Moon landing for $75M, 104 satellites in one go",
    icon: "🚀",
    impact: "Cheapest & most efficient space program globally",
    fact: "Chandrayaan-3 cost less than movie 'Interstellar'",
    color: "card-gradient-6"
  },
  {
    id: 7,
    title: "IT Revolution: Silicon Valley's Backbone",
    year: "1990s-Present",
    description: "$250B IT industry, powers 80% of Fortune 500",
    icon: "💻",
    impact: "Indian CEOs run Google, Microsoft, Adobe, IBM, Twitter",
    fact: "1 in 3 Silicon Valley engineers are Indian",
    color: "card-gradient-7"
  },
  {
    id: 8,
    title: "Yoga: Mind-Body Revolution",
    year: "5000 BCE",
    description: "300M+ practitioners globally, $88B industry",
    icon: "🧘",
    impact: "UN declared International Yoga Day, practiced in 200+ countries",
    fact: "Reduces healthcare costs by $2,500/person annually",
    color: "card-gradient-8"
  },
  {
    id: 9,
    title: "Vaccine Superpower",
    year: "2020-2023",
    description: "2.2B COVID vaccines administered, exported to 100+ nations",
    icon: "💉",
    impact: "Largest vaccination drive in history - 1B+ people",
    fact: "Vaccinated more people than US + EU combined",
    color: "card-gradient-9"
  },
  {
    id: 10,
    title: "Green Revolution 2.0",
    year: "2020-Present",
    description: "#1 in renewable energy growth, 175GW solar target",
    icon: "🌱",
    impact: "Created International Solar Alliance with 120+ countries",
    fact: "Building world's largest renewable energy park (30GW)",
    color: "card-gradient-10"
  }
]

function Innovations() {
  const cardsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card)
    })

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card)
      })
    }
  }, [])

  return (
    <section className="innovations-section">
      
      <div className="container">
          <h2 className="main-title">10 Mind-Blowing Indian Innovations</h2>


        <div className="innovations-grid">
          <div className="left-column">
            {innovations.slice(0, 5).map((innovation, index) => (
              <div
                key={innovation.id}
                ref={(el) => cardsRef.current[index] = el}
                className={`innovation-static-card ${innovation.color}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-header">
                  <span className="card-number">#{innovation.id}</span>
                  <span className="card-year">{innovation.year}</span>
                </div>
                
                <div className="card-icon-large">{innovation.icon}</div>
                
                <h3 className="card-title">{innovation.title}</h3>
                <p className="card-description">{innovation.description}</p>
                
                <div className="card-divider"></div>
                
                <div className="fact-box">
                  <span className="fact-label">🤯 Mind-Blowing Fact</span>
                  <p>{innovation.fact}</p>
                </div>
                
                <div className="impact-box">
                  <span className="impact-label">🌍 Global Impact</span>
                  <p>{innovation.impact}</p>
                </div>
                
                <div className="card-glow"></div>
              </div>
            ))}
          </div>

          <div className="right-column">
            {innovations.slice(5, 10).map((innovation, index) => (
              <div
                key={innovation.id}
                ref={(el) => cardsRef.current[index + 5] = el}
                className={`innovation-static-card ${innovation.color}`}
                style={{ animationDelay: `${(index + 5) * 0.1}s` }}
              >
                <div className="card-header">
                  <span className="card-number">#{innovation.id}</span>
                  <span className="card-year">{innovation.year}</span>
                </div>
                
                <div className="card-icon-large">{innovation.icon}</div>
                
                <h3 className="card-title">{innovation.title}</h3>
                <p className="card-description">{innovation.description}</p>
                
                <div className="card-divider"></div>
                
                <div className="fact-box">
                  <span className="fact-label">🤯 Mind-Blowing Fact</span>
                  <p>{innovation.fact}</p>
                </div>
                
                <div className="impact-box">
                  <span className="impact-label">🌍 Global Impact</span>
                  <p>{innovation.impact}</p>
                </div>
                
                <div className="card-glow"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="bottom-message">
          <p className="pride-text">
            🇮🇳 Every Innovation a Revolution, Every Indian a Visionary 🇮🇳
          </p>
          <p className="legacy-text">
            From the land that gave you Zero to the nation powering your favorite tech companies
          </p>
        </div>
      </div>
    </section>
  )
}

export default Innovations