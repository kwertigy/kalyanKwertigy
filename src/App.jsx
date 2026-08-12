import React, { useEffect } from 'react'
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
  useEffect(() => {
    // Lenis smooth scroll
    const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduce) return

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

  return (
    <>
      {/* Full-screen Loading Overlay with Large Signature */}
      <LoadingScreen />

      <div className="global-noise-overlay" aria-hidden="true" />
      <CustomCursor />

      {/* Main Clean Centered Portfolio */}
      <main className="container">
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
