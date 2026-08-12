# Kalyan KV — Portfolio (React)

Clean, minimal personal portfolio rebuilt in **React + Vite**.  
Inspired by Benji Taylor, with better structure and room for advanced motion.

## Features
- React 18 + Vite
- Light / Dark mode with very smooth transitions
- Minimal logo (KV mark) on the left
- Handwritten-style signature (Caveat)
- Rounded cards for work showcase
- Clean typography and spacing
- Fully responsive
- Ready for Lenis, Framer Motion, liquid-gooey, scroll-driven animations later

## Quick start

```bash
cd kalyan-portfolio-react
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
```

The `dist/` folder can be deployed to Vercel, Netlify, or GitHub Pages.

## Next steps (advanced)
- Add Lenis for buttery smooth scroll
- Add Framer Motion for entrance + scroll-driven animations
- Integrate `liquid-gooey` for the work cards
- Drop in real video thumbnails / embeds
- Implement the scroll-hero transformation (blur + invert + video maximize)

## Structure
```
src/
  components/
    Header.jsx      ← logo + name
    Bio.jsx
    Tools.jsx
    Projects.jsx
    Works.jsx       ← showcase cards
    Footer.jsx      ← signature
    ThemeToggle.jsx
  styles/
    index.css
  App.jsx
  main.jsx
```
