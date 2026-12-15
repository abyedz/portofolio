# Portfolio: Muhammad Abid Yasir

Personal portfolio site for Muhammad Abid Yasir, Project Manager and Product Builder.

## Contents

- `DESIGN-PLAN.md`: design plan (positioning, page flow, visual system, motion rules, project inventory).
- `app/`: Next.js page, global styles, and client-side motion.
- `public/assets/`: portrait and optimized project screenshots.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

The page is rendered with Next.js and React. GSAP ScrollTrigger and Lenis are bundled locally to preserve the original motion without runtime script CDNs. `npm run build` exports the static site to `out/` for deployment to a static host.

## Status

The portfolio includes the hero, about statement, selected work, research, changelog, journey, closing CTA, and footer. Some project entries still contain `[isi]` placeholders.
