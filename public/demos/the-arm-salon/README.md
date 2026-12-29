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

- `index.html` — the whole page: markup, CSS and JS inline (single file, no build step, ~101 KB).
- `img/` — 12 WebP photos (1.16 MB; all 12 reachable public Google photos, each used exactly once),
  `og-cover.jpg` (1200×630, 118 KB) and `favicon.svg` (534 B, drawn for this demo).
  - Preloaded: `hero-front.webp` (daytime storefront, the only LCP image).
  - Everything else lazy-loads (`loading="lazy" decoding="async"`).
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

**Do not hand-edit `index.html`** — edit `demo_src/` and rebuild:

```bash
leadgen/.venv/bin/python leadgen/research/arm/build_demo_page.py
# only when image sources change:
leadgen/.venv/bin/python leadgen/research/arm/build_demo_images.py
leadgen/.venv/bin/python leadgen/research/arm/build_og_cover.py
```

## Page sections (top → bottom)

1. Top strip (5.0 on Google · 139 reviews; Sun–Fri 7:30 AM–9:00 PM, Sat 7:30 AM–8:00 PM; hidden ≤860px)
   + sticky black header (logo, desktop nav Services / Menu / Gallery / Reviews / Visit / FAQ,
   “Book on WhatsApp”, mobile “Menu” button → `<dialog id="nav-menu">`).
2. Hero — “THE ARM — SALON — Men's Hair & Beauty Salon”, storybook storefront photo (`hero-front`),
   rating link, WhatsApp + “See the work” buttons, hours line, rotating 5.0 seal, service tag pills.
3. Red ticker (“Haircuts · Skin fades · Beard shave · Colour & highlights · …”) + barber-stripe divider.
4. Intro — “Clean room. Sharp cut. No fuss.” Interior photo (`interior`) and the three Google numbers
   (139 reviews · 138 five-star · 77 photos).
5. Services — four cards: 01 Haircuts & fades (`svc-cut`), 02 Colour & highlights (`svc-colour`),
   03 Wash, clean-up & facials (`svc-wash`), 04 Beard shave & barbering (type-only ink card), each
   with a prefilled WhatsApp deep link.
6. The wall menu — the framed price board photo (`menu-wall`) beside all **13 services** transcribed
   into two groups (Hair; Shave, skin & head). No prices: rates live on the board and are asked on WhatsApp.
7. Gallery — six real photos (`g-fade`, `g-mirror`, `g-towel`, `g-cut`, `g-chairs`, `g-night`) in a
   six-tile grid + red “Your chair is next” CTA tile; native `<dialog id="lightbox">` with counter,
   title, prev/next, ← → / Esc keys, backdrop close, touch swipe and focus restore.
8. Reviews — Google 5.0 from 139 reviews, 5★→1★ histogram (138 / 1 / 0 / 0 / 0), topic chips
   (Haircut 17, Clean environment 16, Salon 10, Friendly owner 3, Fade 2, Behaviour 2), five verbatim
   Google reviews in a manual, no-autoplay slider (`#review-carousel`, dots, counter, live region).
9. Visit — address, hours, phone/WhatsApp links, “Get directions” + “Call the salon”, OpenStreetMap
   embed with a “Shitalmahal Chowk · Hetauda-4” chip, “Open in Google Maps”.
10. FAQ — five `<details name="faq">` items (booking, price, women's/girls' services, hours, location).
11. Closing red CTA band — “Sharper cut. Same you.” + WhatsApp / Call buttons.
12. Footer — brand, explore links, services, visit details, snapshot date, concept-demo credit line.
13. Sticky mobile action bar (Call / WhatsApp) below 860px, hidden while a dialog is open.

## Behaviour notes

- **No scroll-reveal fades, no autoplay, no carousels that move on their own.** Motion = one-time hero
  entrance, the seal's slow rotation (26 s), hover/focus micro-interactions and dialog transitions.
  `prefers-reduced-motion: reduce` disables the entrance, rotation, smooth scrolling and transitions.
- Dialogs (`#nav-menu`, `#lightbox`) use native `<dialog>.showModal()`; they lock background scroll via
  `html.dialog-open`, close on Esc/backdrop, trap focus natively and return focus to the opener.
- Gallery tiles are plain buttons (no filters); each stores `data-title`/`data-cat`/`data-alt` so the
  lightbox can announce the photo, and the six thumbnails stay the single source of truth.
- The review slider uses real buttons with `aria-label`, `aria-current` on the active dot, and a
  visually hidden `role="status"` live region (“Review 4 of 5: Parbej Ansari”). Arrow keys work while
  focus is inside the slider region; it never advances by itself.
- Every `wa.me` link (15) points to `9779806877833` with a context-specific prefilled message; every
  `tel:` link (6) is `tel:+9779806877833`. No phone number is typed by hand in JS.
  The signboard's second number (9844202523) is **not** on the page — see `DEMO_CONTENT_NOTES.md` §3.
- With JavaScript disabled the page stays readable: `<html class="no-js">` keeps the hero entrance
  styles off, content is never hidden by CSS, the first FAQ stays open, and the gallery renders as
  plain photo tiles (no lightbox). With JS on, an inline `<head>` script switches to `js` and the
  bottom script adds `is-loaded` on the first animation frame to run the one-time hero entrance.
  The main WhatsApp and call links never depend on JS.
- `<head>`: `noindex, nofollow, noarchive` (plus `googlebot`), canonical to `/demos/the-arm-salon`,
  description, Open Graph + Twitter tags with `img/og-cover.jpg`, theme colour, Google Fonts preconnect
  (Anton + Archivo), hero preload, JSON-LD `["HairSalon","BarberShop"]` (address, geo, opening hours,
  rating 5.0/139, 13 `Offer` items with **no prices**) — only researched facts.

## QA snapshot (29 Dec 2026)

Run against the local static preview (`leadgen/.venv/bin/python leadgen/research/arm/qa/...`),
the Porfolio production server (`next start`) and the live Vercel URL:

- `test_interactions.py` — **64 checks pass** on the local static preview, the Porfolio production
  server and the live URL: 15 WhatsApp links (verified
  number + prefilled text, no raw `&amp;`), 6 `tel:` links, 5 external links `target="_blank"
  rel="noopener noreferrer"`, no link to the second number, every `#anchor` resolves, no duplicate IDs,
  noindex, single `h1`, alt text on all content images, 12 photos each used once and only from
  `/demos/the-arm-salon/img/`, JSON-LD (13 offers, 5.0/139, phone, no price data), 13 wall-menu rows
  and no currency amounts on the page, desktop + mobile first screen (hero CTA and photo above the
  fold), all images load, header scroll/active nav, lightbox (open, count, ArrowRight, next, prev
  wrap, Esc, focus restore, backdrop close), review slider (next, single visible slide, dot jump,
  live region, keyboard ArrowRight, prev, wrap, no autoplay), FAQ sibling close, mobile sticky bar /
  menu dialog (open, scroll lock, mobile bar hidden, link closes + scrolls, Esc, focus restore),
  mobile lightbox swipe + close, no-JS hero title and first FAQ. Console and network clean on desktop
  and mobile (headless Chromium GL driver notices excluded).
- `audit_overflow.py` — zero horizontal overflow at 320, 360, 390, 414, 768, 1024, 1280, 1440 px on the
  local preview, the Porfolio production server and the live URL.
- `shots_review.py` — section screenshots reviewed at 1440, 1024, 768, 390 and 320 px.
- Map: the OSM embed frame, pin, zoom controls and attribution load; vector tiles render when the
  headless session paints them (the copy-paste “Open in Google Maps” link and “Get directions” button
  work regardless).
- Served through the portfolio (`Porfolio`), the demo receives the `/demos/:path*` CSP
  (`frame-src 'self' https://www.openstreetmap.org`, Google Fonts allowed, self-hosted images/scripts)
  and `X-Robots-Tag: noindex, nofollow`; both verified on the live response, and the live URL
  `/demos/the-arm-salon/` 308-redirects to the canonical `/demos/the-arm-salon`.

## Before this becomes the salon's live site

See `DEMO_CONTENT_NOTES.md` §7–8: confirm phone(s) (incl. 9844202523), exact address and name spelling,
current services + full rate card, women's/girls' services, walk-in vs booking policy, hours/festival
hours, socials/logo/email, permission for the guest review photos and originals for all photos.
This folder is a demo: don't point the salon's domain at it until those are answered and the page is
de-concepted (remove `noindex`, demo credit line, concept wording and the “checked 29 Dec 2026”
snapshots).
