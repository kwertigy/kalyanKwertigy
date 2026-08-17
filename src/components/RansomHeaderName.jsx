import React, { useState, useEffect, useRef } from 'react'
import RansomLogo from './RansomLogo'

const KALYAN_CHARS = ['K', 'a', 'l', 'y', 'a', 'n', '\u00A0', 'K', 'V']

export default function RansomHeaderName({ onClick }) {
  const [showKwertigy, setShowKwertigy] = useState(false)
  const [phase, setPhase] = useState('idle-kalyan') // 'idle-kalyan', 'exiting-kalyan', 'idle-kwertigy', 'exiting-kwertigy'
  const isTransitioningRef = useRef(false)

  const triggerSwap = () => {
    if (isTransitioningRef.current) return
    isTransitioningRef.current = true

    if (!showKwertigy) {
      // Step 1: Character-by-character exit of Kalyan KV
      setPhase('exiting-kalyan')
      setTimeout(() => {
        // Step 2: Show kwertigy collage slam
        setShowKwertigy(true)
        setPhase('idle-kwertigy')
        isTransitioningRef.current = false
      }, 400) // Allow 400ms for staggered char exits to complete
    } else {
      // Step 1: Exit kwertigy collage
      setPhase('exiting-kwertigy')
      setTimeout(() => {
        // Step 2: Show Kalyan KV character-by-character enter
        setShowKwertigy(false)
        setPhase('entering-kalyan')
        setTimeout(() => {
          setPhase('idle-kalyan')
          isTransitioningRef.current = false
        }, 400)
      }, 250)
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      triggerSwap()
    }, 5000)

    return () => clearInterval(interval)
  }, [showKwertigy])

  const handleClick = (e) => {
    triggerSwap()
    if (onClick) onClick(e)
  }

  return (
    <div
      className="ransom-header-name clickable-name"
      onClick={handleClick}
      title="Click to toggle between Kalyan KV and kwertigy"
    >
      {!showKwertigy ? (
        <span className="normal-header-title" aria-label="Kalyan KV">
          {KALYAN_CHARS.map((char, index) => {
            const isExiting = phase === 'exiting-kalyan'
            const isEntering = phase === 'entering-kalyan'
            const delayMs = index * 32

            return (
              <span
                key={`kalyan-char-${index}`}
                className={`char-stagger ${isExiting ? 'is-exiting' : ''} ${isEntering ? 'is-entering' : ''}`}
                style={{
                  transitionDelay: isExiting ? `${delayMs}ms` : '0ms',
                  animationDelay: isEntering ? `${delayMs}ms` : '0ms',
                }}
              >
                {char}
              </span>
            )
          })}
        </span>
      ) : (
        <div className={`kwertigy-collage-wrapper ${phase === 'exiting-kwertigy' ? 'is-exiting-collage' : ''}`}>
          <RansomLogo text="kwertigy" lineHeight={22} autoCycle={false} />
        </div>
      )}
    </div>
  )
}
