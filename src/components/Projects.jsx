export default function Projects() {
  const projectsData = [
    {
      year: '2026',
      items: [
        {
          title: 'Behind Frames',
          isNew: true,
          meta: 'Ongoing',
          url: '#',
        },
        {
          title: 'Selected Work',
          isNew: false,
          meta: 'Coming soon',
          url: '#',
        },
      ],
    },
  ]

  return (
    <section className="projects">
      <h2 className="section-label">Projects</h2>
      <div className="projects-list">
        {projectsData.map((group) => (
          <div key={group.year} className="project-group">
            {group.items.map((item, index) => (
              <div key={item.title} className="project-row">
                <span className="project-year">
                  {index === 0 ? group.year : ''}
                </span>
                <div className="project-title-wrap">
                  <span className="project-title">{item.title}</span>
                  {item.isNew && <span className="badge-new">New</span>}
                </div>
                <span className="project-meta">{item.meta}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
