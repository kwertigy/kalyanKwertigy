import { useEffect, useState } from 'react'

export default function Footer() {
  const [timeString, setTimeString] = useState('')
  const [isDaytime, setIsDaytime] = useState(true)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      // Format time in Asia/Kolkata timezone (Bangalore, India)
      const formatted = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(now).toLowerCase()

      const hourStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        hour12: false,
      }).format(now)

      const hour = parseInt(hourStr, 10)
      const daytime = hour >= 6 && hour < 18

      setTimeString(formatted)
      setIsDaytime(daytime)
    }

    updateTime()
    const interval = setInterval(updateTime, 60000)
    return () => clearInterval(interval)
  }, [])

  return (
    <footer className="footer">
      <div className="footer-top-row">
        <span>{timeString ? `${timeString} in Bangalore, India` : 'Bangalore, India'}</span>
        <svg
          className="footer-signal-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ opacity: isDaytime ? 0.9 : 0.45 }}
        >
          <path d="M12 20h.01" />
          <path
            className="signal-arc-1"
            d="M8.5 16.5a5 5 0 0 1 7 0"
            style={{ opacity: isDaytime ? 1 : 0.6 }}
          />
          <path
            className="signal-arc-2"
            d="M5 13a10 10 0 0 1 14 0"
            style={{ opacity: isDaytime ? 1 : 0.3 }}
          />
        </svg>
      </div>

      <div className="footer-links-row">
        <a href="mailto:contact-kwertigy@gmail.com" className="footer-contact-link">
          contact-kwertigy@gmail.com
        </a>
      </div>

      <div className="footer-copyright-row">
        <span>© 2026 Kalyan KV. All rights reserved.</span>
      </div>
    </footer>
  )
}
