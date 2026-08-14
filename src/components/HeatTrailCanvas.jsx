import React, { useEffect, useRef } from 'react'

export default function HeatTrailCanvas() {
  const canvasRef = useRef(null)
  const pointsRef = useRef([])
  const lastPosRef = useRef({ x: 0, y: 0 })
  const animFrameRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    // Spawns thermal heat trail particles strictly clipped inside interactive text bounding boxes
    const handleMouseMove = (e) => {
      const target = e.target
      if (!target) return

      // Find target interactive text element
      const textElem = target.closest(
        '.emphasis-tag, .clickable-name, .table-title, .project-title, .footer-contact-link, .filter-pill'
      )
      if (!textElem) return

      const rect = textElem.getBoundingClientRect()
      
      // Strict bounding check — mouse must be directly inside text bounds
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        return
      }

      // Check if item is in Experience section or below
      const isExpOrBelow = textElem.closest('.experience, .projects, .footer') !== null

      // Reduced power for Experience & below
      const powerScale = isExpOrBelow ? 0.35 : 0.65
      const baseRadius = isExpOrBelow ? 9 : 13

      const dx = e.clientX - lastPosRef.current.x
      const dy = e.clientY - lastPosRef.current.y
      const dist = Math.hypot(dx, dy)

      lastPosRef.current = { x: e.clientX, y: e.clientY }

      const numPoints = Math.max(1, Math.floor(dist / 5))
      for (let i = 0; i < numPoints; i++) {
        const ratio = i / numPoints
        const px = e.clientX - dx * (1 - ratio)
        const py = e.clientY - dy * (1 - ratio)

        pointsRef.current.push({
          x: px,
          y: py,
          minX: rect.left,
          maxX: rect.right,
          minY: rect.top,
          maxY: rect.bottom,
          radius: baseRadius + Math.random() * 2,
          power: powerScale,
          life: 1.0,
          decay: isExpOrBelow ? 0.018 : 0.012, // Faster, subtle fade for experience part & below
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    // Thermal Render Loop with Strict Bounding Clip & Reduced Intensity
    let lastTime = performance.now()

    const render = (now) => {
      const dt = now - lastTime
      lastTime = now

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const points = pointsRef.current
      ctx.globalCompositeOperation = 'lighter'

      for (let i = points.length - 1; i >= 0; i--) {
        const p = points[i]
        p.life -= p.decay
        p.x += p.vx
        p.y += p.vy

        if (p.life <= 0) {
          points.splice(i, 1)
          continue
        }

        ctx.save()

        // Clip strictly inside the text element's bounding box to prevent spillover
        ctx.beginPath()
        ctx.rect(p.minX, p.minY, p.maxX - p.minX, p.maxY - p.minY)
        ctx.clip()

        const alpha = Math.max(0, p.life) * p.power
        const size = p.radius * (1.1 - p.life * 0.1)

        // Thermal Palette: Deep Magenta/Pink -> Warm Coral/Orange -> Electric Violet Cool Edge
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size)

        grad.addColorStop(0, `rgba(255, 45, 149, ${alpha * 0.75})`)
        grad.addColorStop(0.4, `rgba(255, 94, 54, ${alpha * 0.45})`)
        grad.addColorStop(0.8, `rgba(168, 85, 247, ${alpha * 0.2})`)
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)')

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2)
        ctx.fill()

        ctx.restore()
      }

      animFrameRef.current = requestAnimationFrame(render)
    }

    animFrameRef.current = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  return <canvas ref={canvasRef} className="heat-trail-canvas" aria-hidden="true" />
}
