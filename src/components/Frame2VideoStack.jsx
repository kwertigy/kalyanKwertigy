import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const videoItems = [
  {
    id: 'edit-1',
    title: 'Edit 1',
    tools: '· AE · Blender',
    link: '#',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    poster: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80',
  },
  {
    id: 'edit-2',
    title: 'Edit 2',
    tools: '· AE',
    link: '#',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    poster: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&q=80',
  },
  {
    id: 'edit-3',
    title: 'Edit 3',
    tools: '· AE · AR',
    link: '#',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    poster: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
  },
]

export default function Frame2VideoStack() {
  const [activeId, setActiveId] = useState(videoItems[0].id)
  const videoRefs = useRef([])
  const cardRefs = useRef([])

  useEffect(() => {
    // Observer tuned near vertical viewport center (-30% top/bottom margin)
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -30% 0px',
      threshold: 0.2,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const targetId = entry.target.getAttribute('data-id')
        const video = entry.target.querySelector('video')

        if (entry.isIntersecting) {
          setActiveId(targetId)
          if (video) video.play().catch(() => {})
        } else {
          if (video) video.pause()
        }
      })
    }, observerOptions)

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className="frame2-section">
      <div className="frame2-content">
        {videoItems.map((item, index) => {
          const isActive = activeId === item.id

          return (
            <div
              key={item.id}
              data-id={item.id}
              className="frame2-item"
              ref={(el) => (cardRefs.current[index] = el)}
            >
              <div className={`video-card-frame ${isActive ? 'active' : ''}`}>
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

              <div className={`side-label ${isActive ? 'active' : ''}`}>
                <span className="side-label-title">{item.title}</span>
                <span className="side-label-tools">{item.tools}</span>
                <a href={item.link} className="side-label-link">
                  Watch full{' '}
                  <ArrowUpRight
                    size={13}
                    style={{ display: 'inline-block', verticalAlign: 'middle', marginLeft: 2 }}
                  />
                </a>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
