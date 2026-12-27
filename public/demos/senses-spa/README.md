# Senses Spa & Wellness demo
Self-contained one-page concept site for Senses Spa & Wellness, Lakeside Pokhara.

**Live URL:** `https://sajiloweb.vercel.app/demos/senses-spa` (no trailing slash; source synced to `Porfolio/public/demos/senses-spa/`).
It is published as a noindex client demo — not linked from the main SajiloWeb site, same as `vintage`, `wear-em-all` and `leo-fashion`.

## Preview locally
- In the portfolio: `cd Porfolio && npm run dev`, open `http://localhost:3000/demos/senses-spa`
- Standalone: serve the parent folder (e.g. `npx serve`), open `/senses-spa/` — `file://` will not work.
- Asset paths in `index.html` are root-absolute (`/demos/senses-spa/img/...`) so the page works at
  `/demos/senses-spa` (no trailing slash) and under `/demos/senses-spa/`.

## Files
- `index.html` — all markup, CSS and JS inline (single file, no build step)
- `img/` — 19 webp photos + `og-cover.jpg` + `favicon.svg` (all referenced; 03/24 are the desktop/mobile hero and preloaded, the rest lazy-load)
- `assets/` — **unused** leftovers from an earlier build (site.css, site.js, video/hero.mp4); not referenced by `index.html`
- `DEMO_CONTENT_NOTES.md` — provenance and open questions for the owner

## Sections
Hero ("Put the mountain down." scroll reveal) → About → Treatment menu & prices (filter chips + live WhatsApp ticket) → ticker → Trekkers' Massage spotlight → "Walk in with us" horizontal gallery → "Unwind with us" photo grid + lightbox → 5 Google reviews → Visit + map + quick booking composer → footer.

## Behaviour
- Hero scroll animation, treatment filter/list + ticket, horizontal "walk" gallery, ticker, reveal-on-scroll, open-now status (Asia/Kathmandu), photo/menu lightbox, quick booking form and WhatsApp deep links.
- **Static fallbacks:** with `prefers-reduced-motion: reduce` or JavaScript off, every section renders in a readable static layout (no scroll choreography, full price list, static ticker, visible hero copy).
- The `js` class is added to `<html>` only at the end of the script; if the script fails, the page stays in that static layout instead of hiding content. The quick-booking form also works without JS (native GET to `wa.me`, no prefilled text).
- `<head>`: description, canonical, Open Graph + Twitter tags, `theme-color`, JSON-LD `DaySpa`, Google Fonts preconnect, hero image preload.

See `DEMO_CONTENT_NOTES.md` for prices (from the reception menu board — owner must confirm before launch).
