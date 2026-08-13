export default function Experience() {
  const experienceData = [
    {
      year: '2026',
      role: 'Motion Designer — ',
      company: 'Vortex Films',
      url: 'https://vortexfilms.in/',
      meta: 'Present',
    },
    {
      year: 'Aug 2025',
      role: 'Motion Designer (Freelance) — ',
      company: 'Vortex Films',
      url: 'https://vortexfilms.in/',
      meta: 'Aug 2026',
    },
    {
      year: 'Aug 2025',
      role: 'Founder — ',
      company: 'BehindFrame',
      url: 'https://www.instagram.com/behindframein/',
      meta: 'Present',
    },
    {
      year: '2022',
      role: 'Motion Designer — ',
      company: 'Kwertigy',
      url: 'https://www.instagram.com/kwertigy/',
      meta: 'Present',
    },
  ]

  return (
    <section className="experience">
      <h2 className="section-label">Experience</h2>
      <div className="table-list">
        <div className="table-group">
          {experienceData.map((item, index) => (
            <div key={`${item.company}-${index}`} className="table-row">
              <span className="table-year">{item.year}</span>
              <div className="table-title-wrap">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="table-title"
                >
                  {item.role}{item.company}
                </a>
              </div>
              <span className="table-meta">{item.meta}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
