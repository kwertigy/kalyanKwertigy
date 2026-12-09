import React, { useRef, useState } from 'react'
import { SHOWREEL, WORK, PLACEHOLDER_WORK } from '../data/work'
import { playHoverSound } from '../utils/playHoverSound'

const items = WORK.length ? WORK : (__SHOW_PLACEHOLDERS__ ? PLACEHOLDER_WORK : [])
const reelSrc = SHOWREEL.src || (__SHOW_PLACEHOLDERS__ ? '/loading.mp4' : '')

export default function EditsPage({ onBackToBio }) {
  const [active, setActive] = useState(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [muted, setMuted] = useState(true)
  const reelRef = useRef(null)

  const toggleSound = () => {
    if (!reelRef.current) return
    reelRef.current.muted = !muted
    setMuted(!muted)
  }

  return (
    <div className="edits-page-container" onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
      <div className="edits-header-nav">
        <button className="back-button icon-only-back" onClick={onBackToBio} title="Back to Portfolio">
          <span className="back-arrow" style={{ fontSize: '18px' }}>←</span>
        </button>
      </div>

      <div className="edits-hero">
        <h1 className="edits-main-title">Selected Motion & Edits</h1>
      </div>

      {reelSrc ? (
        <figure className="reel">
          <video ref={reelRef} src={reelSrc} poster={SHOWREEL.poster || undefined} autoPlay muted loop playsInline />
          <figcaption>
            <span>Showreel 2026</span>
            <span className="reel-actions">
              <button type="button" className="work-link" onClick={toggleSound}>{muted ? 'Sound on' : 'Mute'}</button>
              {SHOWREEL.link && <a href={SHOWREEL.link} target="_blank" rel="noopener noreferrer">Full quality ↗</a>}
            </span>
          </figcaption>
        </figure>
      ) : null}

      {items.length > 0 ? (
        <section>
          <h2 className="section-label">Work</h2>
          <div className="table-group">
            {items.map((w, i) => (
              <a
                key={i}
                href={w.link}
                target={w.link?.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="work-row"
                onMouseEnter={() => { setActive(i); playHoverSound() }}
                onMouseLeave={() => setActive(null)}
              >
                <span className="table-year">{w.year}</span>
                <span className="work-title">{w.title} <span className="work-client">— {w.client}</span></span>
                <span className="table-meta">{w.role}</span>
                {w.preview && <video className="work-thumb-mobile" src={w.preview} muted loop playsInline autoPlay preload="metadata" />}
              </a>
            ))}
          </div>
        </section>
      ) : (
        <p className="edits-subtitle">New work coming soon.</p>
      )}

      {active !== null && items[active]?.preview && (
        <video
          key={active}
          className="work-hover-preview"
          src={items[active].preview}
          style={{ left: pos.x, top: pos.y }}
          autoPlay muted loop playsInline
          aria-hidden="true"
        />
      )}
    </div>
  )
}
