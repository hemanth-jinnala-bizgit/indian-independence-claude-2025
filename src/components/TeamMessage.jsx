import { useState } from 'react'
import './TeamMessage.css'

function TeamMessage() {
  const [shared, setShared] = useState(false)

  const handleShare = () => {
    const shareText = "Working with Indian innovators @BizCloudExperts—where zero meets infinity. Happy #75YearsOfIndia! 🪷 #ZeroToDigitalDominance"
    
    if (navigator.share) {
      navigator.share({
        title: 'India\'s 75 Years of Innovation',
        text: shareText,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(shareText)
      setShared(true)
      setTimeout(() => setShared(false), 3000)
    }
  }

  const shareOnLinkedIn = () => {
    const text = encodeURIComponent("Working with Indian innovators—where zero meets infinity. Happy #75YearsOfIndia! 🪷 #ZeroToDigitalDominance")
    const url = encodeURIComponent(window.location.href)
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}&summary=${text}`, '_blank')
  }

  const shareOnTwitter = () => {
    const text = encodeURIComponent("Working with Indian innovators @BizCloudExperts—where zero meets infinity. Happy #75YearsOfIndia! 🪷 #ZeroToDigitalDominance")
    const url = encodeURIComponent(window.location.href)
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank')
  }

  return (
    <section className="team-message-section">
      <div className="container">
        <div className="message-card">
          <h2 className="message-title">A Personal Message from Hemanth Jinnala to Our Amazing Team</h2>
          
          <div className="quote-container">
            <div className="quote-marks">"</div>
            <p className="quote-text">
              Dear Team, as we celebrate <span className="highlight">79 years</span> of independence,
              remember that we're not just developers—we're inheritors of a 
              <span className="highlight">5000-year legacy</span> of innovation. From inventing 
              <span className="highlight">Zero</span> to leading the <span className="highlight">AI revolution</span>,
              India's genius flows through our code. Together at BizCloud Experts, we're writing the next chapter!
            </p>
            <div className="quote-marks closing">"</div>
          </div>

          <div className="author">
            <div className="author-avatar">HJ</div>
            <div className="author-info">
              <div className="author-name">Hemanth Jinnala</div>
              <div className="author-title">Software Engineer, BizCloud Experts</div>
            </div>
          </div>
        </div>

        <div className="cta-section">
          <h3 className="cta-title">Jai Hind, Jai Innovation! 🇮🇳</h3>
          <p className="cta-subtitle"></p>
        
        </div>

        <div className="collaboration-banner">
          <div className="team-appreciation">
            <h3 className="appreciation-title">To My Incredible Team at BizCloud Experts</h3>
            <div className="appreciation-grid">
              <div className="appreciation-item">
                <span className="appreciation-icon">🧠</span>
                <p>You carry the DNA of Aryabhata & Ramanujan</p>
              </div>
              <div className="appreciation-item">
                <span className="appreciation-icon">💪</span>
                <p>Your code powers Fortune 500 companies</p>
              </div>
              <div className="appreciation-item">
                <span className="appreciation-icon">🌟</span>
                <p>You're not just engineers, you're innovation architects</p>
              </div>
              <div className="appreciation-item">
                <span className="appreciation-icon">🏆</span>
                <p>Together, we're unstoppable!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TeamMessage