# Andrew Garcia Leopold — portfolio

The portfolio is built with Astro, TypeScript, CSS, and the Rive web runtime, and hosted on GitHub Pages.

## Run locally

```powershell
npm install --prefix astro-site
npm run dev
```

The Astro site lives in `astro-site/` and the production build is written to `docs/` for GitHub Pages.

## Photos

Put photos in an event folder under `astro-site/src/assets/photos/`, named `yyyy-mm-dd-event-slug/` (for example `2026-10-23-calhacks/`), with files like `01-palace-of-fine-arts.jpg`. Events show newest first; the filename (minus the number) becomes the image description. Add the event title, date, and place to the `EVENTS` list in `astro-site/src/pages/photos.astro`. Strip GPS data before adding phone photos.

## Rive logo asset

The animated logo component is Rive-ready and has an animated SVG fallback for reduced-motion and offline cases. To activate the authored Rive state machine, export the logo from Rive Editor as `agl-logo.riv` and place it at `astro-site/public/animations/agl-logo.riv`. The expected state machine name is `main`.
