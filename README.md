# Portfolio: Muhammad Abid Yasir

Personal portfolio site for Muhammad Abid Yasir, Project Manager and Product Builder.

## Contents

- `DESIGN-PLAN.md`: design plan (positioning, page flow, visual system, motion rules, project inventory).
- `app/`: lightweight Next.js static-rendered app.
- `prototype/`: source HTML prototype and portrait assets.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

The homepage keeps the original prototype markup, styling, GSAP ScrollTrigger and Lenis effects. Next.js exports a static site with `npm run build`; deploy the generated `out/` directory to a static host.

## Status

Prototype v0.6: hero, about statement, main case (Notion × WhatsApp automation), selected work, research, changelog, journey, closing CTA and footer. Project data still has `[isi]` placeholders.
