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

- `index.html` — the whole page: markup, CSS and JS inline (single file, no build step, ~104 KB).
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
   Trekking guides.
4. Story “Same shop. Same chowk. Since 1999.” — the old daytime storefront photo (`sign-old`,
   showing the original “Baba Trekking Shop and Motorbike Rental” sign), the old sign's own words as
   a pull quote, and four stats (1999 · 5.0★ · 95 reviews · open 7 days).
5. Services — five cards: 01 Buy trekking gear (`svc-buy`, `svc-wall`), 02 Rent trekking gear
   (`svc-rent`, `svc-packs`), 03 Outdoor equipment (`svc-outdoor`, `svc-boots`), 04 Buy, sell &
   exchange (type card), 05 Trekking guide (type card), each with a prefilled WhatsApp link.
6. Bike rental — dedicated navy section: motorbikes & scooters, rates & availability, pick-up at the
   shop, WhatsApp “Check bike availability” + call buttons, and `bike-shop.webp` showing the shop's
   “BIKE FOR RENT” and “SCOOTER RENT” signs.
7. Reviews — 5.0 from 95 Google reviews, the 10 Google topic chips, three verbatim five-star reviews
   (K.P Entertainment, Vinay Rampariya, Fenil Patel), link to the Google listing.
8. Gallery — nine photos in a 4-column grid (shop 6, trail 3; the first spans two columns) + a
   “Gear up. Ride out.” CTA tile; native `<dialog id="lightbox">` with counter, category, title,
   prev/next, ← → / Esc keys, backdrop close, touch swipe and focus restore.
9. Visit — address, hours, both signboard phone numbers, WhatsApp link, “Get directions” + “Call the
   shop”, OpenStreetMap embed with a “Lakeside-6 · Hallanchowk” chip, “Open in Google Maps”.
10. FAQ — six `<details name="faq">` items (sell vs rent, bike/scooter rental, rental cost, guide
    hire, buying/exchanging used gear, location & hours).
11. Closing navy CTA band — “Gear up. Ride out.” + WhatsApp / Call buttons + rating/hours trust line.
12. Footer — brand, explore links, services, visit details, snapshot date, concept-demo credit line.
13. Sticky mobile action bar (Call / WhatsApp) at ≤860 px, hidden while a dialog is open.

## Behaviour notes

- **No scroll-reveal fades, no autoplay, no carousels that move on their own.** Motion = one-time hero
  entrance, hover/focus micro-interactions and dialog transitions. `prefers-reduced-motion: reduce`
  disables the entrance, smooth scrolling and transitions.
- Dialogs (`#nav-menu`, `#lightbox`) use native `<dialog>.showModal()`; they lock background scroll
  via `html.dialog-open`, close on Esc/backdrop, trap focus natively and return focus to the opener.
- Gallery tiles are plain buttons; each stores `data-title`/`data-cat` and uses its `<img alt>` for
  the lightbox.
- Every `wa.me` link (15) points to `9779817184056` with a context-specific prefilled message; every
  `tel:` link (9) uses one of the two numbers printed on the shop's signboard
  (`+9779817184056`, `+9779846030234`). The old sign's third number (9825104180) is **not** on the
  page — see `DEMO_CONTENT_NOTES.md` §3. No phone number is typed by hand in JS.
- With JavaScript disabled the page stays readable: `<html class="no-js">` keeps the hero entrance
  styles off, content is never hidden by CSS, and the first FAQ stays open. With JS on, an inline
  `<head>` script switches to `js` and the bottom script adds `is-loaded` on the first animation frame
  to run the one-time hero entrance. The main WhatsApp and call links never depend on JS.
- `<head>`: `noindex, nofollow, noarchive` (plus `googlebot`), canonical to `/demos/baba-trekking`,
  description, Open Graph + Twitter tags with `img/og-cover.jpg`, theme colour, Google Fonts preconnect
  (Archivo Black + Barlow Condensed + Barlow), hero preload, JSON-LD
  `["SportingGoodsStore","LocalBusiness"]` (address, geo, opening hours, founding date, rating
  5.0/95, six `Offer` items with **no prices**) — only researched facts.

## QA snapshot (31 Dec 2026)

Run against the local static preview, the Porfolio production server (`next start`, port 3100) and
the live Vercel URL (`leadgen/.venv/bin/python leadgen/research/baba/qa/...`):

- `test_interactions.py` — **60 checks pass**: 15 WhatsApp links (verified number + prefilled text,
  no raw `&amp;`), 9 `tel:` links (only the two signboard numbers), 4 external links
  `target="_blank" rel="noopener noreferrer"`, no link to the old third number, every `#anchor`
  resolves, no duplicate IDs, noindex, single `h1`, alt text on all content images, all images local
  to `/demos/baba-trekking/img/`, five signboard tiles, JSON-LD (rating 5.0/95, phone, 1999, six
  offers, no price data), no currency amounts on the page, desktop hero fits 1440×900 with the
  recreated signboard and doorway fully visible, all images load, header scroll/active nav, lightbox
  (open, 01/09, ArrowRight, next, prev wrap 9/9, Esc, focus restore, backdrop close, focus back on
  second tile), FAQ sibling close (6 questions), mobile 390×844 (sticky bar, menu button, CTA above
  the fold, signboard in first screen, no horizontal overflow, menu dialog open/scroll lock/mobile
  bar hidden/link closes + scrolls/Esc/focus restore, lightbox swipe + close), no-JS fallback,
  console and network clean on desktop and mobile (headless Chromium GL driver notices excluded).
- `audit_overflow.py` — zero horizontal overflow at 320, 360, 390, 414, 768, 1024, 1280, 1440 px.
- `shots_review.py` — section screenshots reviewed at 1440, 1024, 768, 390 and 320 px.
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
