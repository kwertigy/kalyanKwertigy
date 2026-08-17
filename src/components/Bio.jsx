import React, { useState, useRef } from 'react'
import { PAIRS } from '../utils/code-trail/palette'

export default function Bio() {
  const [activeRange, setActiveRange] = useState({ start: -1, end: -1 })
  const isRunningRef = useRef(false)

  // Trigger Design Engineer Code-Chip Cascade
  const triggerBadgeCascade = () => {
    if (isRunningRef.current) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    isRunningRef.current = true

    const totalTokens = 120
    let startTime = performance.now()

    // Animation phase timings (ms)
    const CASCADE_IN_DUR = 600  // 0.6s wave cascade down
    const HOLD_DUR = 450        // 0.45s hold state
    const CASCADE_OUT_DUR = 600 // 0.6s reassembly wave down

    const frame = (now) => {
      const elapsed = now - startTime

      if (elapsed < CASCADE_IN_DUR) {
        // Phase 1: Staggered Cascade In (Top to Bottom)
        const progress = elapsed / CASCADE_IN_DUR
        const currentEnd = Math.floor(progress * totalTokens)
        setActiveRange({ start: 0, end: currentEnd })
        requestAnimationFrame(frame)
      } else if (elapsed < CASCADE_IN_DUR + HOLD_DUR) {
        // Phase 2: Hold Scrambled State
        setActiveRange({ start: 0, end: totalTokens })
        requestAnimationFrame(frame)
      } else if (elapsed < CASCADE_IN_DUR + HOLD_DUR + CASCADE_OUT_DUR) {
        // Phase 3: Staggered Reassembly Out (Top to Bottom)
        const outElapsed = elapsed - (CASCADE_IN_DUR + HOLD_DUR)
        const progress = outElapsed / CASCADE_OUT_DUR
        const currentStart = Math.floor(progress * totalTokens)
        setActiveRange({ start: currentStart, end: totalTokens })
        requestAnimationFrame(frame)
      } else {
        // Phase 4: Fully Resolved Back to Normal
        setActiveRange({ start: -1, end: -1 })
        isRunningRef.current = false
      }
    }

    requestAnimationFrame(frame)
  }

  // Tokenizer helper with clean level baseline chips
  const renderTokens = (text, tokenOffset) => {
    const words = text.split(/(\s+|(?=[,.—]))/)
    let currentTokenIndex = tokenOffset

    return words.map((word, i) => {
      if (/\s+/.test(word) || word === '') return word
      const idx = currentTokenIndex
      currentTokenIndex++

      const isBadged =
        activeRange.start >= 0 &&
        idx >= activeRange.start &&
        idx <= activeRange.end

      if (!isBadged) return word

      const pair = PAIRS[(idx * 7) % PAIRS.length] // Coprime color distribution

      return (
        <span
          key={i}
          className="code-badge-token"
          style={{
            backgroundColor: pair.bg,
            color: pair.fg,
            textDecoration: pair.underline ? 'underline' : 'none',
            textDecorationThickness: '2px',
          }}
        >
          {word}
        </span>
      )
    })
  }

  return (
    <section className="bio">
      <p>
        {renderTokens('Hi, I’m Kalyan — a 21-year-old ', 0)}
        <span className="emphasis-tag" data-emphasis="motion">
          {renderTokens('Motion Designer', 8)}
        </span>
        {renderTokens(', ', 10)}
        <span className="emphasis-tag" data-emphasis="editor">
          {renderTokens('editor', 11)}
        </span>
        {renderTokens(', and ', 12)}
        <span
          className="emphasis-tag"
          data-emphasis="engineer"
          onMouseEnter={triggerBadgeCascade}
        >
          {renderTokens('design engineer', 14)}
        </span>{' '}
        {renderTokens(
          'based in Bangalore, India. My journey began in 7th grade creating intros for Roblox YouTubers, which evolved into a deep passion for After Effects, visual effects, and modern software design.',
          16
        )}
      </p>

      <p>
        {renderTokens('Currently working full-time as a Motion Designer at ', 45)}
        <a href="https://vortexfilms.in/" target="_blank" rel="noopener noreferrer">
          {renderTokens('Vortex Films', 54)}
        </a>{' '}
        {renderTokens(
          'while completing my final year in Computer Science Engineering. I am also the founder of ',
          56
        )}
        <a href="https://www.instagram.com/behindframein/" target="_blank" rel="noopener noreferrer">
          {renderTokens('BehindFrame', 70)}
        </a>{' '}
        {renderTokens(
          '— a visual archive showcasing India’s finest creative works across music videos, visual art, and storytelling.',
          71
        )}
      </p>

      <div className="bio-category-block">
        <span className="bio-category-title">Collaborators</span>
        <p>{renderTokens('Arpit Bala, Yashraj, Dev Rayani', 88)}</p>
      </div>

      <div className="bio-category-block">
        <span className="bio-category-title">Brands & Companies</span>
        <p>{renderTokens('District by Zomato, August AI, Space', 96)}</p>
      </div>

      <p>
        {renderTokens('You can find my latest work on ', 104)}
        <a href="https://www.instagram.com/kwertigy/" target="_blank" rel="noopener noreferrer">
          {renderTokens('Instagram', 111)}
        </a>{' '}
        {renderTokens('and ', 112)}
        <a href="https://www.youtube.com/@kwertigy" target="_blank" rel="noopener noreferrer">
          {renderTokens('YouTube', 113)}
        </a>
        {renderTokens(', or reach me directly at ', 114)}
        <a href="mailto:kwertigy@gmail.com">
          {renderTokens('kwertigy@gmail.com', 119)}
        </a>
        .
      </p>
    </section>
  )
}
