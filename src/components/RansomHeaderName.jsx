import React, { useState, useEffect } from 'react'
import RansomLogo from './RansomLogo'

export default function RansomHeaderName({ onClick }) {
  const [showKwertigy, setShowKwertigy] = useState(false)
  const [isSwapping, setIsSwapping] = useState(false)

  const toggleName = () => {
    setIsSwapping(true)
    setTimeout(() => {
      setShowKwertigy((prev) => !prev)
      setIsSwapping(false)
    }, 200)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      toggleName()
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleClick = (e) => {
    toggleName()
    if (onClick) onClick(e)
  }

  return (
    <div
      className={`ransom-header-name clickable-name ${isSwapping ? 'is-swapping' : ''}`}
      onClick={handleClick}
      title="Click to toggle between Kalyan KV and kwertigy"
    >
      {!showKwertigy ? (
        <span className="normal-header-title">Kalyan KV</span>
      ) : (
        <RansomLogo text="kwertigy" lineHeight={22} autoCycle={false} />
      )}
    </div>
  )
}
