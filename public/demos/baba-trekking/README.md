# Baba Trekking Shop and Bike Rental — concept demo

Self-contained one-page concept site for **Baba Trekking Shop and Bike Rental**
(old sign: “Baba Trekking Shop and Motorbike Rental”), Lakeside-6, Hallanchowk, Pokhara.
Prepared by SajiloWeb as a free demo for the shop after the owner replied **“Ok”** to the
first-touch WhatsApp message (31 Dec 2026, 09:50) and the demo was promised within **24–48 hours**
(09:51).

**Demo URL:** https://sajiloweb.vercel.app/demos/baba-trekking
(the canonical URL; `/demos/baba-trekking/` redirects to it, same as the other demos)
**Source of truth:** this folder (`baba-trekking/`). It is copied verbatim to `Porfolio/public/demos/baba-trekking/`.
It is a **concept demo, not the shop's official site** — `noindex, nofollow, noarchive`, credited
“Website concept by SajiloWeb. Demonstration only.”, and not linked from the main SajiloWeb pages.

## The hero is a virtual signboard

The main signboard photo on Google Maps is blurry and the sign is partly washed out, so it is **not**
used as the hero. Instead the hero re-creates the shopfront in HTML/CSS/SVG on the right of the first
screen:

- a glowing blue signboard with the real sign's wording — **SINCE 1999 · BABA · TREKKING SHOP ·
  TREKKING GEAR | BIKE RENTAL | OUTDOOR EQUIPMENT**, the two signboard phone numbers
  (981-7184056, 9846030234), a redrawn mountain-and-trekker mark, and **five photo tiles** made from
  the shop's own Google photos (echoing the five tiles on the real sign);
- beneath it, a real crop of the lit shop doorway from the shop's main Google photo
  (`hero-door.webp`).

The signboard scales with CSS container queries (`cqw`), so the same scene holds together from 320 px
to 1440 px. It is explicitly labelled in the markup as a *recreated* signboard and in the footer as a
concept demo.

## Preview locally

- Standalone: asset paths are root-absolute (`/demos/baba-trekking/img/...`), so serve a folder that
  contains `demos/baba-trekking/` and open `/demos/baba-trekking/`. `file://` will not work.
  For example, from `Porfolio/public/` run `python3 -m http.server 8123` and open
  `http://127.0.0.1:8123/demos/baba-trekking/`.
- In the portfolio: `cd Porfolio && npm run dev`, open `http://localhost:3000/demos/baba-trekking/`.

## Files

- `index.html` — the whole page: markup, CSS and JS inline (single file, no build step, ~136 KB).
- `img/` — 19 WebP crops made from **all 15** public Google photos, `og-cover.jpg` (1200×630) and
  `favicon.svg` (drawn for this demo); ~1.95 MB in total.
  - Preloaded: `hero-door.webp` (the only LCP image). Everything else lazy-loads
    (`loading="lazy" decoding="async"`).
  - Every file is referenced; nothing unused ships.
- `DEMO_CONTENT_NOTES.md` — provenance for every fact, photo and review, what was deliberately left
  out, and the owner questions to close before this could become a live site.

Build sources live outside this folder, under `leadgen/research/baba/`:

- `demo_src/` — editable parts (`baba_head.html`, `baba_body1..3.html`, `baba_css1..3.css`,
  `baba_script.js`); `build_demo_page.py` assembles them into `index.html` and URL-encodes the
  prefilled WhatsApp texts (`@@WA:…@@` → `https://wa.me/9779817184056?text=…`).
- `build_demo_images.py` — originals from `photos_gmaps/` → `img/*.webp` + `favicon.svg`.
- `build_og_cover.py` — renders `img/og-cover.jpg` from `hero-door.webp` and the recreated brand type
  (headless Chromium).
- `qa/` — Playwright scripts (`test_interactions.py`, `audit_overflow.py`, `shots_review.py`).

**Do not hand-edit `index.html`** — edit `demo_src/` and rebuild:

```bash
python3 leadgen/research/baba/build_demo_page.py
# only when image sources change:
python3 leadgen/research/baba/build_demo_images.py
leadgen/.venv/bin/python leadgen/research/baba/build_og_cover.py
```

## Page sections (top → bottom)

1. Top strip (5.0 on Google · 95 reviews; open daily 8:00 AM – 9:30 PM; Lakeside-6, Hallanchowk —
   items progressively hidden on small screens) + sticky navy header (recreated logo lockup + shop
   name, desktop nav Services / Bike rental / Reviews / Gallery / Visit / FAQ, “WhatsApp us” button,
   mobile “Menu” button → `<dialog id="nav-menu">`).
2. Hero — “Trekking gear & bike rental since 1999”, 5.0★ / 95 reviews, WhatsApp + “See gear & bikes”
   buttons, hours / location / buy-rent-exchange facts, and the **recreated signboard** with doorway
   photo (`hero-door`). One-time entrance animation.
3. Yellow ticker — Trekking gear · Bike rental · Outdoor equipment · Buy · Rent · Sell · Exchange ·
   Trekking guides. A seamless scrolling marquee with a pause/play button at the right edge.
4. Story “Same shop. Same chowk. Since 1999.” — the old daytime storefront photo (`sign-old`,
   showing the original “Baba Trekking Shop and Motorbike Rental” sign), the old sign's own words as
   a pull quote, and four animated stats (1999 · 5.0★ · 95 reviews · open 7 days).
5. Services — five cards: 01 Buy trekking gear (`svc-buy`, `svc-wall`), 02 Rent trekking gear
   (`svc-rent`, `svc-packs`), 03 Outdoor equipment (`svc-outdoor`, `svc-boots`), 04 Buy, sell &
   exchange (type card), 05 Trekking guide (type card), each with a prefilled WhatsApp link. On
   desktop (≥1024 px wide and ≥640 px tall) they sit in a sticky horizontal rail that slides sideways
   as the page scrolls; on smaller screens it is a swipe rail with scroll-snap. Counter, arrows,
   progress bar and hint are shared by both modes.
6. Bike rental — dedicated navy section: motorbikes & scooters, rates & availability, pick-up at the
   shop, WhatsApp “Check bike availability” + call buttons, and `bike-shop.webp` showing the shop's
   “BIKE FOR RENT” and “SCOOTER RENT” signs (photo drifts slowly inside its frame on scroll).
7. Reviews — 5.0 from 95 Google reviews, the 10 Google topic chips, three verbatim five-star reviews
   (K.P Entertainment, Vinay Rampariya, Fenil Patel), link to the Google listing.
8. Gallery — nine photos (shop 6, trail 3) + a “Gear up. Ride out.” CTA tile in a horizontal
   filmstrip on every screen size with scroll-snap, counter (`01 / 09`), prev/next arrows, progress
   bar, touch swipe and mouse drag-to-scroll. Tapping/clicking a photo opens the native
   `<dialog id="lightbox">` with counter, category, title, prev/next, ← → / Esc keys, backdrop close,
   touch swipe and focus restore.
9. Visit — address, hours, both signboard phone numbers, WhatsApp link, “Get directions” + “Call the
   shop”, OpenStreetMap embed with a “Lakeside-6 · Hallanchowk” chip, “Open in Google Maps”.
10. FAQ — six `<details name="faq">` items (sell vs rent, bike/scooter rental, rental cost, guide
    hire, buying/exchanging used gear, location & hours).
11. Closing navy CTA band — “Gear up. Ride out.” + WhatsApp / Call buttons + rating/hours trust line.
12. Footer — brand, explore links, services, visit details, snapshot date, concept-demo credit line.
13. Sticky mobile action bar (Call / WhatsApp) at ≤860 px, hidden while a dialog is open.

## Behaviour notes

The first version was deliberately static; a **motion pass** then added scroll-driven animation
without changing the copy, facts, prices-free wording or any WhatsApp / call link.

- **Hero:** one-time entrance on load (the 7-word title rises word by word, then copy, buttons and the
  signboard scene), plus a slow upward drift of the hero scene as the page scrolls away.
- **Scroll progress:** a 3 px yellow bar along the bottom edge of the sticky header fills from 0 to
  full page width as the page scrolls.
- **Ticker:** the yellow strip between hero and story is a seamless marquee — 16 items repeated once,
  42 s linear loop — with a 44 px pause/play button (44 px touch target, `aria-pressed`) at the right
  edge. Hidden without JS and under reduced motion.
- **Reveals + split headings:** 60 blocks (section intros, service cards, photos, review cards, info
  rows, FAQ items, CTA blocks) fade/rise/slide/pop in once as they enter the viewport (staggered rows
  use a per-item delay). All nine section headings are split into masked words at runtime: the hero
  `h1` animates on load, the other eight when scrolled into view. The text stays real text in the
  DOM (screen readers and search engines see the original heading).
- **Stat counters:** the four story stats count up over 1.5 s when the row enters view (1999 from
  1900, 5.0, 95, 7) and always land on the authored text.
- **Parallax:** the old-storefront photo and the bike-section photo drift a few pixels inside their
  frames while scrolling (scale 1.09 so no frame edges show).
- **Services rail:** at ≥1024 px wide and ≥640 px tall the section becomes a tall scroll track with a
  sticky 100 svh stage: the intro column and the cards stay pinned under the header while scrolling
  down slides the five cards sideways (card 03 at the midpoint, 05 at the end) with a subtle depth
  step on the active card. Count `01 / 05`, prev/next arrows, a progress bar and the hint sit in the
  intro column; focusing a link in an off-screen card, or following a `#svc-…` anchor, scrolls the
  rail to that card. Below that size, under reduced motion or without JS, it is a native swipe rail
  with scroll-snap and the same counter/arrows (arrows need JS).
- **Gallery filmstrip:** the nine photos + CTA tile scroll horizontally in one row at every screen
  size (proximity scroll-snap), with counter `01 / 09`, prev/next arrows, progress bar, touch swipe
  and mouse drag-to-scroll. A drag does not open the lightbox; a click does. Native trackpad/touch
  scrolling is untouched.
- **Not automatic:** apart from the ticker marquee nothing moves on its own; reveals, counters and
  rail travel are driven by scroll position or interaction and run once.
- **Fallbacks:** hidden pre-reveal states exist only under `html.js`; everything is visible and static
  by default. A top-level `error` listener removes `html.js` if the script fails, and without
  `IntersectionObserver` everything is revealed immediately. `prefers-reduced-motion: reduce` turns
  off the entrance, reveals, split-word moves, counters (final values shown at once), parallax,
  ticker animation and its pause button, and the pinned services rail (no card transforms, native
  rail); smooth scrolling and transitions are disabled too. Without JavaScript the page is static and
  fully readable: rails stay native horizontal scrollers, the ticker is static, the pause button and
  rail controls (counters, arrows, bars) are hidden, and the first FAQ stays open. The main WhatsApp
  and call links never depend on JS.
- Dialogs (`#nav-menu`, `#lightbox`) use native `<dialog>.showModal()`; they lock background scroll
  via `html.dialog-open`, close on Esc/backdrop, trap focus natively and return focus to the opener.
- Gallery slides are plain buttons; each stores `data-title`/`data-cat` and uses its `<img alt>` for
  the lightbox.
- Every `wa.me` link (15) points to `9779817184056` with a context-specific prefilled message; every
  `tel:` link (9) uses one of the two numbers printed on the shop's signboard
  (`+9779817184056`, `+9779846030234`). The old sign's third number (9825104180) is **not** on the
  page — see `DEMO_CONTENT_NOTES.md` §3. No phone number is typed by hand in JS.
- With JS on, an inline `<head>` script switches `<html>` to `js` and the bottom script adds
  `is-loaded` on the second animation frame to run the one-time hero entrance.
- `<head>`: `noindex, nofollow, noarchive` (plus `googlebot`), canonical to `/demos/baba-trekking`,
  description, Open Graph + Twitter tags with `img/og-cover.jpg`, theme colour, Google Fonts preconnect
  (Archivo Black + Barlow Condensed + Barlow), hero preload, JSON-LD
  `["SportingGoodsStore","LocalBusiness"]` (address, geo, opening hours, founding date, rating
  5.0/95, six `Offer` items with **no prices**) — only researched facts.

## QA snapshot (31 Dec 2026)

Run against the local static preview, the Porfolio production server (`next start`, port 3100) and
the live Vercel URL (`leadgen/.venv/bin/python leadgen/research/baba/qa/...`):

- `test_interactions.py` — **102 checks pass**: 15 WhatsApp links (verified number + prefilled text,
  no raw `&amp;`), 9 `tel:` links (only the two signboard numbers), 4 external links
  `target="_blank" rel="noopener noreferrer"`, no link to the old third number, every `#anchor`
  resolves, no duplicate IDs, noindex, single `h1`, alt text on all content images, all images local
  to `/demos/baba-trekking/img/`, five signboard tiles, JSON-LD (rating 5.0/95, phone, 1999, six
  offers, no price data), no currency amounts on the page, desktop hero fits 1440×900 with the
  recreated signboard and doorway fully visible, all images load (the gallery filmstrip is swept to
  load its off-screen slides), header scroll/active nav, lightbox (open, 01/09, ArrowRight, next,
  prev wrap 9/9, Esc, focus restore, backdrop close, focus back on second tile), FAQ sibling close
  (6 questions); **motion suite at 1440×900 with animations on** — hero entrance settles, 7-word
  split `h1` + all 9 split headings keep their text, two-group 16-item ticker with 44 px pause
  button (freezes / `aria-pressed` / resumes), below-fold content starts hidden, hero drift, stat
  counters (mid-animation value + final `1999 / 5.0 / 95 / 7`), photo parallax, visit reveals,
  pinned services rail (tall track, sticky top, track travel at 0 / 50 / 100 %, counts `01 / 03 / 05`
  with `.is-current`, prev/next arrows, focusing an off-screen card scrolls the rail to it), gallery
  filmstrip (9 photos + CTA, next to `09 / 09` with next disabled, prev from the end, mouse drag
  scrolls without opening the lightbox, click still opens), all 60 reveals + 8 below-hero headings
  end visible after a full scroll, scroll progress `0 → 0.5 → 1`, no console errors; **mobile
  390×844** — sticky bar, menu button, CTA above the fold, signboard in first screen, no horizontal
  overflow, 44 px ticker pause target, menu dialog open/scroll lock/mobile bar hidden/link closes +
  scrolls/Esc/focus restore, services + gallery as native swipe rails with working arrows, lightbox
  swipe + close; **reduced motion** (1280×900) — no pinned rail, everything visible without
  scrolling, static ticker without pause button, counters final, no transforms/parallax, both rail
  arrows still work, no console errors; **no-JS** — all content visible (hero, 60 reveals, cards,
  counters), static ticker, pause button and rail controls hidden, both rails native scrollers,
  lightbox links harmless, first FAQ open; console and network clean on desktop and mobile
  (headless Chromium GL driver notices excluded).
- `audit_overflow.py` — zero horizontal overflow at 320, 360, 390, 414, 768, 1024, 1280, 1440 px.
- `shots_review.py` — section screenshots reviewed at 1440×900, 1366×768, 1280×720, 1024×768,
  1024×640 (pin threshold), 844×390, 768×1024, 390×844 and 320×568; the pinned rail is captured at
  0 / 50 / 100 % of its scroll track and the gallery at start and end.
- Map: the OSM embed frame, pin, zoom controls and attribution load once scrolled into view; the
  “Open in Google Maps” link and “Get directions” button work regardless.
- Live: `https://sajiloweb.vercel.app/demos/baba-trekking` returns 200 with
  `X-Robots-Tag: noindex, nofollow` and the `/demos/:path*` CSP (Google Fonts + OpenStreetMap frame
  allowed, self-hosted images/scripts); `/demos/baba-trekking/` 308-redirects to it and
  `img/og-cover.jpg` returns 200. The 60 interaction checks and the 8-width overflow audit pass on the
  live URL.

## Before this becomes the shop's live site

See `DEMO_CONTENT_NOTES.md` §7–8: confirm phone(s) (incl. 9825104180), exact address wording,
current owner/name, services that came from the old sign (guide hire, buy/sell/exchange), bike
rental terms (models, rates, deposit, licence), stock and brands, hours/festival hours, socials,
permission for the guest review photos and originals for all photos. This folder is a demo: don't
point the shop's domain at it until those are answered and the page is de-concepted (remove
`noindex`, demo credit line, concept wording and the “checked 31 Dec 2026” snapshots).
