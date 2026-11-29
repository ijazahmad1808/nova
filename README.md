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

Media is self-hosted in `public/assets/` (the ignition clip is from the motionsites.ai NOVA Space Systems prompt, transcoded to H.264 CRF 26, `+faststart`, audio stripped, with a poster frame):

| File | Used as |
| --- | --- |
| `nova-hero.jpg` | Full-bleed hero background — generated 2.36:1 starfield-horizon poster with slow ken-burns zoom |
| `nova-ignition.mp4` | Rocket Science grid — ignition on the gantry (top-right, spans 2 rows) |
| `nova-starfield-horizon.jpg` | Rocket Science grid — generated starfield-horizon poster with ken-burns (bottom-left, spans 2 rows) |

The ignition video loads lazily via an IntersectionObserver (`preload="none"` until near the viewport); the hero poster is preloaded as the LCP asset. `public/og-image.jpg` is the social card (1200×630).

## Deploy

`vercel.json` ships the SPA rewrite, security headers and immutable caching for `/assets/`. Deploy as a **new** Vercel project (the agency project is unrelated).
