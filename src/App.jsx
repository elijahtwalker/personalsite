import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Hero from './components/Hero'
import About from './components/About'
import Footer from './components/Footer'
import MouseGlow from './components/MouseGlow'
import ThemeToggle from './components/ThemeToggle'
import BubbleCursor from './components/BubbleCursor'
import VantaFog from './components/VantaFog'
import Views from './pages/Views'

function Home() {
  return (
    <div className="relative overflow-x-hidden">
      <VantaFog />
      <BubbleCursor />
      <MouseGlow />
      <ThemeToggle />
      <Hero />
      <About />
      <Footer />
    </div>
  )
}

// ThemeProvider sits above the router so the light/dark choice carries between pages.
function App() {
  useEffect(() => {
    const primary = new Audio('/button1.mp3')
    const secondary = new Audio('/button2.mp3')
    primary.volume = secondary.volume = 0.24
    const playClick = (event) => {
      const control = event.target.closest('button:enabled, a[href], [role="button"]')
      if (!control || control.dataset.sound === 'off') return
      const click = control.dataset.sound === 'primary' ? primary : secondary
      click.currentTime = 0
      click.play().catch(() => {})
    }
    document.addEventListener('click', playClick, true)
    return () => document.removeEventListener('click', playClick, true)
  }, [])

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/views" element={<Views />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
