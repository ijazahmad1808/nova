# NOVA — Space Launch Systems

Dark, minimal landing page for NOVA Space Launch Systems. Pure black/white monochrome, zero border-radius, single typeface (Space Grotesk).

**Stack:** React 18 · TypeScript · Tailwind CSS v3 · Vite (`@vitejs/plugin-react-swc`) · shadcn/ui design tokens · lucide-react

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build → dist/
npm run preview  # serve the production build
```

## Assets

Videos are self-hosted in `public/assets/` (sourced from the motionsites.ai NOVA Space Systems prompt, transcoded to H.264 CRF 26, `+faststart`, audio stripped, with poster frames):

| File | Used as |
| --- | --- |
| `nova-hero.mp4` | Full-viewport hero background (square starfield letterboxed to 16:9, bars blend into the black page) |
| `nova-ignition.mp4` | Rocket Science grid — ignition on the gantry (top-right, spans 2 rows) |
| `nova-star.mp4` | Rocket Science grid — night-sky starfield reused per brief (bottom-left, spans 2 rows) |

Below-the-fold videos load lazily via an IntersectionObserver (`preload="none"` until near the viewport); the hero video is preloaded as the LCP asset.

## Deploy

`vercel.json` ships the SPA rewrite, security headers and immutable caching for `/assets/`. Deploy as a **new** Vercel project (the agency project is unrelated).
