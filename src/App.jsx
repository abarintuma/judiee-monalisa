import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import Navbar from './components/Navbar'
import FloatingPetals from './components/FloatingPetals'
import Landing from './pages/Landing'
import Gallery from './pages/Gallery'
import Messages from './pages/Messages'
import Finale from './pages/Finale'
import './App.css'

function App() {
  const location = useLocation()

  // Scroll to top on every route change for a crisp page transition.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  return (
    <div className="app-shell">
      <FloatingPetals />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/finale" element={<Finale />} />
          <Route path="*" element={<Landing />} />
        </Routes>
      </AnimatePresence>
      <Analytics />
    </div>
  )
}

export default App
