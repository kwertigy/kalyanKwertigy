import React, { useEffect, useRef, useState } from 'react'
import { SHOWREEL, WORK, PLACEHOLDER_WORK } from '../data/work'
import { playHoverSound } from '../utils/playHoverSound'

const reel = (SHOWREEL.src || __SHOW_PLACEHOLDERS__)
  ? [{ year: '2026', title: 'Showreel', client: 'Selected work', role: 'Motion · Edit · Sound', preview: SHOWREEL.src || '/loading.mp4', poster: SHOWREEL.poster, link: SHOWREEL.link }]
  : []
const items = [...reel, ...(WORK.length ? WORK : (__SHOW_PLACEHOLDERS__ ? PLACEHOLDER_WORK : []))]
const pad = (n) => String(n).padStart(2, '0')

export default function EditsPage({ onBackToBio }) {
  const [active, setActive] = useState(0)
  const [muted, setMuted] = useState(true)
  const rowRefs = useRef([])
  const videoRefs = useRef([])
  const activeRef = useRef(0)

  // Scroll wheel: rows rotate/fade by distance from viewport centre
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf
    const tick = () => {
      const mid = window.innerHeight / 2
      let best = 0, bestD = Infinity
      rowRefs.current.forEach((el, i) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        const d = (r.top + r.height / 2 - mid) / mid // -1..1 across viewport
        const a = Math.min(Math.abs(d), 1.4)
        if (!reduced) {
          el.style.transform = `perspective(900px) rotateX(${(-d * 38).toFixed(2)}deg) scale(${(1 - a * 0.12).toFixed(3)})`
          el.style.opacity = (1 - a * 0.75).toFixed(3)
          el.style.filter = `blur(${(a * 2.2).toFixed(2)}px)`
        }
        if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i }
      })
      if (best !== activeRef.current) { activeRef.current = best; setActive(best); playHoverSound() }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Only the active clip plays
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return
      if (i === active) {
        v.muted = muted
        const go = () => v.play().catch(() => { v.muted = true; v.play().catch(() => {}) })
        v.readyState >= 2 ? go() : v.addEventListener('loadeddata', go, { once: true })
      } else v.pause()
    })
  }, [active, muted])

  const cur = items[active]

  return (
    <div className="edits-page-container work-page">
      <div className="edits-header-nav">
        <button className="back-button icon-only-back" onClick={onBackToBio} title="Back to Portfolio">
          <span className="back-arrow" style={{ fontSize: '18px' }}>←</span>
        </button>
        <span className="edits-nav-tag">Scroll</span>
      </div>

      {items.length === 0 ? (
        <>
          <h1 className="edits-main-title">Selected Motion & Edits</h1>
          <p className="edits-subtitle">New work coming soon.</p>
        </>
      ) : (
        <div className="work-split">
          <ol className="work-wheel">
            {items.map((w, i) => (
              <li key={i} ref={(el) => (rowRefs.current[i] = el)} className={`wheel-item ${i === active ? 'is-active' : ''}`}>
                <a href={w.link || undefined} target={w.link?.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  <span className="wheel-index">{pad(i + 1)}</span>
                  <span className="wheel-title">{w.title}</span>
                  <span className="wheel-meta">{w.client} · {w.year}</span>
                </a>
              </li>
            ))}
          </ol>

          <aside className="work-stage" aria-live="polite">
            <div className="stage-frame">
              {items.map((w, i) => (
                <video
                  key={i}
                  ref={(el) => (videoRefs.current[i] = el)}
                  className={`stage-video ${i === active ? 'is-active' : ''}`}
                  src={w.preview}
                  poster={w.poster || undefined}
                  muted autoPlay={i === 0} loop playsInline preload={i < 2 ? 'auto' : 'metadata'}
                />
              ))}
            </div>
            <div className="stage-caption">
              <span className="stage-count">{pad(active + 1)} / {pad(items.length)}</span>
              <span className="stage-role">{cur?.role}</span>
              <button type="button" className="work-link" onClick={() => setMuted(!muted)}>{muted ? 'Sound on' : 'Mute'}</button>
            </div>
            <div className="stage-progress"><span style={{ transform: `scaleX(${(active + 1) / items.length})` }} /></div>
          </aside>
        </div>
      )}
    </div>
  )
}
