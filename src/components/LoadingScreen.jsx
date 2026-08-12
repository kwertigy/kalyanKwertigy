import React, { useEffect, useState } from 'react'
import annotationImg from '../assets/kwartygi-annotation.png'

export default function LoadingScreen({ onStartMainTransition }) {
  const [phase, setPhase] = useState('active') // 'active' | 'blurring' | 'done'

  useEffect(() => {
    // Hold loading screen for 2.2 seconds before blurring out
    const timer1 = setTimeout(() => {
      setPhase('blurring')
      if (onStartMainTransition) onStartMainTransition()
    }, 2200)

    const timer2 = setTimeout(() => {
      setPhase('done')
    }, 3200)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [onStartMainTransition])

  if (phase === 'done') return null

  return (
    <div className={`loading-screen-overlay ${phase === 'blurring' ? 'blur-out' : ''}`}>
      {/* Top Editorial Metadata Columns */}
      <div className="loading-meta-header">
        <div className="meta-col">
          <span className="meta-title">Role</span>
          <span className="meta-value">Motion Designer & Engineer</span>
        </div>
        <div className="meta-col">
          <span className="meta-title">Location</span>
          <span className="meta-value">Bangalore, India</span>
        </div>
        <div className="meta-col">
          <span className="meta-title">Identity</span>
          <span className="meta-value">kwertigy — 2026</span>
        </div>
      </div>

      {/* Large Bottom Hero Typography & Blue Annotation */}
      <div className="loading-hero-block">
        <div className="annotation-wrapper">
          <img
            src={annotationImg}
            alt="(Kwar.tee.gi)"
            className="kwartygi-annotation-img"
          />
        </div>
        <h1 className="kwertigy-hero-title">kwertigy</h1>
      </div>

      {/* Bottom Right Tagline & Progress Bar */}
      <div className="loading-bottom-bar">
        <span className="loading-tagline">Kalyan KV — Portfolio</span>
        <div className="loading-progress-track">
          <div className="loading-progress-fill" />
        </div>
      </div>
    </div>
  )
}
