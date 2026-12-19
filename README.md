# Andrew Garcia Leopold — portfolio

The portfolio is built with Astro, TypeScript, CSS, and the Rive web runtime, and hosted on GitHub Pages.

## Run locally

```powershell
npm install --prefix astro-site
npm run dev
```

To open the dev server from a phone, run `npm run dev:lan` instead. It exposes the server to everyone on your network, so use it only on networks you trust.

The Astro site lives in `astro-site/`. Pushing to `main` builds and deploys it to GitHub Pages via `.github/workflows/deploy.yml`; no build output is committed. Run `npm run check` to type-check with Astro, `npm run build` to write a local build to `astro-site/dist/`, and `npm run preview` to serve that build locally.

## Writing

Each post is one MDX file under `astro-site/src/content/blog/`, and its path becomes its URL: `2026/08/my-post.mdx` is published at `/blog/2026/08/my-post/`. The fields at the top of the file (listed in `astro-site/src/content.config.ts`) fill in the writing page, the RSS feed, and link previews.

## Images and resume

Put blog images in `astro-site/src/assets/blog/` and render them with Astro's `<Image>` so they are resized and converted to WebP at build time. Strip GPS metadata before adding photos or blog images. Only files that must keep a fixed URL (favicon, resume PDF) belong in `astro-site/public/`.

The resume page (`/resume/`) shows a picture of the PDF, because embedded PDFs download instead of displaying in some browsers. To replace the resume, put the new one-page PDF in `astro-site/public/resume/`, update `resumePdf` in `astro-site/src/pages/resume/index.astro`, and re-render the picture (needs `pip install pymupdf`):

```powershell
python -c "import pymupdf; pymupdf.open('astro-site/public/resume/NEW.pdf')[0].get_pixmap(dpi=220).save('astro-site/src/assets/resume/resume.png')"
```

`/cv/` redirects to `/resume/`, and the PDF in `astro-site/public/cv/` is kept only so old direct links still work.

## Photos

Put photos in an event folder under `astro-site/src/assets/photos/`, named `yyyy-mm-dd-event-slug/` (for example `2026-10-23-calhacks/`), with files like `01-palace-of-fine-arts.jpg`. Events show newest first; the filename (minus the number) becomes the image description. Add the event title, date, and place to the `EVENTS` list in `astro-site/src/pages/photos.astro`. Strip GPS metadata before adding phone photos or blog images.

## Rive animations

The six project cards use Rive animations whose RML sources live in `astro-site/animations/*/scene.rml` (`better-food-pantry`, `csub-procurement-assistant`, `inventoryiq`, `parkii`, `signspeak`, and `thrifttinder`) and whose compiled `.riv` binaries live in `astro-site/src/assets/animations/*.riv`.

The animated hero logo component is also Rive-ready and has an animated SVG fallback for reduced-motion and offline cases. To activate the optional authored hero logo state machine, export it from Rive Editor as `agl-logo.riv` and place it at `astro-site/public/animations/agl-logo.riv`. The expected state machine name is `main`.
