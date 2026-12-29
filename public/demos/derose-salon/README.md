# Dé RoseWood Salon — concept demo

Self-contained one-page concept site for **Dé RoseWood Salon**, Munalpath (Trimurti Path), Biratnagar.
Prepared by SajiloWeb as a free demo after the salon replied “Sure send us your demo” on WhatsApp.

**Live demo:** https://sajiloweb.vercel.app/demos/derose-salon
(the canonical URL; `/demos/derose-salon/` returns a 308 redirect to it, same as the other demos)
**Source of truth:** this folder (`derose-salon/`). It is copied verbatim to `Porfolio/public/demos/derose-salon/`.
It is a **concept demo, not the salon's official site** — `noindex, nofollow`, credited
“Website concept by SajiloWeb. Demonstration only.”, and not linked from the main SajiloWeb pages.

## Preview locally

- Standalone: the asset paths in `index.html` are root-absolute (`/demos/derose-salon/img/...`),
  so serve a folder that contains `demos/derose-salon/` and open `/demos/derose-salon/`.
  `file://` will not work. (e.g. symlink this folder to `<root>/demos/derose-salon` and run
  `python3 -m http.server 8123` in `<root>`.)
- In the portfolio: `cd Porfolio && npm run dev`, open `http://localhost:3000/demos/derose-salon/`.

## Files

- `index.html` — the whole page: markup, CSS and JS inline (single file, no build step, ~144 KB).
- `img/` — 34 WebP photos (3.0 MB), `og-cover.jpg` (1200×630, 128 KB) and `favicon.svg`.
  Every file is referenced; nothing unused ships.
  - Preloaded: `i14.webp` (hero interior) and `h03.webp` (hero portrait).
  - Everything else lazy-loads (`loading="lazy" decoding="async"`), except the offer posters,
    which load from the Offers section on scroll.
- `DEMO_CONTENT_NOTES.md` — provenance for every fact, photo and offer, plus the owner questions
  to close before this could become a live site.

Build sources live outside this folder, under `leadgen/research/derose/`:

- `demo_src/` — editable parts (`derose_head.html`, `derose_body1..3.html`, `derose_css1..3.css`,
  `derose_script.js`); `build_demo_page.py` assembles them into `index.html` and URL-encodes the
  prefilled WhatsApp texts.
- `build_demo_images.py` — approved originals → `img/*.webp` (includes the M09 90° rotation).
- `build_og_cover.py` — renders `img/og-cover.jpg` from the hero photo and brand type.
- `qa/` — Playwright scripts (`test_interactions.py`, `audit_overflow.py`, `shots_review.py`).

**Do not hand-edit `index.html`** — edit `demo_src/` and rebuild:

```bash
leadgen/.venv/bin/python leadgen/research/derose/build_demo_page.py
# only when image sources change:
leadgen/.venv/bin/python leadgen/research/derose/build_demo_images.py
leadgen/.venv/bin/python leadgen/research/derose/build_og_cover.py
```

## Page sections (top → bottom)

1. Announcement bar (“Festive offers · 2027” → Offers) + sticky header (desktop nav, Book pill, menu).
2. Hero — “Beauty, care & confidence — in the heart of Biratnagar.” Two real photos (interior arch + hair portrait), rotating seal, rating row (4.9 · 96 Google reviews · open 7 days · 10 AM–7 PM · women-owned).
3. Service ribbon (Hair · Nails · Skin · Lashes · Bridal).
4. Intro — “A cozy, women-owned salon — with luxe in the details.”
5. Services — five cards (Hair; Nails; Bridal & Makeup; Skin & Facials; Lashes, Brows & Waxing), each with photo, bullet list and WhatsApp deep link.
6. Offers — Christmas & New Year 2027 festive edit: morning haircut bonus + eight offers from poster O01, poster viewer, “prices as posted — confirm on WhatsApp” disclaimers.
7. Lookbook — 22-photo gallery, filter chips (All 22 / Hair 5 / Nails 7 / Bridal 5 / Salon 5), lightbox with keyboard, swipe, wrap-around and focus restore.
8. Reviews — Google rating 4.9 from 96 reviews with the full 5★→1★ breakdown and five verbatim review quotes in a no-autoplay slider.
9. Why Dé RoseWood — four type-led pillars on walnut.
10. Visit — address, hours, phone/WhatsApp, socials, directions/call buttons, OpenStreetMap embed with pin and “Open in Google Maps” link.
11. FAQ — six `<details name="faq">` items (one open at a time, JS-enhanced sibling close).
12. Closing CTA band over a salon photo.
13. Footer — brand, explore links, services, visit details, socials, concept-demo credit line.
14. Sticky mobile action bar (Call / WhatsApp) below 860px.

## Behaviour notes

- **No scroll-reveal fades, no autoplay, no carousels that move on their own.** Motion = one-time hero
  entrance, the seal’s slow rotation, hover/focus micro-interactions and dialog transitions.
  `prefers-reduced-motion: reduce` disables the entrance, rotation and smooth scrolling.
- Dialogs (`#menu`, `#lightbox`) use native `<dialog>.showModal()`; they lock background scroll via
  `html.dialog-open`, close on Esc/backdrop, trap focus natively and return focus to the opener.
- Filters and the review slider update `aria-pressed` / `aria-current` / a visually hidden live region.
- Every `wa.me` link points to `9779705462651` with a context-specific prefilled message; every
  `tel:` link is `tel:+9779705462651`. No phone number is typed by hand in JS.
- With JavaScript disabled the page stays readable: `<html class="no-js">` keeps the hero entrance
  styles off, content is never hidden by CSS, gallery filters simply do not filter and the first FAQ
  stays open. With JS on, the inline `<head>` script switches to `js` and the bottom script adds
  `is-loaded` on the first animation frame to run the one-time hero entrance.
- `<head>`: `noindex, nofollow, noarchive`, canonical to `/demos/derose-salon/`, description,
  Open Graph + Twitter tags with `img/og-cover.jpg`, theme colour, Google Fonts preconnect, JSON-LD
  `BeautySalon` (address, geo, opening hours, aggregate rating, sameAs) — only researched facts.

## QA snapshot (29 Dec 2026)

Run against the local static preview (`leadgen/.venv/bin/python leadgen/research/derose/qa/...`):

- `test_interactions.py` — 49 checks pass on the local static preview, the Porfolio production server
  (`next start`) and the live Vercel URL: 25 WhatsApp links (verified number + prefilled text, no raw
  `&amp;`), 8 `tel:` links, external links `target="_blank" rel="noopener noreferrer"`, no duplicate IDs,
  noindex + single `h1`, alt text on all content images, all images load, filters 5/7/5/5→22, gallery
  lightbox (open, ArrowRight, next, wrap, Esc, focus restore), poster viewer (1/2 → 2/2, backdrop close,
  focus restore), review slider (next, single visible slide, dots, live region, ArrowRight, prev, wrap),
  FAQ sibling close, mobile sticky bar, menu dialog (open, scroll lock, link scroll, Esc, focus restore),
  mobile lightbox swipe + close. Console and network clean on desktop and mobile (headless Chromium
  WebGL driver notices excluded).
- `audit_overflow.py` — zero horizontal overflow at 320, 360, 390, 414, 768, 1024, 1280, 1440 px on the
  local preview, the Porfolio production server and the live URL.
- `shots_review.py` — section screenshots reviewed at 1440, 768, 390 and spot-checked at 320/360.
- Map: the OSM embed frame and pin/zoom/attribution load and respond; the vector tiles are painted on
  a WebGL canvas that only renders in this headless environment intermittently — verified painting
  when WebGL is available. The copy-paste “Open in Google Maps” link and “Get directions” button work
  regardless.
- Served through the portfolio (`Porfolio`), the demo receives the `/demos/:path*` CSP
  (`frame-src 'self' https://www.openstreetmap.org`, Google Fonts allowed, self-hosted images/scripts)
  and `X-Robots-Tag: noindex, nofollow`.

## Before this becomes the salon's live site

See `DEMO_CONTENT_NOTES.md` §7–8: confirm phone(s), exact address wording, offer expiry/terms, full
rate card, bridal/home-service policy, email monitoring, photo/logo originals and language. This folder
is a demo: don't point the salon's domain at it until those are answered and the page is de-concepted
(remove `noindex`, demo credit line, concept wording and the “checked 28 Dec 2026” snapshots).
