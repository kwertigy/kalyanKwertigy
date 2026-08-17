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
      info: 'joined as a full time motion designer and sound designer in vortex labs.!! worked on multiple projects.',
    },
    {
      year: 'Aug 2025',
      role: 'Motion Designer (Freelance) — ',
      company: 'Vortex Films',
      url: 'https://vortexfilms.in/',
      meta: 'Aug 2026',
      info: 'freelancer at vortex labs',
    },
    {
      year: 'Aug 2025',
      role: 'Founder — ',
      company: 'BehindFrame',
      url: 'https://www.instagram.com/behindframein/',
      meta: 'Present',
      info: 'we showcase the best of india',
    },
    {
      year: '2022',
      role: 'Motion Designer — ',
      company: 'Kwertigy',
      url: 'https://www.instagram.com/kwertigy/',
      meta: 'Present',
      info: 'motion designer/editor/sfx/3d i make some edits sometimes..',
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
