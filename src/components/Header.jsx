import React from 'react'

export default function Header({ onHeaderClick }) {
  return (
    <header className="header">
      <div className="header-top-row">
        <h1 className="name clickable-name" onClick={onHeaderClick}>
          Kalyan KV
        </h1>
      </div>
      <div className="updated-date">Updated Aug 12</div>
    </header>
  )
}
