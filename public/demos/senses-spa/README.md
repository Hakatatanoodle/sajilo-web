# Senses Spa & Wellness demo
Self-contained one-page concept site for Senses Spa & Wellness, Lakeside Pokhara.

**Live URL:** `/demos/senses-spa` (also synced to `Porfolio/public/demos/senses-spa/`).
It is published as a noindex client demo — not linked from the main SajiloWeb site, same as `vintage`, `wear-em-all` and `leo-fashion`.

## Preview locally
- In the portfolio: `cd Porfolio && npm run dev`, open `http://localhost:3000/demos/senses-spa`
- Standalone: serve the parent folder (e.g. `npx serve`), open `/senses-spa/` — `file://` will not work.
- Asset paths in `index.html` are root-absolute (`/demos/senses-spa/img/...`) so the page works both at
  `/demos/senses-spa` (no trailing slash) and when served under `/demos/senses-spa/`.

## Files
- `index.html` — all markup, CSS and JS inline (single file, no build step)
- `img/` — 13 webp photos + `og-cover.jpg` + `favicon.svg` (all referenced)
- `assets/` — **unused** leftovers from an earlier build (site.css, site.js, video/hero.mp4); not referenced by `index.html`
- `DEMO_CONTENT_NOTES.md` — provenance and open questions for the owner

## Behaviour
- Hero scroll animation, treatment filter/list + ticket, horizontal "walk" gallery, reveal-on-scroll, open-now status (Asia/Kathmandu), menu-board lightbox, WhatsApp booking deep links.

See `DEMO_CONTENT_NOTES.md` for prices (from the reception menu board — owner must confirm before launch).
