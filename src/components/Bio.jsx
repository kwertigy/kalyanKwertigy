import React, { useEffect, useRef } from 'react'

export default function Bio() {
  const pRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
          }
        })
      },
      { threshold: 0.15 }
    )

    pRefs.current.forEach((p) => {
      if (p) observer.observe(p)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className="bio">
      <p ref={(el) => (pRefs.current[0] = el)} className="bio-paragraph-reveal">
        Hi, I’m Kalyan — a 21-year-old motion designer, editor, and design engineer based in Bangalore, India. I enjoy making stuff.
      </p>

      <p ref={(el) => (pRefs.current[1] = el)} className="bio-paragraph-reveal">
        I started by creating intros for Roblox YouTubers when I was in 7th grade. That slowly turned into a love for After Effects and experimentation. Over time I became an editor, then a motion designer. I also enjoy building small coded projects.
      </p>

      <p ref={(el) => (pRefs.current[2] = el)} className="bio-paragraph-reveal">
        I’m currently a full-time motion designer at Vortex Studios while studying in my 4th year of Computer Science Engineering.
      </p>

      <p ref={(el) => (pRefs.current[3] = el)} className="bio-paragraph-reveal">
        Previously worked with Arpit Bala, August AI, District by Zomato, Space, Yashraj, Dev Rayani, and others.
      </p>

      <p ref={(el) => (pRefs.current[4] = el)} className="bio-paragraph-reveal">
        I also started Behind Frames — a showcase for India’s creative talent behind some of the most iconic and eye-catching music videos across the country.
      </p>

      <p ref={(el) => (pRefs.current[5] = el)} className="bio-paragraph-reveal">
        I consider myself a maker at heart and enjoy bringing ideas to life through motion, editing, and thoughtful design.
      </p>

      <p ref={(el) => (pRefs.current[6] = el)} className="bio-paragraph-reveal">
        You can find me on{' '}
        <a href="https://www.instagram.com/kwertigy/" target="_blank" rel="noopener noreferrer" className="link">
          Instagram
        </a>
        ,{' '}
        <a href="https://www.youtube.com/@kwertigy" target="_blank" rel="noopener noreferrer" className="link">
          YouTube
        </a>
        , or reach me via{' '}
        <a href="mailto:kwertigy@gmail.com" className="link">
          email
        </a>
        .
      </p>
    </section>
  )
}
