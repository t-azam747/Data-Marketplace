import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { CONTRACT_ID, joinRush as joinRushContract, submitSolution as submitSolutionContract } from '../utils/soroban'

const RushContext = createContext(null)

const STORAGE_KEY_RUSHES = 'rush_competitions_v1'
const STORAGE_KEY_USER_STATS = 'rush_user_stats_v1'

export function RushProvider({ children }) {
  const [rushes, setRushes] = useState([])
  const [userStats, setUserStats] = useState({
    activeRushes: 0,
    completedChallenges: 0,
    totalRewards: 0,
    rank: 'Unranked'
  })

  // Mock data for initial state
  const mockRushes = [
    {
      id: 1,
      title: "Solidity Speedrun",
      description: "Optimize a gas-heavy contract in under 10 minutes.",
      stake: 50,
      reward: 500,
      difficulty: "Hard",
      endsIn: "2h 45m"
    },
    {
      id: 2,
      title: "Soroban Security Rush",
      description: "Find and fix 3 vulnerabilities in the provided Soroban contract.",
      stake: 10,
      reward: 150,
      difficulty: "Medium",
      endsIn: "5h 12m"
    },
    {
      id: 3,
      title: "Rust Logic Challenge",
      description: "Implement a sliding window algorithm for state transition.",
      stake: 25,
      reward: 300,
      difficulty: "Expert",
      endsIn: "45m"
    }
  ]

  useEffect(() => {
    const savedRushes = localStorage.getItem(STORAGE_KEY_RUSHES)
    const savedStats = localStorage.getItem(STORAGE_KEY_USER_STATS)

    if (savedRushes) {
      setRushes(JSON.parse(savedRushes))
    } else {
      setRushes(mockRushes)
      localStorage.setItem(STORAGE_KEY_RUSHES, JSON.stringify(mockRushes))
    }

    if (savedStats) {
      setUserStats(JSON.parse(savedStats))
    }
  }, [])

  const joinRush = useCallback(async (id) => {
    console.log(`[Rush] Interacting with contract ${CONTRACT_ID}`)
    await joinRushContract({ competitionId: id })

    toast.success(`Entered Rush Arena! Good luck.`, {
      icon: '⚡',
      style: {
        background: 'var(--bg-tertiary)',
        color: 'var(--accent-primary)',
        border: '1px solid var(--accent-primary)',
      }
    })
    setUserStats(prev => {
      const updated = { ...prev, activeRushes: prev.activeRushes + 1 }
      localStorage.setItem(STORAGE_KEY_USER_STATS, JSON.stringify(updated))
      return updated
    })
  }, [])

  const submitSolution = useCallback(async (id, solutionHash) => {
    console.log(`[Rush] Submitting to contract ${CONTRACT_ID}`)
    await submitSolutionContract({ competitionId: id, solutionHash })
    
    toast.success(`Mission Accomplished! Rewards pending...`, {
      icon: '🏆'
    })
    setUserStats(prev => {
      const updated = {
        ...prev,
        activeRushes: Math.max(0, prev.activeRushes - 1),
        completedChallenges: prev.completedChallenges + 1,
        totalRewards: prev.totalRewards + (rushes.find(r => r.id === id)?.reward || 0)
      }
      localStorage.setItem(STORAGE_KEY_USER_STATS, JSON.stringify(updated))
      return updated
    })
  }, [rushes])

  return (
    <RushContext.Provider value={{ 
      rushes,
      userStats,
      joinRush,
      submitSolution
    }}>
      {children}
    </RushContext.Provider>
  )
}

export function useRush() {
  const context = useContext(RushContext)
  if (!context) throw new Error('useRush must be used within RushProvider')
  return context
}
