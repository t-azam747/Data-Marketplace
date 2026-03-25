/*
 * Soroban contract interaction utilities for Smart Contract Rush.
 */

const CONTRACT_ID = import.meta.env.VITE_SOROBAN_CONTRACT_ID || 'CDRLNIAWHX62MKLEELMJHW2E6XEC7ZRBJV25ZTJ3RG7BGLZFZUT3Z3FI'
const NETWORK = import.meta.env.VITE_SOROBAN_RPC_URL || 'https://soroban-testnet.stellar.org'
const NETWORK_PASSPHRASE = import.meta.env.VITE_SOROBAN_NETWORK_PASSPHRASE || 'Test SDF Network ; September 2015'

/**
 * Build a transaction to call a contract function.
 */
export async function callContract(method, args = {}) {
  console.log(`[Soroban] Calling ${method} on ${CONTRACT_ID} with args:`, args)
  // In demo mode, return mock results
  return { success: true, method, args, timestamp: Date.now() }
}

/**
 * Initialize a new competition.
 */
export async function createCompetition({ title, reward, stake, duration }) {
  return callContract('create_competition', { title, reward, stake, duration })
}

/**
 * Player joins a competition.
 */
export async function joinRush({ player, competitionId }) {
  return callContract('join_rush', { player, competitionId })
}

/**
 * Submit a solution to a competition.
 */
export async function submitSolution({ player, competitionId, solutionHash }) {
  return callContract('submit_solution', { player, competitionId, solutionHash })
}

/**
 * Fetch competition details.
 */
export async function getCompetition(competitionId) {
  return callContract('get_competition', { competitionId })
}

export { CONTRACT_ID, NETWORK, NETWORK_PASSPHRASE }
