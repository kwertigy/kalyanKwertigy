import React from 'react'
import { playHoverSound } from '../utils/playHoverSound'

export default function Projects({ onOpenWork }) {
  return (
    <section className="projects">
      <h2 className="section-label">Selected Projects</h2>
      <div className="table-list">
        <div className="table-group">
          <div
            className="table-row"
            onMouseEnter={playHoverSound}
          >
            <span className="table-year">2026</span>
            <div className="table-title-wrap">
              <a
                href="https://www.instagram.com/behindframein/"
                target="_blank"
                rel="noopener noreferrer"
                className="table-title project-title"
              >
                BehindFrame
              </a>
              <span className="badge-new">New</span>
            </div>
            <span className="table-meta">Q3 2026</span>
          </div>
          <div className="table-teaser">
            A curated visual archive celebrating India’s iconic music videos, visual art, and creative direction.
          </div>
        </div>
        <button type="button" className="work-link work-link-row" onClick={onOpenWork}>
          See all motion work →
        </button>
      </div>
    </section>
  )
}
