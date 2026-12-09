import React, { useEffect, useRef, useState } from 'react'

// Still render shows instantly; the live WebGL foil card compiles in the background
// (heavy shader: can take 10–40s on some GPUs) and fades in over it. Touch devices keep the still.
export default function HoloCard({ onOpen }) {
  const wrap = useRef(null)
  const host = useRef(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced || !document.createElement('canvas').getContext('webgl2')) return
    let api, disposed = false, visible = false
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (api) visible ? api.resume() : api.pause() }, { rootMargin: '200px' })
    io.observe(wrap.current)
    const start = async () => {
      try {
        const { mountHoloCard } = await import('./holoCardScene.js')
        if (disposed) return
        api = await mountHoloCard(host.current)
        if (disposed) return api.dispose()
        if (!visible) api.pause()
        setLive(true)
      } catch { /* keep the still */ }
    }
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500))
    const id = idle(start)
    return () => { disposed = true; io.disconnect(); window.cancelIdleCallback?.(id); api?.dispose() }
  }, [])

  return (
    <section className="holo-card-section" ref={wrap}>
      <button type="button" className={`holo-card ${live ? 'is-live' : ''}`} onClick={onOpen} aria-label="Open selected work">
        <img src="/holo/card-poster.png" alt="" className="holo-card-still" draggable="false" />
        <div className="holo-card-canvas" ref={host} />
      </button>
      <button type="button" className="work-link holo-card-label" onClick={onOpen}>Selected work →</button>
    </section>
  )
}
