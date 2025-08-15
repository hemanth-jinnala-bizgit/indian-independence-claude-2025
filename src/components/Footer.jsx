import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-message">
          Proud to be part of the nation that gifted Zero to the world - making all digital innovation possible! 🇮🇳✨
        </p>
        
        <div className="footer-divider"></div>
        
        <div className="footer-bottom">
          
          <p className="copyright">
            © 2024 BizCloud Experts | Celebrating 79 Glorious Years of Indian Independence
          </p>
          
          <div className="footer-links">
            <a href="https://www.bizcloudexperts.com" target="_blank" rel="noopener noreferrer">
              BizCloud Experts
            </a>
            <span className="separator">•</span>
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0) }}>
              Back to Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer