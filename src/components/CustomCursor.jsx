import React, { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)

  const mousePos = useRef({ x: -100, y: -100 })
  const ringPhysics = useRef({
    x: -100,
    y: -100,
    vx: 0,
    vy: 0,
  })

  const rafId = useRef(null)
  const lastTime = useRef(performance.now())

  const [hoverState, setHoverState] = useState({
    isHovered: false,
    hoverLabel: '',
    emphasisType: '',
  })

  useEffect(() => {
    // Disable on touch / coarse devices or reduced motion
    const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarse = window.matchMedia('(pointer: coarse)').matches
    if (prefersReduce || isCoarse) return

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY }

      // Update inner dot & floating level label position instantly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY - 28}px, 0)`
      }

      // Check hover targets
      const target = e.target
      const emphasisEl = target.closest('[data-emphasis]')
      const titleEl = target.closest('.table-title, .project-title')
      const interactiveEl = target.closest('a, button, input, textarea, [role="button"]')

      if (emphasisEl) {
        setHoverState({
          isHovered: true,
          hoverLabel: '',
          emphasisType: emphasisEl.getAttribute('data-emphasis') || '',
        })
      } else if (titleEl) {
        setHoverState({
          isHovered: true,
          hoverLabel: 'VIEW ↗',
          emphasisType: '',
        })
      } else if (interactiveEl) {
        setHoverState({
          isHovered: true,
          hoverLabel: '',
          emphasisType: '',
        })
      } else {
        setHoverState({
          isHovered: false,
          hoverLabel: '',
          emphasisType: '',
        })
      }
    }

    const stiffness = 380
    const damping = 36

    const animate = (now) => {
      const dt = Math.min((now - lastTime.current) / 1000, 0.032)
      lastTime.current = now

      const p = ringPhysics.current
      const target = mousePos.current

      // Spring physics simulation
      const ax = (target.x - p.x) * stiffness - p.vx * damping
      const ay = (target.y - p.y) * stiffness - p.vy * damping

      p.vx += ax * dt
      p.vy += ay * dt
      p.x += p.vx * dt
      p.y += p.vy * dt

      // Calculate velocity magnitude & stretch direction
      const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
      const angle = Math.atan2(p.vy, p.vx) * (180 / Math.PI)

      // Dynamic stretch along direction of movement
      const stretch = Math.min(speed * 0.0003, 0.45)
      const scaleX = 1 + stretch
      const scaleY = 1 - stretch * 0.45

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${angle.toFixed(
          1
        )}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`
      }

      rafId.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    rafId.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [])

  const { isHovered, hoverLabel, emphasisType } = hoverState

  return (
    <>
      {/* Near-Instant Inner Dot */}
      <div
        ref={dotRef}
        className={`cursor-dot ${isHovered ? 'hovered' : ''}`}
        aria-hidden="true"
      />

      {/* Spring Physics Velocity-Stretching Outer Ring */}
      <div
        ref={ringRef}
        className={`cursor-ring ${isHovered ? 'hovered' : ''} ${
          emphasisType ? `emphasis-${emphasisType}` : ''
        }`}
        aria-hidden="true"
      />

      {/* Independent Level Floating Label (Positioned Above-Right) */}
      <div
        ref={labelRef}
        className={`cursor-view-label ${hoverLabel ? 'visible' : ''}`}
        aria-hidden="true"
      >
        {hoverLabel}
      </div>
    </>
  )
}
