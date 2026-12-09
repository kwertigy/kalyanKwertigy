// ─── Edit this file to add your work ───────────────────────────────
// Videos: put .mp4 files in /public/work/ (keep previews short, ~5s, <2MB)
// link: where clicking the row goes (Vimeo / YouTube / Instagram / case study)

export const SHOWREEL = {
  src: '',      // e.g. '/work/reel-2026.mp4'  (muted loop, 30–60s)
  poster: '',   // e.g. '/work/reel-poster.jpg'
  link: '',     // full-quality version, e.g. Vimeo URL
}

export const WORK = [
  // {
  //   year: '2026',
  //   title: 'Launch film',
  //   client: 'District by Zomato',
  //   role: 'Motion · Sound',
  //   preview: '/work/district.mp4',
  //   link: 'https://vimeo.com/...',
  // },
]

// Demo rows — only visible on previews/dev so you can see the layout
export const PLACEHOLDER_WORK = [
  { year: '2026', title: 'Project title', client: 'Client', role: 'Motion · Sound', preview: '/loading.mp4', link: '#' },
  { year: '2026', title: 'Project title', client: 'Client', role: 'Edit · 3D', preview: '/loading.mp4', link: '#' },
  { year: '2025', title: 'Project title', client: 'Client', role: 'Motion', preview: '/loading.mp4', link: '#' },
]
