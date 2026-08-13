import React, { useEffect, useRef } from 'react'

export default function GrainySidePanel() {
  const panelRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!panelRef.current) return
      const rx = 30 + (e.clientX / window.innerWidth) * 40
      const ry = 20 + (e.clientY / window.innerHeight) * 60
      panelRef.current.style.setProperty('--rx', `${rx.toFixed(1)}%`)
      panelRef.current.style.setProperty('--ry', `${ry.toFixed(1)}%`)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <aside ref={panelRef} className="grainy-side-panel" aria-hidden="true">
      <svg className="grainy-svg-filter">
        <filter id="sideGrainNoise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.75"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </svg>
      <div className="grainy-gradient-bg" />
      <div className="grainy-noise-layer" />
    </aside>
  )
}
