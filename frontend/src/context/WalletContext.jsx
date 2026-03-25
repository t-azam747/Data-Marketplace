import { createContext, useContext, useState, useCallback } from 'react'
import toast from 'react-hot-toast'

const WalletContext = createContext(null)

export function WalletProvider({ children }) {
  const [address, setAddress] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)

  const connect = useCallback(async () => {
    setIsConnecting(true)
    try {
      if (typeof window.freighterApi !== 'undefined') {
        const { requestAccess } = await import('@stellar/freighter-api')
        const addr = await requestAccess()
        setAddress(addr)
        toast.success('Wallet connected!')
      } else {
        // Demo mode – generate a mock address
        const mockAddr = 'G' + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'.split('').sort(() => Math.random() - 0.5).join('').slice(0, 55)
        setAddress(mockAddr)
        toast.success('Connected in demo mode')
      }
    } catch (err) {
      toast.error('Failed to connect wallet')
      console.error(err)
    } finally {
      setIsConnecting(false)
    }
  }, [])

  const disconnect = useCallback(() => {
    setAddress(null)
    toast('Wallet disconnected', { icon: '👋' })
  }, [])

  const shortAddress = address
    ? `${address.slice(0, 4)}...${address.slice(-4)}`
    : null

  return (
    <WalletContext.Provider value={{ address, shortAddress, isConnecting, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const ctx = useContext(WalletContext)
  if (!ctx) throw new Error('useWallet must be used within WalletProvider')
  return ctx
}
