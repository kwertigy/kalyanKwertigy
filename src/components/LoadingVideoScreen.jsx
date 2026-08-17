import React, { useEffect, useRef, useState } from 'react'

export default function LoadingVideoScreen({ onComplete }) {
  const videoRef = useRef(null)
  const loopCountRef = useRef(0)
  const [isFading, setIsFading] = useState(false)

  const handleVideoEnded = () => {
    loopCountRef.current += 1
    if (loopCountRef.current < 2) {
      if (videoRef.current) {
        videoRef.current.currentTime = 0
        videoRef.current.play().catch(() => {
          finishLoading()
        })
      }
    } else {
      finishLoading()
    }
  }

  const finishLoading = () => {
    setIsFading(true)
    setTimeout(() => {
      if (onComplete) onComplete()
    }, 350)
  }

  useEffect(() => {
    // Safety fallback timer if video fails to autoplay
    const fallbackTimer = setTimeout(() => {
      finishLoading()
    }, 9500)

    return () => clearTimeout(fallbackTimer)
  }, [])

  return (
    <div className={`cinematic-loading-overlay ${isFading ? 'is-fading-out' : ''}`} aria-hidden="true">
      <video
        ref={videoRef}
        src="/loading.mp4"
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnded}
        className="cinematic-video-player"
      />
    </div>
  )
}
