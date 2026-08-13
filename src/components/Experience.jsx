export default function Experience() {
  const experienceData = [
    {
      year: '2026',
      items: [
        {
          role: 'Motion Designer — Vortex Films',
          meta: 'Now',
        },
      ],
    },
    {
      year: '2025',
      items: [
        {
          role: 'Motion Designer (Freelance) — Vortex Films',
          meta: 'Aug 2026',
        },
        {
          role: 'Founder — BehindFrame',
          meta: 'Now',
        },
      ],
    },
    {
      year: '2022',
      items: [
        {
          role: 'Motion Designer — Kwertigy',
          meta: 'Now',
        },
      ],
    },
  ]

  return (
    <section className="experience">
      <h2 className="section-label">Experience</h2>
      <div className="table-list">
        {experienceData.map((group) => (
          <div key={group.year} className="table-group">
            {group.items.map((item, index) => (
              <div key={item.role} className="table-row">
                <span className="table-year">
                  {index === 0 ? group.year : ''}
                </span>
                <div className="table-title-wrap">
                  <span className="table-title">{item.role}</span>
                </div>
                <span className="table-meta">{item.meta}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
