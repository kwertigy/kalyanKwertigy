import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Bio from './components/Bio'
import Tools from './components/Tools'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Footer from './components/Footer'
import HoloCard from './components/HoloCard'
import EditsPage from './components/EditsPage'
import CustomCursor from './components/CustomCursor'
import HeatTrailCanvas from './components/HeatTrailCanvas'
import GrainySidePanel from './components/GrainySidePanel'
import DiaGradient from './components/DiaGradient'
import LoadingVideoScreen from './components/LoadingVideoScreen'
import { playClickSound } from './utils/playClickSound'

import Lenis from 'lenis'

function App() {
  const [currentView, setCurrentView] = useState('bio') // 'bio' | 'edits'
  const [isTransitioningView, setIsTransitioningView] = useState(false)
  const [isLoadingActive, setIsLoadingActive] = useState(true)

  // Reveal phase: 'hidden' | 'revealing' | 'done'
  const [revealPhase, setRevealPhase] = useState('hidden')

  useEffect(() => {
    // Global tactile click sound listener
    const handleGlobalClick = () => {
      playClickSound()
    }
    window.addEventListener('pointerdown', handleGlobalClick, { passive: true })

    // Lenis smooth scroll
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      smoothWheel: true,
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
  }, [])

  const handleLoadingComplete = () => {
    setIsLoadingActive(false)
    // Smooth reveal from black video background to clean white page
    setRevealPhase('revealing')

    setTimeout(() => {
      setRevealPhase('done')
    }, 700)
  }

  // Header name click: switch view
  const handleHeaderNameClick = () => {
    if (isTransitioningView) return
    setIsTransitioningView(true)

    setTimeout(() => {
      setCurrentView((prev) => (prev === 'bio' ? 'edits' : 'bio'))
      window.scrollTo(0, 0)
      setIsTransitioningView(false)
    }, 260)
  }

  const handleDirectBackToBio = () => {
    if (isTransitioningView) return
    setIsTransitioningView(true)

    setTimeout(() => {
      setCurrentView('bio')
      window.scrollTo(0, 0)
      setIsTransitioningView(false)
    }, 260)
  }

  const isDarkMode = currentView === 'edits'

  return (
    <div className={`app-root ${isDarkMode ? 'dark-mode-active' : ''}`}>
      {/* 2-Loop Loading Video Screen Overlay */}
      {isLoadingActive && (
        <LoadingVideoScreen onComplete={handleLoadingComplete} />
      )}

      <div className="global-noise-overlay" aria-hidden="true" />
      <GrainySidePanel />
      <DiaGradient />
      <HeatTrailCanvas />
      <CustomCursor />

      {/* Main Shell Container: Smooth Fade & Blur Reveal from Black to White */}
      <main
        className={`container main-reveal-container phase-${revealPhase}`}
      >
        {/* Clean Static Header */}
        <Header onHeaderClick={handleHeaderNameClick} onOpenWork={handleHeaderNameClick} isWorkView={isDarkMode} />

        {/* Content Below Header with Blur Transition & Inverted Dark Mode */}
        <div className={`content-below-header ${isTransitioningView ? 'is-blurring-out' : 'is-revealed'}`}>
          {currentView === 'bio' ? (
            <>
              <Bio />
              <Tools />
              <Experience />
              <Projects onOpenWork={handleHeaderNameClick} />
              <HoloCard onOpen={handleHeaderNameClick} />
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
