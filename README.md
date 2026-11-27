# Supergiant Power Corporation — React landing page

A responsive React + Vite implementation of the Supergiant editorial landing page.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Notes
- The 500 MW / 300+ MW / 2 GW+ stats use a three-column `minmax(0, 1fr)` grid and fluid type sizing so the 2 GW+ figure does not clip.
- The vertical section markers share the same left inset and are positioned relative to their own sections, rather than using a page-wide decorative rail that drifts out of alignment.
- English, Hindi and Marathi switching is implemented with React state and persisted in localStorage.
- GSAP animations respect `prefers-reduced-motion`.
- The supplied HTML's inline emblem SVG has been retained as-is. Replace it with the approved master SVG if the client provides one.
- Partner marks are intentionally typographic placeholders, not claimed official logo artwork. Replace each with approved partner logo SVG/PNG assets in `public/logos/` when supplied and permitted. This avoids fabricating brand marks.
- The two solar images are remote Unsplash demo imagery and should be replaced with approved Supergiant project/site photography before launch.
- Contact details remain explicit placeholders until verified company information is provided.
