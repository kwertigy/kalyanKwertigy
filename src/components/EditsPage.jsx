import React from 'react'

export default function EditsPage({ onBackToBio }) {
  return (
    <div className="edits-page-container">
      {/* Header Navigation: Back Arrow Icon Only */}
      <div className="edits-header-nav">
        <button
          className="back-button icon-only-back"
          onClick={onBackToBio}
          title="Back to Portfolio"
        >
          <span className="back-arrow" style={{ fontSize: '18px' }}>←</span>
        </button>
      </div>

      {/* Hero Header */}
      <div className="edits-hero">
        <h1 className="edits-main-title">Selected Motion & Edits</h1>
      </div>
    </div>
  )
}
