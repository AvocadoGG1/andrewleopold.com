# Andrew Garcia Leopold — portfolio

The portfolio is migrating from Quarto to Astro with TypeScript, CSS, and the Rive web runtime.

## Run locally

```powershell
npm install --prefix astro-site
npm run dev
```

The Astro site lives in `astro-site/` and the production build is written to `docs/` for GitHub Pages.

## Rive logo asset

The animated logo component is Rive-ready and has an animated SVG fallback for reduced-motion and offline cases. To activate the authored Rive state machine, export the logo from Rive Editor as `agl-logo.riv` and place it at `astro-site/public/animations/agl-logo.riv`. The expected state machine name is `main`.
