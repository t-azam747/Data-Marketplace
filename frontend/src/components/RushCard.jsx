import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useRush } from '../context/RushContext'
import './RushCard.css'

export default function RushCard({ rush }) {
  const { joinRush } = useRush()
  const navigate = useNavigate()

  const handleEnter = () => {
    joinRush(rush.id)
    navigate(`/rush/${rush.id}`)
  }

  return (
    <motion.div 
      className="rush-card glass-card"
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="rush-card-header">
        <span className={`difficulty-badge ${rush.difficulty.toLowerCase()}`}>
          {rush.difficulty}
        </span>
        <div className="rush-timer">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          {rush.endsIn}
        </div>
      </div>

      <h3 className="rush-title">{rush.title}</h3>
      <p className="rush-desc">{rush.description}</p>

      <div className="rush-footer">
        <div className="rush-stat">
          <span className="stat-label">Prize Pool</span>
          <span className="stat-val">{rush.reward} XLM</span>
        </div>
        <div className="rush-stat">
          <span className="stat-label">Entry Stake</span>
          <span className="stat-val">{rush.stake} XLM</span>
        </div>
      </div>

      <button className="btn btn-primary btn-block" onClick={handleEnter}>
        Enter Rush
      </button>

    </motion.div>
  )
}
