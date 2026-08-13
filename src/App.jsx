import React, { useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Bio from './components/Bio'
import Tools from './components/Tools'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import LoadingScreen from './components/LoadingScreen'
import GrainySidePanel from './components/GrainySidePanel'
import { playClickSound } from './utils/playClickSound'

import Lenis from 'lenis'

function App() {
  const [mainState, setMainState] = useState('initial') // 'initial' | 'black-flash' | 'blur-in' | 'ready'
  const [isInverted, setIsInverted] = useState(false)
  const [isPageBlurring, setIsPageBlurring] = useState(false)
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

    // Activate Kindle E-Ink Black Blur Flash
    setMainState('black-flash')

    // Dissolve Black Flash into Main Page Blur-In
    setTimeout(() => {
      setMainState('blur-in')
    }, 420)

    // Lock ready state permanently after full reveal
    setTimeout(() => {
      setMainState('ready')
    }, 1600)
  }

  // Triggered when clicking "Kalyan KV" during Glimm WebGL sweep
  const handleHeaderClickTransition = () => {
    // 1. First blur the current page smoothly
    setIsPageBlurring(true)

    // 2. Midpoint: toggle color theme & trigger loading screen reveal
    setTimeout(() => {
      setIsInverted((prev) => !prev)
      hasTriggered.current = false
      setMainState('initial')
      setIsPageBlurring(false)
    }, 350)
  }

  return (
    <div className={`app-root ${isInverted ? 'inverted-theme' : ''}`}>
      {/* Full-screen Loading Overlay */}
      {mainState !== 'ready' && (
        <LoadingScreen onStartMainTransition={handleStartMainTransition} />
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
      <CustomCursor />

      {/* Main Portfolio Container */}
      <main
        className={`container main-blur-transition ${
          mainState === 'blur-in' || mainState === 'ready' ? 'revealed' : ''
        } ${isPageBlurring ? 'page-blur-out' : ''}`}
      >
        <Header onHeaderClick={handleHeaderClickTransition} />
        <Bio />
        <Tools />
        <Experience />
        <Projects />
        <Footer />
      </main>
    </div>
  )
}

export default App
