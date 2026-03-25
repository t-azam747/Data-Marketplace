import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import './Upload.css' // We can reuse the CSS or rename it later

export default function CreateRush() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    stake: '',
    reward: '',
    difficulty: 'Medium',
    duration: '1'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production, this would call create_competition in the smart contract
    toast.success('Rush Challenge Created!')
    navigate('/arena')
  }

  return (
    <div className="upload-page">
      <section className="section">
        <div className="container max-w-2xl">
          <motion.div 
            className="upload-card glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="section-header">
              <h2>Launch a <span className="gradient-text">Rush</span></h2>
              <p className="section-subtitle">Set the stakes. Define the challenge.</p>
            </div>

            <form className="upload-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Mission Title</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="e.g. Soroban Token Logic"
                  required
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description & Rules</label>
                <textarea 
                  className="input-field" 
                  placeholder="What needs to be built? What are the constraints?"
                  required
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Prize Pool (XLM)</label>
                  <input 
                    type="number" 
                    className="input-field" 
                    placeholder="500"
                    required
                    value={formData.reward}
                    onChange={e => setFormData({...formData, reward: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Entry Stake (XLM)</label>
                  <input 
                    type="number" 
                    className="input-field" 
                    placeholder="10"
                    required
                    value={formData.stake}
                    onChange={e => setFormData({...formData, stake: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Difficulty</label>
                  <select 
                    className="input-field"
                    value={formData.difficulty}
                    onChange={e => setFormData({...formData, difficulty: e.target.value})}
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                    <option>Expert</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Duration (Hours)</label>
                  <select 
                    className="input-field"
                    value={formData.duration}
                    onChange={e => setFormData({...formData, duration: e.target.value})}
                  >
                    <option value="1">1 Hour</option>
                    <option value="6">6 Hours</option>
                    <option value="24">24 Hours</option>
                    <option value="48">48 Hours</option>
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary btn-lg btn-block">
                  Broadcast Mission
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        .max-w-2xl { max-width: 800px; margin: 0 auto; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .form-actions { margin-top: 12px; }
        .btn-block { width: 100%; justify-content: center; }
        @media (max-width: 640px) { .form-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  )
}
