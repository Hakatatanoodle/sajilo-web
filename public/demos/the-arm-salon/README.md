# THE ARM SALON — concept demo

Self-contained one-page concept site for **THE ARM SALON**, Shitalmahal Chowk, Hetauda-4
(Google Maps spelling: Sital Mahal Chowk).
Prepared by SajiloWeb as a free demo for the owner, **Pro. Aneesh Xettri**, after he asked for a demo
on WhatsApp (28 Dec 2026) and the demo was promised “voli samma” (by 29 Dec 2026).

**Live demo:** https://sajiloweb.vercel.app/demos/the-arm-salon
(the canonical URL; `/demos/the-arm-salon/` returns a 308 redirect to it, same as the other demos)
**Source of truth:** this folder (`the-arm-salon/`). It is copied verbatim to `Porfolio/public/demos/the-arm-salon/`.
It is a **concept demo, not the salon's official site** — `noindex, nofollow, noarchive`, credited
“Website concept by SajiloWeb. Demonstration only.”, and not linked from the main SajiloWeb pages.

## Preview locally

- Standalone: the asset paths in `index.html` are root-absolute (`/demos/the-arm-salon/img/...`),
  so serve a folder that contains `demos/the-arm-salon/` and open `/demos/the-arm-salon/`.
  `file://` will not work. (e.g. symlink this folder to `<root>/demos/the-arm-salon` and run
  `python3 -m http.server 8123` in `<root>`.)
- In the portfolio: `cd Porfolio && npm run dev`, open `http://localhost:3000/demos/the-arm-salon/`.

## Files

- `index.html` — the whole page: markup, CSS and JS inline (single file, no build step, ~97 KB).
- `img/` — 12 WebP photos (1.16 MB; all 12 reachable public Google photos, each used exactly once),
  `og-cover.jpg` (1200×630, 128 KB) and `favicon.svg` (534 B, drawn for this demo).
  - Preloaded: `hero-front.webp` (daytime storefront, the only LCP image).
  - The after-dark storefront variant loads at low priority for the hero toggle; the rest lazy-load
    (`loading="lazy" decoding="async"`).
  - Every file is referenced; nothing unused ships.
- `DEMO_CONTENT_NOTES.md` — provenance for every fact, photo and review, what was deliberately left
  out, and the owner questions to close before this could become a live site.

Build sources live outside this folder, under `leadgen/research/arm/`:

- `demo_src/` — editable parts (`arm_head.html`, `arm_body1..3.html`, `arm_css1..3.css`,
  `arm_script.js`); `build_demo_page.py` assembles them into `index.html` and URL-encodes the
  prefilled WhatsApp texts (`@@WA:…@@` → `https://wa.me/9779806877833?text=…`).
- `build_demo_images.py` — originals from `photos_gmaps/` → `img/*.webp` (plus checksum/dimension table).
- `build_og_cover.py` — renders `img/og-cover.jpg` from the hero photo and brand type (headless Chromium).
- `qa/` — Playwright scripts (`test_interactions.py`, `audit_overflow.py`, `shots_review.py`).

**This committed copy is the deliverable in this repo.** The external `demo_src/` build used by the
demo author lives outside this checkout; port these changes back there (or rebuild from it) before
running a sync that would overwrite this folder. The author-side rebuild remains:

```bash
leadgen/.venv/bin/python leadgen/research/arm/build_demo_page.py
# only when image sources change:
leadgen/.venv/bin/python leadgen/research/arm/build_demo_images.py
leadgen/.venv/bin/python leadgen/research/arm/build_og_cover.py
```

## Page sections (top → bottom)

Direction A (“The Shopfront”) — the page is organised as a visit: arrive at the sign, enter the
room, read the board, see the work, check the guest book, then find the place.

1. Sticky black header (logo, desktop nav Enter / Menu / Work / Reviews / Visit / FAQ,
   “Book on WhatsApp”, mobile “Menu” button → `<dialog id="nav-menu">`).
2. Arrive — black signboard panel (THE ARM / SALON lockup, rating, hours, “find it” line) beside the
   real daytime storefront (`hero-front`) with a Day / After dark toggle to the night photo
   (`g-night`), WhatsApp + “Read the wall menu” + “Get directions” actions.
3. Enter — interior mosaic (`interior` large, then `svc-cut`, `svc-colour`, `svc-wash` stepped),
   landmark list (signboard → glass decal → oval mirrors), and a four-row WhatsApp booking index
   (haircuts & fades; colour & highlights; wash, clean-up & facials; beard shave).
4. The wall menu — the framed price board photo (`menu-wall`) beside a transcribed board sheet with
   all **13 services** in two groups (Hair; Shave, skin & head). No prices: rates live on the board
   and are asked on WhatsApp.
5. Work — five real photos (`g-fade`, `g-mirror`, `g-towel`, `g-cut`, `g-chairs`) in an asymmetric
   grid with one ink booking panel; native `<dialog id="lightbox">` with counter, title, prev/next,
   ← → / Esc keys, backdrop close, touch swipe and focus restore.
6. Guest book — compact Google snapshot (5.0 from 139 reviews, 138 / 1 / 0 / 0 / 0 histogram,
   most-mentioned topics as one line) and five verbatim Google reviews in a manual, no-autoplay
   slider (`#review-carousel`, dots, counter, live region).
7. Visit — address, hours, phone/WhatsApp links, “Get directions” + “Call the salon”, OpenStreetMap
   embed with a “Shitalmahal Chowk · Hetauda-4” chip, “Open in Google Maps”.
8. FAQ — five `<details name="faq">` items (booking, price, women's/girls' services, hours, location).
9. Footer — large signboard wordmark, explore links, WhatsApp booking links, visit details,
   snapshot date and concept-demo credit line.
10. Sticky mobile action bar (Call / WhatsApp) below 860px, hidden while a dialog is open.

## Behaviour notes

- **No scroll-reveal fades, no autoplay, no carousels that move on their own.** Motion = one-time hero
  entrance, hover/focus micro-interactions, the hero Day / After dark crossfade and dialog transitions.
  `prefers-reduced-motion: reduce` disables the entrance, smooth scrolling and transitions.
- Dialogs (`#nav-menu`, `#lightbox`) use native `<dialog>.showModal()`; they lock background scroll via
  `html.dialog-open`, close on Esc/backdrop, trap focus natively and return focus to the opener.
- Work tiles are plain buttons (no filters); each stores `data-title`/`data-cat` so the lightbox can
  announce the photo, and the five thumbnails stay the single source of truth. The after-dark photo
  lives in the hero toggle, not the lightbox.
- The review slider uses real buttons with `aria-label`, `aria-current` on the active dot, and a
  visually hidden `role="status"` live region (“Review 4 of 5: Parbej Ansari”). Arrow keys work while
  focus is inside the slider region; it never advances by itself.
- Every `wa.me` link (18) points to `9779806877833` with a context-specific prefilled message; every
  `tel:` link (5) is `tel:+9779806877833`. No phone number is typed by hand in JS.
  The signboard's second number (9844202523) is **not** on the page — see `DEMO_CONTENT_NOTES.md` §3.
- With JavaScript disabled the page stays readable: `<html class="no-js">` keeps the hero entrance
  styles off and hides the Day / After dark toggle (daytime photo remains), content is never hidden
  by CSS, all five reviews stack visibly, the first FAQ stays open, and the work grid renders as
  plain photo tiles (no lightbox). With JS on, an inline `<head>` script switches to `js` and the
  bottom script adds `is-loaded` on the first animation frame to run the one-time hero entrance.
  The main WhatsApp and call links never depend on JS.
- `<head>`: `noindex, nofollow, noarchive` (plus `googlebot`), canonical to `/demos/the-arm-salon`,
  description, Open Graph + Twitter tags with `img/og-cover.jpg`, theme colour, Google Fonts preconnect
  (Archivo Black + Archivo + IBM Plex Mono), hero preload, JSON-LD `["HairSalon","BarberShop"]`
  (address, geo, opening hours, rating 5.0/139, 13 `Offer` items with **no prices**) — only researched facts.

## QA snapshot (29 Dec 2026)

Direction A redesign, checked in headless Chromium against a local static preview (the served
folder is `public/`, so `/demos/the-arm-salon/` resolves):

- **27/27 browser checks pass**: zero horizontal overflow at 320, 360, 390, 414, 768, 1024, 1280 and
  1440 px; hero Day / After dark toggle (state, `aria-pressed`, caption); lightbox (open, 01 / 05
  count, ArrowRight, Esc close); review slider (next, dot jump, live-region announcement, keyboard
  wrap); FAQ exclusive open; mobile menu dialog (open, link closes and scrolls); no-JS fallback
  (hero title visible, first FAQ open, all five reviews visible).
- Static audits: 18 `wa.me` links to `9779806877833` and 5 `tel:` links, no link to the signboard's
  second number, every `#anchor` resolves, no duplicate IDs, single `h1`, alt text on all content
  images, 12 photos each used exactly once from `/demos/the-arm-salon/img/`, JSON-LD (13 offers,
  5.0/139, phone, no price data), 13 wall-menu rows and no currency amounts on the page.
- Section screenshots reviewed at 1440 and 390 px (hero, enter, menu, work, reviews, visit, FAQ,
  lightbox and mobile menu).
- Note: the older external Playwright suite under `leadgen/research/arm/qa/` predates this redesign
  (it asserts the previous section IDs and link counts); update its selectors/counts before relying
  on its previous 64-check pass against this build. External font/map requests were blocked in the
  sandbox used for the redesign pass; the copy-paste “Get directions” / “Open in Google Maps” links
  and all WhatsApp/call actions work regardless.
- Map: the OpenStreetMap embed is unchanged from the previous build (frame, pin chip and
  attribution); tiles could not paint in the sandbox, so re-check the painted map on the deployed
  preview. The “Open in Google Maps” link and “Get directions” button work regardless.
- Served through the portfolio (`Porfolio`), the demo receives the `/demos/:path*` CSP
  (`frame-src 'self' https://www.openstreetmap.org`, Google Fonts allowed, self-hosted images/scripts)
  and `X-Robots-Tag: noindex, nofollow` — unchanged by this redesign; re-verify the live response
  headers after deploy. The live URL `/demos/the-arm-salon/` 308-redirects to the canonical
  `/demos/the-arm-salon`.

## Before this becomes the salon's live site

See `DEMO_CONTENT_NOTES.md` §7–8: confirm phone(s) (incl. 9844202523), exact address and name spelling,
current services + full rate card, women's/girls' services, walk-in vs booking policy, hours/festival
hours, socials/logo/email, permission for the guest review photos and originals for all photos.
This folder is a demo: don't point the salon's domain at it until those are answered and the page is
de-concepted (remove `noindex`, demo credit line, concept wording and the “checked 29 Dec 2026”
snapshots).
