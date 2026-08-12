import React, { useEffect, useRef, useState } from 'react'

const videosData = [
  {
    id: 'vf-1',
    title: 'Behind Frames — Directing & Motion',
    description: 'Spotlighting India’s standout music videos.',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    poster: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80',
    glowColor: 'rgba(255, 214, 245, 0.3)',
  },
  {
    id: 'vf-2',
    title: 'Vortex Studios — Commercial Edits',
    description: 'Pacing, 3D tracking, and sound design.',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    poster: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&q=80',
    glowColor: 'rgba(214, 201, 255, 0.35)',
  },
  {
    id: 'vf-3',
    title: 'Experimental Visuals & Loops',
    description: '3D lighting, procedural motion, and audio sync.',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    poster: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
    glowColor: 'rgba(201, 244, 255, 0.25)',
  },
]

export default function ShowcaseSection() {
  const sectionRef = useRef(null)
  const videoRefs = useRef([])
  const cardRefs = useRef([])
  const [bgStyle, setBgStyle] = useState('#fdfdfc')
  const [captionColor, setCaptionColor] = useState('#1a1a1a')

  // IntersectionObserver to auto play/pause offscreen videos (performance + battery)
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.25,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      })
    }, observerOptions)

    videoRefs.current.forEach((v) => {
      if (v) observer.observe(v)
    })

    return () => observer.disconnect()
  }, [])

  // Scroll listener for continuous ambient gradient & video parallax reveal
  useEffect(() => {
    const handleScroll = () => {
      const sec = sectionRef.current
      if (!sec) return

      const rect = sec.getBoundingClientRect()
      const totalHeight = rect.height - window.innerHeight
      if (totalHeight <= 0) return

      // Progress ratio across the showcase section (0 to 1)
      const rawProgress = -rect.top / totalHeight
      const progress = Math.max(0, Math.min(1, rawProgress))

      // Interpolate ambient background colors:
      // Start: #fdfdfc -> Opal Pink #ffd6f5 -> Lilac #d6c9ff -> Aqua #c9f4ff -> Gold #ffe9c9 -> Black #000000
      let currentBg = '#fdfdfc'
      let isDarkBg = false

      if (progress < 0.15) {
        currentBg = '#fdfdfc'
      } else if (progress < 0.35) {
        currentBg = '#ffd6f5'
      } else if (progress < 0.55) {
        currentBg = '#d6c9ff'
      } else if (progress < 0.75) {
        currentBg = '#c9f4ff'
      } else if (progress < 0.9) {
        currentBg = '#ffe9c9'
      } else {
        currentBg = '#000000'
        isDarkBg = true
      }

      setBgStyle(currentBg)
      setCaptionColor(isDarkBg ? '#fdfdfc' : '#1a1a1a')

      // Parallax card transformations
      cardRefs.current.forEach((card, idx) => {
        if (!card) return
        const cardRect = card.getBoundingClientRect()
        const centerOffset = cardRect.top - window.innerHeight * 0.25

        if (centerOffset > 0) {
          // Card entering: scale 0.9 -> 1.0, translateY 40px -> 0px, opacity 0 -> 1
          const factor = Math.min(1, Math.max(0, 1 - centerOffset / (window.innerHeight * 0.5)))
          const scale = 0.9 + factor * 0.1
          const translateY = (1 - factor) * 40
          const opacity = factor
          card.style.transform = `scale(${scale}) translateY(${translateY}px)`
          card.style.opacity = `${opacity}`
        } else {
          // Card exiting: scale 1.0 -> 1.05, opacity 1 -> 0.3
          const exitFactor = Math.min(1, Math.abs(centerOffset) / (window.innerHeight * 0.6))
          const scale = 1.0 + exitFactor * 0.05
          const opacity = 1 - exitFactor * 0.7
          card.style.transform = `scale(${scale})`
          card.style.opacity = `${opacity}`
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="showcase-wrapper" ref={sectionRef}>
      {/* Shifting Ambient Background + Noise Texture */}
      <div className="ambient-bg" style={{ backgroundColor: bgStyle }} />
      <div className="noise-overlay" />

      <div className="showcase-content">
        <div className="showcase-header">
          <h2 className="section-label" style={{ color: captionColor }}>Showcase</h2>
        </div>

        {/* Video Parallax Stack */}
        {videosData.map((item, index) => (
          <div key={item.id} className="showcase-segment">
            <div
              className="video-card-container"
              ref={(el) => (cardRefs.current[index] = el)}
            >
              <div
                className="video-card"
                style={{
                  boxShadow: `0 20px 60px ${item.glowColor}`,
                }}
              >
                <video
                  ref={(el) => (videoRefs.current[index] = el)}
                  src={item.src}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              </div>

              <div className="video-caption" style={{ color: captionColor }}>
                <span className="video-title">{item.title}</span>
                <span className="video-desc">{item.description}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
