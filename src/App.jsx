import React, { useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Bio from './components/Bio'
import Tools from './components/Tools'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Footer from './components/Footer'
import EditsPage from './components/EditsPage'
import CustomCursor from './components/CustomCursor'
import HeatTrailCanvas from './components/HeatTrailCanvas'
import LoadingScreen from './components/LoadingScreen'
import GrainySidePanel from './components/GrainySidePanel'
import { playClickSound } from './utils/playClickSound'

import Lenis from 'lenis'

function App() {
  const [mainState, setMainState] = useState('initial') // 'initial' | 'black-flash' | 'blur-in' | 'ready'
  const [currentView, setCurrentView] = useState('bio') // 'bio' | 'edits'
  const [isTransitioningView, setIsTransitioningView] = useState(false)
  const hasTriggered = useRef(false)

  useEffect(() => {
    // Global tactile click sound listener
    const handleGlobalClick = () => {
      playClickSound()
    }
    window.addEventListener('pointerdown', handleGlobalClick, { passive: true })

    // Lenis smooth scroll
    const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduce) {
      setMainState('ready')
    } else {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1 - Math.pow(1 - t, 3)),
      })

      function raf(time) {
        lenis.raf(time)
        requestAnimationFrame(raf)
      }
      requestAnimationFrame(raf)

      return () => {
        lenis.destroy()
        window.removeEventListener('pointerdown', handleGlobalClick)
      }
    }

    return () => {
      window.removeEventListener('pointerdown', handleGlobalClick)
    }
  }, [])

  const handleStartMainTransition = () => {
    if (hasTriggered.current) return
    hasTriggered.current = true

    setMainState('black-flash')

    setTimeout(() => {
      setMainState('blur-in')
    }, 550)

    setTimeout(() => {
      setMainState('ready')
    }, 1850)
  }

  // Header name click: switch view
  const handleHeaderNameClick = () => {
    if (isTransitioningView) return
    setIsTransitioningView(true)

    setTimeout(() => {
      setCurrentView((prev) => (prev === 'bio' ? 'edits' : 'bio'))
      setIsTransitioningView(false)
    }, 260)
  }

  const handleDirectBackToBio = () => {
    if (isTransitioningView) return
    setIsTransitioningView(true)

    setTimeout(() => {
      setCurrentView('bio')
      setIsTransitioningView(false)
    }, 260)
  }

  const isDarkMode = currentView === 'edits'

  return (
    <div className={`app-root ${isDarkMode ? 'dark-mode-active' : ''}`}>
      {/* Initial Startup Loading Screen */}
      {mainState !== 'ready' && (
        <LoadingScreen onComplete={handleStartMainTransition} />
      )}

      {/* Kindle E-Ink Black Blur Flash Overlay */}
      <div
        className={`black-flash-overlay ${
          mainState === 'black-flash'
            ? 'active'
            : mainState === 'blur-in'
            ? 'fade-out'
            : ''
        }`}
        aria-hidden="true"
      />

      <div className="global-noise-overlay" aria-hidden="true" />
      <GrainySidePanel />
      <HeatTrailCanvas />
      <CustomCursor />

      {/* Main Shell Container */}
      <main
        className={`container main-blur-transition ${
          mainState === 'blur-in' || mainState === 'ready' ? 'revealed' : ''
        }`}
      >
        {/* Clean Static Header */}
        <Header onHeaderClick={handleHeaderNameClick} />

        {/* Content Below Header with Blur Transition & Inverted Dark Mode */}
        <div className={`content-below-header ${isTransitioningView ? 'is-blurring-out' : 'is-revealed'}`}>
          {currentView === 'bio' ? (
            <>
              <Bio />
              <Tools />
              <Experience />
              <Projects />
              <Footer />
            </>
          ) : (
            <EditsPage onBackToBio={handleDirectBackToBio} />
          )}
        </div>
      </main>
    </div>
  )
}

export default App
