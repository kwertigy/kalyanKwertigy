import React from 'react'
import RansomHeaderName from './RansomHeaderName'
import pronounImg from '../assets/pronoun.png'

const updated = new Date(__BUILD_DATE__).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'Asia/Kolkata' })

export default function Header({ onHeaderClick, onOpenWork, isWorkView }) {
  return (
    <header className="header">
      <div className="header-top-row">
        <h1 className="name">
          <RansomHeaderName onClick={onHeaderClick} />
        </h1>

        {/* Right Group: Pronunciation image (pronoun.png) on the LEFT side of the face image */}
        <div className="header-right-group">
          <div className="header-annotation-container" title="Pronounced 'kwar-tee-gi'">
            <img src={pronounImg} alt="(Kwar.tee.gi) pronunciation" className="header-annotation-img" />
          </div>
          <div className="header-logo-container" aria-hidden="true">
            <img src="/favicon.png" alt="Kalyan Portrait Logo" className="header-logo-img" />
          </div>
        </div>
      </div>
      <div className="updated-date">
        Updated {updated}
        {!isWorkView && (
          <>
            {' · '}
            <button type="button" className="work-link" onClick={onOpenWork}>View work →</button>
          </>
        )}
      </div>
    </header>
  )
}
