import React, { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'

const editsData = [
  {
    id: 'edit-1',
    number: '01',
    title: 'Edit 1 — Motion & 3D',
    tools: '· AE · Blender',
    link: 'https://www.instagram.com/kwertigy/',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    poster: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80',
  },
  {
    id: 'edit-2',
    number: '02',
    title: 'Edit 2 — Visual FX',
    tools: '· AE',
    link: 'https://www.instagram.com/kwertigy/',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    poster: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&q=80',
  },
  {
    id: 'edit-3',
    number: '03',
    title: 'Edit 3 — AR Experiment',
    tools: '· AE · AR',
    link: 'https://www.instagram.com/kwertigy/',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    poster: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
  },
]

export default function EditsShowcase() {
  const cardRefs = useRef([])
  const videoRefs = useRef([])

  useEffect(() => {
    // Observer triggers each edit card reveal one by one as scroll reaches it
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target.querySelector('video')
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            if (video) video.play().catch(() => {})
          } else {
            if (video) video.pause()
          }
        })
      },
      { threshold: 0.35 }
    )

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="edits-showcase-container">
      <h2 className="section-label edits-header-label">Selected Edits Showcase</h2>
      
      <div className="edits-one-by-one-stack">
        {editsData.map((item, index) => (
          <div
            key={item.id}
            className="edit-card-step"
            ref={(el) => (cardRefs.current[index] = el)}
          >
            <div className="edit-card-header">
              <span className="edit-step-number">{item.number}</span>
              <span className="edit-tools">{item.tools}</span>
            </div>

            <div className="edit-video-wrapper">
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

            <div className="edit-info">
              <span className="edit-title">{item.title}</span>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="edit-link"
              >
                Watch full{' '}
                <ArrowUpRight
                  size={12}
                  style={{ display: 'inline-block', verticalAlign: 'middle' }}
                />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
