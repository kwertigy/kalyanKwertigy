export default function Header() {
  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <header className="header">
      <div className="header-top-row">
        <h1 className="name">Kalyan KV</h1>
        <div className="status-badge">
          <span className="status-dot" />
          <span>Available for work</span>
        </div>
      </div>
      <span className="updated-date">Updated {currentDate}</span>
    </header>
  )
}
