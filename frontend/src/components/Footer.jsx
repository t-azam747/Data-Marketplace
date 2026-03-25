import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                <defs>
                  <linearGradient id="footLogoGrad" x1="0" y1="0" x2="32" y2="32">
                    <stop stopColor="var(--accent-primary)" />
                    <stop offset="1" stopColor="var(--accent-secondary)" />
                  </linearGradient>
                </defs>
                <rect width="32" height="32" rx="10" fill="url(#footLogoGrad)" />
                <path d="M8 12l8 8 8-8" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="gradient-text" style={{ fontWeight: 800 }}>Rush Arena</span>
            </div>
            <p className="footer-tagline">The ultimate competitive smart contract platform on Stellar Soroban.</p>
          </div>

          <div className="footer-section">
            <h4>Platform</h4>
            <a href="/arena">The Arena</a>
            <a href="/create">Launch Mission</a>
            <a href="/dashboard">Player Stats</a>
          </div>

          <div className="footer-section">
            <h4>Ecosystem</h4>
            <a href="https://stellar.org" target="_blank" rel="noreferrer">Stellar Network</a>
            <a href="https://soroban.stellar.org" target="_blank" rel="noreferrer">Soroban Docs</a>
            <a href="https://freighter.app" target="_blank" rel="noreferrer">Freighter Wallet</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Smart Contract Rush. Built on Stellar.</span>
          <span className="footer-built">
            Ignited with ⚡ for the Soroban community
          </span>
        </div>
      </div>
    </footer>
  )
}
