import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useWallet } from '../context/WalletContext'
import './Navbar.css'

export default function Navbar() {
  const { address, shortAddress, isConnecting, connect, disconnect } = useWallet()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/marketplace', label: 'Marketplace' },
    { to: '/upload', label: 'Upload' },
    { to: '/dashboard', label: 'Dashboard' },
  ]

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <div className="navbar-logo">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32">
                  <stop stopColor="var(--accent-primary)" />
                  <stop offset="1" stopColor="var(--accent-secondary)" />
                </linearGradient>
              </defs>
              <rect width="32" height="32" rx="10" fill="url(#logoGrad)" />
              <path d="M8 12l8 8 8-8" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16 20v4" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <span className="navbar-title">Rush</span>
        </Link>

        <div className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
          <Link
            to="/arena"
            className={`navbar-link ${location.pathname === '/arena' ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            Arena
            {location.pathname === '/arena' && (
              <motion.div className="navbar-link-indicator" layoutId="nav-indicator" />
            )}
          </Link>
          <Link
            to="/create"
            className={`navbar-link ${location.pathname === '/create' ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            Create
            {location.pathname === '/create' && (
              <motion.div className="navbar-link-indicator" layoutId="nav-indicator" />
            )}
          </Link>
          <Link
            to="/dashboard"
            className={`navbar-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            Dashboard
            {location.pathname === '/dashboard' && (
              <motion.div className="navbar-link-indicator" layoutId="nav-indicator" />
            )}
          </Link>
        </div>

        <div className="navbar-actions">
          {address ? (
            <div className="wallet-connected">
              <div className="wallet-dot" />
              <span className="wallet-address">{shortAddress}</span>
              <button className="btn btn-secondary btn-sm" onClick={disconnect}>
                Disconnect
              </button>
            </div>
          ) : (
            <button
              className="btn btn-primary btn-sm"
              onClick={connect}
              disabled={isConnecting}
            >
              {isConnecting ? (
                <span className="spinner" />
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="6" width="20" height="14" rx="2" />
                    <path d="M2 10h20M6 14h.01" />
                  </svg>
                  Connect Wallet
                </>
              )}
            </button>
          )}

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className={`hamburger ${mobileOpen ? 'open' : ''}`} />
          </button>
        </div>
      </div>
    </motion.nav>
  )
}
