import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import './App.css'

const FONT_READY_TIMEOUT_MS = 3000

// Loading Screen Component
function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 700)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-background flex items-center justify-center"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-3xl font-bold text-white">MS</span>
          </div>
        </motion.div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 200 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="mt-4 text-sm text-muted-foreground"
        >
          Loading Portfolio...
        </motion.p>
      </div>
    </motion.div>
  )
}

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    // Preload fonts and critical resources. Font loading must never keep the
    // app behind the loading screen, so failures and unsupported browsers
    // resolve the ready state anyway.
    let cancelled = false
    const markReady = () => {
      if (!cancelled) setIsReady(true)
    }
    const fallbackTimer = setTimeout(markReady, FONT_READY_TIMEOUT_MS)

    if (!document.fonts) {
      markReady()
    } else {
      document.fonts.ready
        .then(markReady)
        .catch((error: unknown) => {
          console.error('Font preloading failed; rendering with fallback fonts', error)
          markReady()
        })
    }

    return () => {
      cancelled = true
      clearTimeout(fallbackTimer)
    }
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {(isLoading || !isReady) && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-background"
      >
        <Navigation />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </motion.div>
    </>
  )
}

export default App
