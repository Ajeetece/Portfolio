# Anshika Singh — Portfolio

Responsive, animated personal portfolio built with React 19, Vite 6, Tailwind CSS v4, and Framer Motion.

## Features

- **Responsive Design**: Fluid layouts for mobile, tablet, and desktop with a slide-down mobile navigation drawer.
- **Motion & Micro-Interactions**: Scroll progress bar, animated section transitions, dynamic focus switcher, interactive timeline & category filters, project detail modal, animated skill progress bars, and `prefers-reduced-motion` support.
- **Dark / Light Theme**: Persistent theme switcher (`portfolio-theme` in `localStorage`) with smooth icon transition.
- **Configurable Contact Form**: Supports `VITE_CONTACT_ENDPOINT` (see `.env.example`) or validated `mailto:` fallback.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Customizing Content

All portfolio copy, experience milestones, research projects, skills, and contact details can be edited in `src/data/portfolioData.js`.
