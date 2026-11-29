# Shafaf — Home page

Arabic RTL Home page for **شفاف**, a Latakia real-estate discovery platform.

## Stack
- Vite + React + TypeScript
- Tailwind CSS v4 (Vite plugin)
- GSAP + ScrollTrigger + `@gsap/react`
- Lenis smooth scrolling
- React Router DOM

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Scope
This implementation contains the Home page only. Search, property details, add-property and authentication routes are intentionally not implemented yet. Search controls currently build a query URL for the future Search page.

## Mock data and images
`src/services/mockProperties.ts` contains clearly marked demo-only property data. Prices are intentionally shown as `—` rather than invented. Neighborhood options are limited to the agreed areas: **الزقزقانية** and **الدعتور**.

The `src/assets/home/README.md` file lists the required local photo filenames, suggested dimensions and subjects. Until approved images are added, the UI uses CSS-drawn placeholders.

## Theme
Temporary palette tokens live in `src/styles/index.css` at `:root` (`--color-bg`, `--color-surface`, `--color-text`, `--color-primary`, `--color-accent`) and can be replaced by the design teammate's final variables.
