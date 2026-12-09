import React, { useEffect, useRef, useState } from 'react'

const WORD = 'Kalyan'
const KANA = 'カリヤンモーションデザイン編集音'

// Masthead: Latin wordmark + vertical katakana (tategaki) + red seal.
// Letters rise in on load; hover scrambles each letter through katakana.
export default function KalyanMark({ onClick }) {
  const [chars, setChars] = useState(WORD.split(''))
  const [ready, setReady] = useState(false)
  const busy = useRef(false)

  useEffect(() => { const t = setTimeout(() => setReady(true), 80); return () => clearTimeout(t) }, [])

  const scramble = () => {
    if (busy.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    busy.current = true
    const start = performance.now()
    const frame = (now) => {
      const t = now - start
      const next = WORD.split('').map((c, i) => (t > 140 + i * 70 ? c : KANA[Math.floor(Math.random() * KANA.length)]))
      setChars(next)
      if (t < 140 + WORD.length * 70) requestAnimationFrame(frame)
      else { setChars(WORD.split('')); busy.current = false }
    }
    requestAnimationFrame(frame)
  }

  return (
    <div className={`kmark ${ready ? 'is-ready' : ''}`} onClick={onClick} onMouseEnter={scramble} role="link" aria-label="Kalyan — view work" title="View work">
      <span className="kmark-kana" aria-hidden="true">カリヤン</span>
      <span className="kmark-word">
        {chars.map((c, i) => (
          <span key={i} className="kmark-char" style={{ transitionDelay: `${i * 45}ms` }}>{c}</span>
        ))}
      </span>
      <span className="kmark-seal" aria-hidden="true">映</span>
      <span className="kmark-meta" aria-hidden="true">Motion / Edit / Sound<span>—</span>Bangalore 12.97°N</span>
    </div>
  )
}
