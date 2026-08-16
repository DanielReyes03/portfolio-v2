# Fredy Reyes — Portfolio

Single-page bilingual (ES/EN) portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and HeroUI v3.

## Getting started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content to swap in before publishing

- **Profile photo** — `src/components/About.tsx` currently renders an "FR" monogram placeholder. Replace it with a real `<Image>` of a photo placed in `public/images/`.
- **CV file** — the "Descargar CV / Download CV" button links to `/cv/fredy-reyes-cv.pdf`. Add that file under `public/cv/`.

## Structure

- `src/lib/translations.ts` — all ES/EN copy in one dictionary.
- `src/lib/locale-context.tsx` — language state (persisted to `localStorage`, defaults to ES).
- `src/components/` — one component per section.
- `src/app/globals.css` — HeroUI theme overrides (accent blue, shadows, mesh gradient, reveal/crossfade animations).
