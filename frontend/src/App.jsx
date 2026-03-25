import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import RushArena from './pages/RushArena'
import CreateRush from './pages/CreateRush'
import Dashboard from './pages/Dashboard'
import RushMission from './pages/RushMission'
import './App.css'

export default function App() {
  const location = useLocation()

  return (
    <div className="app-shell">
      <Navbar />
      
      <main className="main-content">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={
              <PageWrapper>
                <Home />
              </PageWrapper>
            } />
            <Route path="/arena" element={
              <PageWrapper>
                <RushArena />
              </PageWrapper>
            } />
            <Route path="/create" element={
              <PageWrapper>
                <CreateRush />
              </PageWrapper>
            } />
            <Route path="/dashboard" element={
              <PageWrapper>
                <Dashboard />
              </PageWrapper>
            } />
            <Route path="/rush/:id" element={
              <PageWrapper>
                <RushMission />
              </PageWrapper>
            } />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.3, cubicBezier: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}
