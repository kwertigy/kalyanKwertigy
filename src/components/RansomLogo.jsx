import React, { useState, useEffect } from 'react'
import { composeRansomWord } from '../utils/ransom-manifest'

export default function RansomLogo({
  text = 'kwertigy',
  lineHeight = 24,
  seed: initialSeed = 2026,
  autoCycle = false,
  cycleInterval = 5000,
  onClick,
  className = '',
}) {
  const [seed, setSeed] = useState(initialSeed)
  const [isSwapping, setIsSwapping] = useState(false)

  const placed = composeRansomWord(text, seed)

  const reroll = () => {
    setIsSwapping(true)
    setTimeout(() => {
      // Re-roll seed randomly every time
      setSeed(Math.floor(Math.random() * 10000000))
      setIsSwapping(false)
    }, 180)
  }

  useEffect(() => {
    if (!autoCycle) return
    const interval = setInterval(() => {
      reroll()
    }, cycleInterval)

    return () => clearInterval(interval)
  }, [autoCycle, cycleInterval])

  const handleClick = (e) => {
    reroll()
    if (onClick) onClick(e)
  }

  return (
    <span
      className={`ransom-real-logo ${isSwapping ? 'is-swapping' : ''} ${className}`}
      onClick={handleClick}
      style={{ height: `${lineHeight}px`, gap: `${Math.max(1, Math.round(lineHeight * 0.08))}px` }}
      title="Click to re-roll cutout letters"
    >
      {placed.map((p, i) => {
        if (p.kind === 'space') {
          return <span key={i} className="ransom-real-space" style={{ width: `${lineHeight * 0.35}px` }} />
        }

        const scrapHeight = Math.round(lineHeight * parseFloat(p.scale))

        return (
          <span
            key={i}
            className="ransom-real-scrap-wrapper"
            style={{
              transform: `translateY(${p.dy}px) rotate(${p.rot}deg)`,
              animationDelay: `${i * 26}ms`,
            }}
          >
            <img
              src={p.variant.src}
              alt={p.ch}
              draggable={false}
              className="ransom-real-scrap-img select-none"
              style={{
                height: `${scrapHeight}px`,
                width: 'auto',
              }}
            />
          </span>
        )
      })}
    </span>
  )
}
