import React, { useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Bio from './components/Bio'
import Tools from './components/Tools'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import LoadingScreen from './components/LoadingScreen'

import Lenis from 'lenis'

function App() {
  const [mainState, setMainState] = useState('initial') // 'initial' | 'black-flash' | 'blur-in' | 'ready'
  const hasTriggered = useRef(false)

  useEffect(() => {
    // Lenis smooth scroll
    const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduce) {
      setMainState('ready')
      return
    }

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
    }
  }, [])

  const handleStartMainTransition = () => {
    if (hasTriggered.current) return
    hasTriggered.current = true

    setMainState('black-flash')

    // Black flash turns off after 350ms
    setTimeout(() => {
      setMainState('blur-in')
    }, 350)

    // Complete main blur-in transition (100% -> 0% blur) and lock ready state permanently
    setTimeout(() => {
      setMainState('ready')
    }, 1400)
  }

  return (
    <>
      {/* Full-screen Loading Overlay — runs only once at startup */}
      {mainState !== 'ready' && (
        <LoadingScreen onStartMainTransition={handleStartMainTransition} />
      )}

      {/* Black-to-White Flash Overlay — active only during initial startup transition */}
      {mainState !== 'ready' && (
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
      )}

      <div className="global-noise-overlay" aria-hidden="true" />
      <CustomCursor />

      {/* Main Portfolio Container */}
      <main
        className={`container main-blur-transition ${
          mainState === 'blur-in' || mainState === 'ready' ? 'revealed' : ''
        }`}
      >
        <Header />
        <Bio />
        <Tools />
        <Experience />
        <Projects />
        <Footer />
      </main>
    </>
  )
}

export default App
