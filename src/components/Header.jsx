import React from 'react'

export default function Header({ onHeaderClick }) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  const handleClickName = () => {
    if (onHeaderClick) {
      onHeaderClick()
    }
  }

  return (
    <header className="header">
      <div className="header-top-row">
        <h1
          className="name clickable-name"
          onClick={handleClickName}
          title="Click to toggle invert theme & replay loading screen"
        >
          Kalyan KV
        </h1>
        <div className="status-badge">
          <span className="status-dot status-orange" />
          <span>Busy till August 28th</span>
        </div>
      </div>
      <span className="updated-date">Updated {currentDate}</span>
    </header>
  )
}
