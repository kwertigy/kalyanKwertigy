import React from 'react'

export default function RisingBoxes() {
  const items = [
    {
      id: 1,
      title: 'Behind Frames — Showcase',
      category: 'Motion & Editing',
      videoUrl: 'https://player.vimeo.com/video/1217444700?badge=0&autopause=0&player_id=0&app_id=58479',
    },
    {
      id: 2,
      title: 'Vortex Studios — Selected Edit',
      category: 'Commercial Work',
      videoUrl: 'https://player.vimeo.com/video/1217444700?badge=0&autopause=0&player_id=0&app_id=58479',
    },
    {
      id: 3,
      title: 'Experimental Loops & Visuals',
      category: 'Personal Showcase',
      videoUrl: 'https://player.vimeo.com/video/1217444700?badge=0&autopause=0&player_id=0&app_id=58479',
    },
  ]

  return (
    <section className="rising-boxes-section">
      <div className="rising-boxes-container">
        {items.map((item) => (
          <div key={item.id} className="rising-box" data-id={item.id}>
            <div className="rising-box-inner">
              {item.videoUrl ? (
                <iframe
                  src={item.videoUrl}
                  title={item.title}
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <div className="rising-box-placeholder">
                  <div className="play-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </div>
                </div>
              )}
              <div className="rising-box-info">
                <span className="box-category">{item.category}</span>
                <h3 className="box-title">{item.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
