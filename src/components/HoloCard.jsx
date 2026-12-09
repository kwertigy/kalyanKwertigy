import React, { useEffect, useRef, useState } from 'react'

export default function HoloCard({ onOpen }) {
  const wrap = useRef(null)
  const host = useRef(null)
  const [state, setState] = useState('idle') // idle | loading | ready | fallback

  useEffect(() => {
    let api, disposed = false
    const gl = document.createElement('canvas').getContext('webgl2')
    if (!gl) { setState('fallback'); return }
    const io = new IntersectionObserver(async ([e]) => {
      if (e.isIntersecting && !api && state !== 'loading') {
        setState('loading')
        try {
          const { mountHoloCard } = await import('./holoCardScene.js')
          if (disposed) return
          api = await mountHoloCard(host.current)
          if (disposed) { api.dispose(); return }
          setState('ready')
        } catch { setState('fallback') }
      } else if (api) {
        e.isIntersecting ? api.resume() : api.pause()
      }
    }, { rootMargin: '200px' })
    io.observe(wrap.current)
    return () => { disposed = true; io.disconnect(); api?.dispose() }
  }, [])

  return (
    <section className="holo-card-section" ref={wrap}>
      <button type="button" className={`holo-card holo-${state}`} onClick={onOpen} aria-label="Open selected work">
        <div className="holo-card-canvas" ref={host} />
        {state === 'fallback' && <img src="/favicon.png" alt="" className="holo-card-fallback" />}
      </button>
      <button type="button" className="work-link holo-card-label" onClick={onOpen}>Selected work →</button>
    </section>
  )
}
