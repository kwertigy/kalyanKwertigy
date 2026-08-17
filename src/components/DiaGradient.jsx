import React, { useEffect, useState } from 'react'

export default function DiaGradient() {
  const [opacity, setOpacity] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight || document.documentElement.clientHeight
      const scrollPosition = (window.scrollY || window.pageYOffset) + windowHeight
      const totalHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight,
        document.body.offsetHeight,
        document.documentElement.offsetHeight
      )

      // Calculate distance to page bottom
      const distanceToBottom = totalHeight - scrollPosition

      // On mobile screens, use a 320px threshold for dynamic URL bar compensation
      const fadeThreshold = window.innerWidth < 768 ? 320 : 450

      if (distanceToBottom >= fadeThreshold) {
        setOpacity(0)
      } else {
        const rawProgress = (fadeThreshold - distanceToBottom) / fadeThreshold
        const clampedProgress = Math.max(0, Math.min(1, rawProgress))
        // Smooth curve for opacity fade
        const easedOpacity = Math.pow(clampedProgress, 1.3)
        setOpacity(easedOpacity)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    window.addEventListener('touchmove', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      window.removeEventListener('touchmove', handleScroll)
    }
  }, [])

  // 22 height-varying SVG bars forming a static inverse valley silhouette
  const barHeights = [
    650, 600, 520, 440, 360, 260, 180, 140, 110, 100, 90,
    90, 100, 110, 140, 180, 260, 360, 440, 520, 600, 650
  ]

  return (
    <div
      className="dia-gradient-container"
      style={{ opacity: opacity }}
    >
      <svg
        className="dia-gradient-svg"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Saturated High-Opacity Candy Spectrum Linear Gradient */}
          <linearGradient id="diaSpectrum" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#3b0764" stopOpacity="1" />
            <stop offset="14%" stopColor="#1d4ed8" stopOpacity="1" />
            <stop offset="30%" stopColor="#0284c7" stopOpacity="1" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="1" />
            <stop offset="58%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="72%" stopColor="#eab308" stopOpacity="1" />
            <stop offset="86%" stopColor="#ef4444" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
          </linearGradient>

          {/* Super-Smooth Gaussian Blur Filter */}
          <filter id="diaGlowBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="44" />
          </filter>
        </defs>

        <g filter="url(#diaGlowBlur)">
          {barHeights.map((h, i) => {
            const width = 48
            const gap = 4
            const startX = -50
            const x = startX + i * (width + gap)
            const y = 600 - h

            return (
              <rect
                key={i}
                x={x}
                y={y}
                width={width}
                height={h}
                rx={24}
                fill="url(#diaSpectrum)"
              />
            )
          })}
        </g>
      </svg>
    </div>
  )
}
