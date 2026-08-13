export default function Experience() {
  const experienceData = [
    {
      year: '2026',
      role: 'Motion Designer — Vortex Films',
      meta: 'Present',
    },
    {
      year: '2025',
      role: 'Motion Designer (Freelance) — Vortex Films',
      meta: 'Aug 2026',
    },
    {
      year: '2025',
      role: 'Founder — BehindFrame',
      meta: 'Present',
    },
    {
      year: '2022',
      role: 'Motion Designer — Kwertigy',
      meta: 'Present',
    },
  ]

  return (
    <section className="experience">
      <h2 className="section-label">Experience</h2>
      <div className="table-list">
        <div className="table-group">
          {experienceData.map((item) => (
            <div key={item.role} className="table-row">
              <span className="table-year">{item.year}</span>
              <div className="table-title-wrap">
                <span className="table-title">{item.role}</span>
              </div>
              <span className="table-meta">{item.meta}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
