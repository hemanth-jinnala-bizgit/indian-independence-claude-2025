import { useEffect, useState, useRef } from 'react'
import './DigitalBharat.css'

const comparisons = [
  {
    category: "Digital Payments",
    then: { icon: "💵", text: "Cash-only economy", value: "0%" },
    now: { icon: "📱", text: "12 BILLION UPI transactions/month", value: "46%" },
    animation: "slideFromLeft"
  },
  {
    category: "Space Technology",
    then: { icon: "🐂", text: "Bullock carts & bicycles", value: "0" },
    now: { icon: "🚀", text: "Landing on Moon's South Pole", value: "#1" },
    animation: "slideFromRight"
  },
  {
    category: "Tech CEOs",
    then: { icon: "📦", text: "Brain drain to West", value: "100%" },
    now: { icon: "👑", text: "Indians run Google, Microsoft, Adobe", value: "40%" },
    animation: "slideFromLeft"
  },
  {
    category: "Global Influence",
    then: { icon: "🌾", text: "Colony for 200 years", value: "0" },
    now: { icon: "🌍", text: "5th largest economy, G20 leader", value: "$4.1T" },
    animation: "slideFromRight"
  },
  {
    category: "Innovation",
    then: { icon: "🏭", text: "Importing everything", value: "90%" },
    now: { icon: "🧬", text: "World's vaccine factory", value: "60%" },
    animation: "slideFromLeft"
  },
  {
    category: "Startups",
    then: { icon: "🎪", text: "License Raj", value: "0" },
    now: { icon: "🦄", text: "100+ unicorns worth $350B+", value: "#3" },
    animation: "slideFromRight"
  }
]

function DigitalBharat() {
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef(null)
  const cardsRef = useRef([])
  const statsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      { threshold: 0.1 }
    )

    cardsRef.current.forEach((card) => {
      if (card) cardObserver.observe(card)
    })

    statsRef.current.forEach((stat) => {
      if (stat) cardObserver.observe(stat)
    })

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current)
      cardsRef.current.forEach((card) => {
        if (card) cardObserver.unobserve(card)
      })
      statsRef.current.forEach((stat) => {
        if (stat) cardObserver.unobserve(stat)
      })
    }
  }, [])

  return (
    <section className="digital-bharat-section" ref={sectionRef}>
      <div className="animated-bg">
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
        <div className="particle particle-3"></div>
        <div className="particle particle-4"></div>
      </div>

      <div className="container">
        <div className={`section-header ${visible ? 'visible' : ''}`}>
          <h2 className="section-title">
            <span className="title-top">The Incredible Transformation</span>
            <span className="title-main">
              <span className="year-1947">1947</span>
              <span className="vs-text">VS</span>
              <span className="year-2025">2025</span>
            </span>
            <span className="title-bottom">79 Years That Shocked The World</span>
          </h2>
          <div className="title-underline"></div>
        </div>

        <div className="comparisons-container">
          {comparisons.map((item, index) => (
            <div 
              key={index} 
              ref={(el) => cardsRef.current[index] = el}
              className={`comparison-card ${item.animation}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="card-category">
                <span className="category-name">{item.category}</span>
                <div className="category-line"></div>
              </div>

              <div className="comparison-content">
                <div className="then-section">
                  <div className="year-badge">1947</div>
                  <div className="icon-container then-icon">
                    <span className="main-icon">{item.then.icon}</span>
                    <div className="icon-pulse"></div>
                  </div>
                  <div className="value-display">{item.then.value}</div>
                  <p className="description">{item.then.text}</p>
                </div>

                <div className="transformation-arrow">
                  <div className="arrow-line"></div>
                  <div className="arrow-head">➤</div>
                  <div className="transformation-text">TRANSFORMED</div>
                </div>

                <div className="now-section">
                  <div className="year-badge now">2025</div>
                  <div className="icon-container now-icon">
                    <span className="main-icon">{item.now.icon}</span>
                    <div className="icon-glow"></div>
                  </div>
                  <div className="value-display now-value">{item.now.value}</div>
                  <p className="description">{item.now.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="stats-showcase">
          <h3 className="stats-title">India Today: Numbers That Command Respect</h3>
          <div className="stats-grid">
            <div 
              ref={(el) => statsRef.current[0] = el}
              className="stat-item stat-gradient-1"
            >
              <div className="stat-icon">💰</div>
              <div className="stat-value">$4.1T</div>
              <div className="stat-label">GDP (Overtaking Japan!)</div>
              <div className="stat-progress">
                <div className="progress-bar" style={{ width: '85%' }}></div>
              </div>
            </div>

            <div 
              ref={(el) => statsRef.current[1] = el}
              className="stat-item stat-gradient-2"
            >
              <div className="stat-icon">🌐</div>
              <div className="stat-value">950M+</div>
              <div className="stat-label">Internet Users</div>
              <div className="stat-progress">
                <div className="progress-bar" style={{ width: '95%' }}></div>
              </div>
            </div>

            <div 
              ref={(el) => statsRef.current[2] = el}
              className="stat-item stat-gradient-3"
            >
              <div className="stat-icon">💻</div>
              <div className="stat-value">$250B</div>
              <div className="stat-label">IT Exports Revenue</div>
              <div className="stat-progress">
                <div className="progress-bar" style={{ width: '90%' }}></div>
              </div>
            </div>

            <div 
              ref={(el) => statsRef.current[3] = el}
              className="stat-item stat-gradient-4"
            >
              <div className="stat-icon">📲</div>
              <div className="stat-value">46%</div>
              <div className="stat-label">Of ALL Global Digital Payments!</div>
              <div className="stat-progress">
                <div className="progress-bar" style={{ width: '100%' }}></div>
              </div>
            </div>

            <div 
              ref={(el) => statsRef.current[4] = el}
              className="stat-item stat-gradient-5"
            >
              <div className="stat-icon">👨‍💻</div>
              <div className="stat-value">75M</div>
              <div className="stat-label">Tech Jobs Created</div>
              <div className="stat-progress">
                <div className="progress-bar" style={{ width: '80%' }}></div>
              </div>
            </div>

            <div 
              ref={(el) => statsRef.current[5] = el}
              className="stat-item stat-gradient-6"
            >
              <div className="stat-icon">5️⃣G</div>
              <div className="stat-value">#1</div>
              <div className="stat-label">Fastest 5G Rollout</div>
              <div className="stat-progress">
                <div className="progress-bar" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="achievement-section">
          <div className="achievement-card">
            <h3 className="achievement-title">🎯 Did You Know?</h3>
            <div className="achievement-grid">
              <div className="achievement-item">
                <span className="achievement-icon">🎓</span>
                <p>India produces <strong>1.5 million engineers</strong> annually - powering global innovation!</p>
              </div>
              <div className="achievement-item">
                <span className="achievement-icon">🚀</span>
                <p>We send <strong>rockets to Mars</strong> for less than Hollywood makes a <strong>space movie</strong>!</p>
              </div>
              <div className="achievement-item">
                <span className="achievement-icon">👑</span>
                <p>Your <strong>Google</strong>, <strong>Microsoft</strong>, and <strong>Adobe</strong> — all have Indian CEOs!</p>
              </div>
              <div className="achievement-item">
                <span className="achievement-icon">🏥</span>
                <p>We vaccinated <strong>1 billion people</strong> faster than anyone thought possible!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DigitalBharat