export default function Experience() {
  const experienceData = [
    {
      year: '2026',
      items: [
        {
          role: 'Motion Designer — Vortex Studios',
          meta: 'Now',
        },
      ],
    },
    {
      year: '2025',
      items: [
        {
          role: 'Motion Design Intern — Vortex Studios',
          meta: 'Dec',
        },
      ],
    },
    {
      year: '2020',
      items: [
        {
          role: 'Freelance — kwertigy',
          meta: '2026 · Now',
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
