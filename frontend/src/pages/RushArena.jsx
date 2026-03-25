import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRush } from '../context/RushContext'
import RushCard from '../components/RushCard'
import './Marketplace.css' // We can reuse the CSS or rename it later

export default function RushArena() {
  const { rushes } = useRush()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filteredRushes = rushes.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase()) || 
                          r.description.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'All' || r.difficulty === filter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="marketplace-page">
      <section className="section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1>Rush <span className="gradient-text">Arena</span></h1>
            <p className="section-subtitle">Pick your mission. Code against the clock. Win rewards.</p>
          </motion.div>

          <div className="marketplace-controls glass-card">
            <div className="search-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input 
                type="text" 
                placeholder="Search missions..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field"
              />
            </div>
            
            <div className="filter-group">
              {['All', 'Easy', 'Medium', 'Hard', 'Expert'].map(f => (
                <button 
                  key={f}
                  className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="marketplace-grid">
            <AnimatePresence mode="popLayout">
              {filteredRushes.map((rush) => (
                <motion.div
                  key={rush.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <RushCard rush={rush} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredRushes.length === 0 && (
            <div className="no-results">
              <p>No active rushes found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
