import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { WalletProvider } from './context/WalletContext'
import { RushProvider } from './context/RushContext'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <WalletProvider>
        <RushProvider>
          <App />
          <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'var(--bg-tertiary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              borderRadius: '16px',
              fontSize: '0.9rem',
              backdropFilter: 'blur(10px)',
            },
          }}
        />
        </RushProvider>
      </WalletProvider>
    </BrowserRouter>
  </StrictMode>
)
