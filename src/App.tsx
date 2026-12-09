import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import Background from './components/Background'
import Footer from './components/Footer'
import BootScreen from './components/BootScreen'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

// Has the boot screen already played in this browser session?
function alreadyBooted() {
  try {
    return sessionStorage.getItem('booted') === '1'
  } catch {
    return false
  }
}

function App() {
  const [booted, setBooted] = useState(alreadyBooted)

  const finishBoot = useCallback(() => {
    try {
      sessionStorage.setItem('booted', '1')
    } catch {
      // storage unavailable: ignore
    }
    setBooted(true)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!booted && <BootScreen key="boot" onDone={finishBoot} />}
      </AnimatePresence>

      <Background />
      <Navbar />

      <main>
        {/* The key change makes the hero replay its entrance after the boot screen */}
        <Hero key={booted ? 'ready' : 'waiting'} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  )
}

export default App