import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useWallet } from '../context/WalletContext'
import { useRush } from '../context/RushContext'
import RushCard from '../components/RushCard'
import './Home.css'

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <span ref={ref} className="stat-value gradient-text">
      {isInView ? value.toLocaleString() : '0'}{suffix}
    </span>
  )
}

export default function Home() {
  const { connect, address } = useWallet()
  const { rushes } = useRush()
  const featured = rushes.slice(0, 3)

  const stats = [
    { label: 'Active Rushes', value: 12, suffix: '' },
    { label: 'Total Prize Pool', value: 25000, suffix: ' XLM' },
    { label: 'Solutions Submitted', value: 1420, suffix: '+' },
    { label: 'Experts Ranked', value: 85, suffix: '' },
  ]

  const howItWorks = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      ),
      title: 'Join a Rush',
      desc: 'Browse active competitions. Stake a small amount of XLM to enter the arena.',
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Solve & Submit',
      desc: 'Code your solution and submit before the timer runs out. Speed and accuracy matter.',
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 15l-2 5 2 2 2-2-2-5z" />
          <path d="M12 15V3" />
          <path d="M8 8l4-5 4 5" />
        </svg>
      ),
      title: 'Claim Rewards',
      desc: 'Top players share the prize pool. Rewards are distributed instantly via smart contracts.',
    },
  ]

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="hero-badge">
              <span className="badge badge-accent">⚡ COMPETITION IS LIVE</span>
            </div>
            <h1 className="hero-title">
              Code Fast.{' '}
              <span className="gradient-text">Build Better. Win Big.</span>
            </h1>
            <p className="hero-subtitle">
              Join the ultimate high-stakes smart contract arena on Stellar. 
              Compete against top developers, solve complex challenges, and earn instant rewards.
            </p>
            <div className="hero-actions">
              <Link to="/arena" className="btn btn-primary btn-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
                Enter the Arena
              </Link>
              {!address && (
                <button className="btn btn-secondary btn-lg" onClick={connect}>
                  Initialize Wallet
                </button>
              )}
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="hero-glow" />
            <div className="hero-timer">
              <div className="timer-circle">
                <span className="timer-val">45:22</span>
                <span className="timer-label">TIME REMAINING</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <motion.div
            className="stats-grid"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>How It <span className="gradient-text">Works</span></h2>
            <p className="section-subtitle">Three simple steps to start earning from your data</p>
          </motion.div>

          <div className="how-grid">
            {howItWorks.map((step, i) => (
              <motion.div
                key={step.title}
                className="how-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="how-icon">{step.icon}</div>
                <div className="how-step-num">0{i + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Datasets */}
      <section className="section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>Live <span className="gradient-text">Rushes</span></h2>
            <p className="section-subtitle">Active competitions you can join right now</p>
          </motion.div>

          <div className="featured-grid">
            {featured.map((rush) => (
              <RushCard key={rush.id} rush={rush} />
            ))}
          </div>

          <div className="section-cta">
            <Link to="/arena" className="btn btn-secondary btn-lg">
              View All Rushes →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
