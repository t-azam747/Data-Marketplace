import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { useWallet } from '../context/WalletContext'
import { useRush } from '../context/RushContext'
import RushCard from '../components/RushCard'
import './Dashboard.jsx.css'

const chartData = [
  { name: 'Mon', score: 120 },
  { name: 'Tue', score: 210 },
  { name: 'Wed', score: 180 },
  { name: 'Thu', score: 320 },
  { name: 'Fri', score: 280 },
  { name: 'Sat', score: 410 },
  { name: 'Sun', score: 380 },
]

export default function Dashboard() {
  const { address, connect } = useWallet()
  const { userStats, rushes } = useRush()

  if (!address) {
    return (
      <div className="dashboard-page flex-center">
        <motion.div
          className="glass-card auth-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="auth-icon">⚡</div>
          <h2>Arena Access Locked</h2>
          <p>Please connect your wallet to view your performance and active Rushes.</p>
          <button className="btn btn-primary" onClick={connect}>Initialize Session</button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="dashboard-page">
      <div className="container section">
        <motion.div
          className="dashboard-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>Player <span className="gradient-text">Dashboard</span></h1>
          <p>Analyze your performance and track your climb to the top.</p>
        </motion.div>

        <div className="dashboard-stats-row">
          <div className="glass-card stat-card">
            <span className="stat-label">Total Rewards</span>
            <span className="stat-value gradient-text">{userStats.totalRewards.toLocaleString()} XLM</span>
            <span className="stat-delta positive">+240 XLM this week</span>
          </div>

          <div className="glass-card stat-card">
            <span className="stat-label">Completions</span>
            <span className="stat-value">{userStats.completedChallenges}</span>
            <span className="stat-delta positive">+3 new achievements</span>
          </div>

          <div className="glass-card stat-card">
            <span className="stat-label">Current Rank</span>
            <span className="stat-value">{userStats.rank}</span>
            <span className="stat-delta">N/A</span>
          </div>
        </div>

        <div className="dashboard-main-grid">
          <div className="glass-card chart-container">
            <div className="card-header">
              <h3>Score Progression</h3>
              <div className="chart-tabs">
                <button className="tab active">7D</button>
                <button className="tab">30D</button>
                <button className="tab">ALL</button>
              </div>
            </div>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="var(--text-muted)" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    dy={10}
                  />
                  <YAxis 
                    stroke="var(--text-muted)" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--bg-tertiary)', 
                      borderColor: 'var(--border-color)',
                      borderRadius: '12px',
                      color: 'var(--text-primary)'
                    }}
                    itemStyle={{ color: 'var(--accent-primary)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="var(--accent-primary)" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorScore)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="dashboard-content-grid">
            <div className="owned-datasets-section">
              <div className="card-header">
                <h3>Active Missions</h3>
                <span className="badge badge-accent">{userStats.activeRushes} Active</span>
              </div>
              <div className="dashboard-dataset-list">
                {userStats.activeRushes > 0 ? (
                  rushes.slice(0, userStats.activeRushes).map((rush) => (
                    <RushCard key={rush.id} rush={rush} />
                  ))
                ) : (
                  <div className="empty-state glass-card">
                    <p>No active missions at the moment.</p>
                    <a href="/arena" className="btn btn-secondary btn-sm">Enter Arena</a>
                  </div>
                )}
              </div>
            </div>

            <div className="purchased-datasets-section">
              <div className="card-header">
                <h3>Past Triumphs</h3>
                <span className="badge badge-success">0 Completed</span>
              </div>
              <div className="dashboard-dataset-list">
                <div className="empty-state glass-card">
                  <p>Check back after completing your first Rush!</p>
                  <a href="/arena" className="btn btn-secondary btn-sm">Browse Challenges</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
