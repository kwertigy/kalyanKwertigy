import React, { useState } from 'react'
import { playHoverSound } from '../utils/playHoverSound'

export default function Experience() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const experienceData = [
    {
      year: '2026',
      role: 'Motion Designer — ',
      company: 'Vortex Films',
      url: 'https://vortexfilms.in/',
      meta: 'Present',
      info: 'Full-time motion and sound designer across Vortex Films’ client projects.',
    },
    {
      year: 'Aug 2025',
      role: 'Motion Designer (Freelance) — ',
      company: 'Vortex Films',
      url: 'https://vortexfilms.in/',
      meta: 'Aug 2026',
      info: 'Freelance motion design for Vortex Films before joining full-time.',
    },
    {
      year: 'Aug 2025',
      role: 'Founder — ',
      company: 'BehindFrame',
      url: 'https://www.instagram.com/behindframein/',
      meta: 'Present',
      info: 'Founded and curate a visual archive of India’s best music videos, visual art and creative direction.',
    },
    {
      year: '2022',
      role: 'Motion Designer — ',
      company: 'Kwertigy',
      url: 'https://www.instagram.com/kwertigy/',
      meta: 'Present',
      info: 'Independent motion design, editing, sound design and 3D — personal and client work since 2022.',
    },
  ]

  const handleMouseEnter = (index) => {
    setHoveredIndex(index)
    playHoverSound()
  }

  return (
    <section className="experience">
      <h2 className="section-label">Experience</h2>
      <div className="table-list">
        <div className="table-group">
          {experienceData.map((item, index) => {
            const isHovered = hoveredIndex === index

            return (
              <div
                key={`${item.company}-${index}`}
                className={`table-row-wrapper ${isHovered ? 'hovered' : ''}`}
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="table-row">
                  <span className="table-year">{item.year}</span>
                  <div className="table-title-wrap">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="table-title"
                    >
                      {item.role}{item.company}
                    </a>
                  </div>
                  <span className="table-meta">{item.meta}</span>
                </div>

                {/* Hover Slide-Down Info Drawer */}
                <div className="exp-info-drawer">
                  <p className="exp-info-text">{item.info}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
