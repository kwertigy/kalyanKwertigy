import React from 'react'

export default function Header({ onHeaderClick }) {
  return (
    <header className="header">
      <div className="header-top-row">
        <h1 className="name clickable-name" onClick={onHeaderClick}>
          Kalyan KV
        </h1>

        {/* Pure PNG Character Logo (Non-clickable) */}
        <div className="header-logo-container" aria-hidden="true">
          <img src="/favicon.png" alt="Kalyan Portrait Logo" className="header-logo-img" />
        </div>
      </div>
      <div className="updated-date">Updated Aug 12</div>
    </header>
  )
}
