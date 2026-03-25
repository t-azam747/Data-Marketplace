import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useRush } from '../context/RushContext'
import toast from 'react-hot-toast'
import './RushMission.css'

const MOCK_CODE = `// SOROBAN SMART CONTRACT MISSION
// GOAL: Fix the vulnerability in the claim_reward function

pub fn claim_reward(env: Env, player: Address, amount: i128) {
    player.require_auth();
    
    let mut stats: PlayerStats = env.storage().instance().get(&player).unwrap();
    
    // VULNERABILITY: No check for rewards balance
    // TODO: Add balance verification and state update
    
    token::Client::new(&env, &contract_id).transfer(&env.current_contract_address(), &player, &amount);
}`

export default function RushMission() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { rushes, submitSolution } = useRush()
  const [rush, setRush] = useState(null)
  const [solution, setSolution] = useState('')
  const [logs, setLogs] = useState(['Initializing secure environment...', 'Connecting to Stellar Testnet...', 'Fetching mission parameters...'])
  const [timeLeft, setTimeLeft] = useState(600) // 10 minutes in seconds

  useEffect(() => {
    const found = rushes.find(r => r.id === parseInt(id))
    if (!found) {
      toast.error("Mission not found!")
      navigate('/arena')
      return
    }
    setRush(found)

    // Log simulation
    const logInterval = setInterval(() => {
      const messages = [
        "Scanning for vulnerabilities...",
        "Analyzing instruction sets...",
        "Compiling WASM bytecode...",
        "Optimizing gas consumption...",
        "Broadcasting state updates..."
      ]
      setLogs(prev => [...prev, messages[Math.floor(Math.random() * messages.length)]].slice(-6))
    }, 4000)

    // Timer simulation
    const timerInterval = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => {
      clearInterval(logInterval)
      clearInterval(timerInterval)
    }
  }, [id, rushes, navigate])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleSubid = (e) => {
    e.preventDefault()
    if (!solution.trim()) {
      toast.error("Please enter your solution hash or code.")
      return
    }
    submitSolution(rush.id, solution)
    navigate('/dashboard')
  }

  if (!rush) return null

  return (
    <div className="mission-page">
      <div className="container">
        <div className="mission-grid">
          {/* Left Panel: Context & Logs */}
          <motion.div 
            className="mission-sidebar"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="glass-card mission-info">
              <span className={`difficulty-badge ${rush.difficulty.toLowerCase()}`}>
                {rush.difficulty}
              </span>
              <h2>{rush.title}</h2>
              <p>{rush.description}</p>
              
              <div className="mission-stats">
                <div className="m-stat">
                  <label>Bounty</label>
                  <span>{rush.reward} XLM</span>
                </div>
                <div className="m-stat">
                  <label>Time Remaining</label>
                  <span className="timer-active">{formatTime(timeLeft)}</span>
                </div>
              </div>
            </div>

            <div className="glass-card mission-logs mt-20">
              <h3>System Logs</h3>
              <div className="log-container">
                {logs.map((log, i) => (
                  <div key={i} className="log-entry">
                    <span className="log-time">[{new Date().toLocaleTimeString()}]</span> {log}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Panel: Editor & Submission */}
          <motion.div 
            className="mission-main"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="glass-card editor-container">
              <div className="editor-header">
                <div className="editor-tabs">
                  <div className="tab active">contract.rs</div>
                  <div className="tab">test.rs</div>
                </div>
                <div className="status-indicator">
                  <span className="dot pulse"></span> LIVE SESSION
                </div>
              </div>
              <pre className="code-display">
                <code>{MOCK_CODE}</code>
              </pre>
            </div>

            <form className="submission-box glass-card mt-20" onSubmit={handleSubid}>
              <h3>Submit Solution</h3>
              <div className="input-with-button">
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Enter solution hash or corrected code snippet..." 
                  value={solution}
                  onChange={e => setSolution(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-primary">
                  Broadcast Solution
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
