# Thurein Soe — Developer Portfolio

A single-page developer portfolio built with Next.js 16, Tailwind CSS v4, and Motion for React. Features interactive particle backgrounds, smooth scroll, parallax effects, and expressive section animations.

**Live:** _Coming soon (Vercel)_

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS v4 (CSS-native config) |
| Animation | Motion for React v12 |
| Particles | @tsparticles/react + @tsparticles/slim |
| Smooth Scroll | Lenis |
| Dark Mode | next-themes |
| Icons | lucide-react + inline SVG |
| Language | TypeScript (strict) |
| Fonts | Outfit, IBM Plex Sans, JetBrains Mono (self-hosted via next/font) |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/           # Next.js App Router (layout, page, global CSS)
├── components/    # All React components (22 files)
├── data/          # Static content (site config, skills, experience, projects)
└── lib/           # Shared utilities (cn, safeHref)
```

## Features

- Interactive tsparticles hero background with mouse repulse
- Word-by-word text reveal animation
- Mouse-tracking photo tilt effect (CSS transforms + spring physics)
- Smooth scroll via Lenis with anchor link support
- Scroll progress bar in navbar
- Sliding active section indicator
- Scroll-driven timeline fill animation
- Per-section entry animations (slide, scale, rotate variations)
- Dynamic card shadows with hover glow
- Tech tag ripple effect on card hover
- Parallax decorative layers between sections
- Dark/light mode with CSS custom property theming
- CTA pulse border animation
- Fully responsive (mobile-first)
- Accessible (semantic HTML, skip-to-content, aria-labels, focus-visible)
- Security hardened (CSP, X-Frame-Options, URL sanitization, pinned deps)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |

## Documentation

| File | Contents |
|------|----------|
| `docs/DEVELOPMENT.md` | Decision journal — why every technical choice was made |
| `docs/superpowers/specs/` | Design spec from brainstorming session |
| `docs/superpowers/plans/` | Implementation plan (13 tasks) |
| `security-audit-report.md` | Full OWASP/NIST security audit results |

## Placeholder Files

Replace these before deploying:

| File | Status |
|------|--------|
| `public/images/profile.jpg` | Add your photo |
| `public/images/projects/*.png` | Add project screenshots |

## License

Private.
