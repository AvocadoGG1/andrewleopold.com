# Andrew Garcia Leopold — portfolio

The portfolio is built with Astro, TypeScript, CSS, and the Rive web runtime, and hosted on GitHub Pages.

## Run locally

```powershell
npm install --prefix astro-site
npm run dev
```

The Astro site lives in `astro-site/` and the production build is written to `docs/` for GitHub Pages.

## Photos

Add JPG, PNG, WebP, or AVIF files to `astro-site/src/assets/photos/`. Use descriptive lowercase filenames such as `oaks-at-sunset.jpg`. The gallery displays them in filename order and uses the filenames as image descriptions.

## Rive logo asset

The animated logo component is Rive-ready and has an animated SVG fallback for reduced-motion and offline cases. To activate the authored Rive state machine, export the logo from Rive Editor as `agl-logo.riv` and place it at `astro-site/public/animations/agl-logo.riv`. The expected state machine name is `main`.
