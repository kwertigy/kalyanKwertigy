import React, { useEffect, useRef } from 'react'

export default function Frame1Eclipse() {
  const containerRef = useRef(null)
  const groupRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current
      const group = groupRef.current
      if (!container || !group) return

      const rect = container.getBoundingClientRect()
      const windowHeight = window.innerHeight

      // Instant trigger starting the moment rect.top < windowHeight (0px dead zone)
      if (rect.top <= windowHeight) {
        const totalDistance = rect.height
        const currentDistance = windowHeight - rect.top
        const progress = Math.max(0, Math.min(1, currentDistance / (totalDistance * 0.85)))

        // Growth scale 0 -> 1.95, opacity 0 -> 1
        const scale = progress * 1.95
        const opacity = Math.min(1, progress * 1.5)

        group.style.transform = `scale(${scale})`
        group.style.opacity = `${opacity}`
      } else {
        group.style.transform = 'scale(0)'
        group.style.opacity = '0'
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="frame1-container" ref={containerRef}>
      <div className="frame1-sticky">
        <div className="eclipse-circle-group" ref={groupRef} aria-hidden="true">
          {/* Stacked 6-stop radial gradient blurred circles */}
          <div className="eclipse-layer-outer" />
          <div className="eclipse-layer-mid" />
          <div className="eclipse-layer-core" />

          {/* Animated 12fps film-grain / noise overlay directly on the circle */}
          <div className="eclipse-noise-overlay" />
        </div>
      </div>
    </section>
  )
}
