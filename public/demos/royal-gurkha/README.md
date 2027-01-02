# Royal Gurkha Branded Clothing Hub — SajiloWeb Demo

A free concept demo page for Royal Gurkha Branded Clothing Hub (Ghorahi, Dang).

> **January 2027 redesign.** The page was rebuilt as a single self-contained file (inline CSS + JS, no template kit) in the same design language as the Senses Spa demo: dark warm palette with the Royal Gurkha red, Gloock + Instrument Sans, sticky hero window reveal, arch photos, marquee ticker, scroll-scrubbed "step inside" walkthrough, interactive price list with WhatsApp deep links, order composer, lightbox and a mobile action bar. Same photographs and the same content rules (every price tagged to its post, hours and prices marked `[data-assumed]`). The unused taste-skill kit copy was removed from `assets/` (~38 MB).

**Live:** `sajiloweb.vercel.app/demos/royal-gurkha/` (noindex)
**Demo URL (local):** `royal-gurkha/index.html`

---

## What this is

The demo promised on WhatsApp after the shop owner replied “Ehhh huss sir”. It is a single-page, noindex concept site — not a launch-ready site — built to show the SajiloWeb design system applied to a branded-clothing shop in Ghorahi, Dang, Nepal.

Every photograph on the page is the shop’s own, taken from its public Google Maps listing, Facebook page, TikTok and Instagram. Every price row is tagged to the social post where it appeared, with its date — none are presented as today’s price.

---

## Contents

| File | What it is |
|---|---|
| `index.html` | One-page demo (self-contained: inline CSS + JS): hero, About, Prices, ticker, Sherpa spotlight, Inside walkthrough, Gallery, Order, Visit, footer |
| `img/` | 27 WebP exports (the shop's own photographs, clean crops) |
| `favicon.png` / `favicon-32.png` | Icons from the shop's own kukri avatar |
| `share.jpg` | 1200×630 social card from the hero storefront |
| `assets/` | removed in the January 2027 redesign — the page no longer uses the taste-skill kit |

---

## Sections

1. **Hero** — storefront at night; h1 “Clothing, shoes and bags in Ghorahi”; lead; “Order on WhatsApp” button.
2. **Visit** — address “Sahid Umesh Marg, Ghorahi-15, Dang”; “Get directions” (OpenStreetMap search); hours (assumed); delivery and landmark rows; signboard photograph.
3. **Prices** — “Prices from the shop’s posts”: two groups (“Prices in posts” / “Marked and sale prices”), 3 rows each, each tagged to its post and date; tall sherpa-jacket photograph with the `picture-develops` film moment; small boot photograph foot-aligned.
4. **Inside** — 8 square wall photographs (shoes, quilted jacket, sweater, duffel, tracksuit, ANTA jacket, field jacket, hoodie) in a 4×2 grid.
5. **Footer (close)** — close-word “ROYAL GURKHA” across the wrap; address + directions; opening hours; legal + photo credits.

---

## Brand tokens (from `start.mjs brand`)

| Token | Value |
|---|---|
| `--p-bg` | `#f7f4ec` |
| `--p-surface` | `#eae7e0` |
| `--p-ink` | `#171615` |
| `--p-muted` | `#63615d` |
| `--p-accent` / `--p-action` | `#c81e1e` |
| `--font-display` / `--font-text` | `Instrument Sans`, system-ui, sans-serif |
| `--display-weight` | `400` |
| `--display-tracking` | `-0.02em` |

Fonts: `Instrument Sans` (`wdth,wght@75..100,400..600`) from Google Fonts, preconnected.

---

## Gate

```
node <skill>/scripts/gate.mjs index.html
```

**Result: GATE: PASS** (after round 1 of 3)

Two FAILs judged false and waived in `.taste-skill/waivers.json`:

| Check | Target | Reason |
|---|---|---|
| `phone-number` | `header.nav > div.wrap.nav__bar > div.nav__actions > a.btn.btn--primary` | WhatsApp order number is the shop’s primary contact per the design brief; `tel:` and `wa.me` links to `9779808232113` appear in nav, hero, close and phone bar |
| `map-link` | `div.visit.visit--card > … > a.link` (first of two “Get directions” links) | Search names the street and town as published on the shop’s own listings; the second “Get directions” link shares the same search |

Waiver reasons are each ≥12 characters; only 2 of 5 allowed waivers used. Both are listed in `DEMO_CONTENT_NOTES.md`.

The gate’s WARNs (scroll-reveal, section-gaps, photo-set, nav-labels, nav-current, action-repeat, assumed ×8, proximity) are listed but do not block. No `hero-enter` or `moment-none` WARNs — both are held as house rules and this page passes them (hero `data-enter`, `picture-develops` moment dealt).

---

## Photos in use

| Slot | File(s) | Alt text |
|---|---|---|
| Hero | `storefront-night-1440.webp` / `-720.webp` | Royal Gurkha storefront at night under the Gurkha Clothing Hub sign |
| Visit | `storefront-sign-1080.webp` / `-540.webp` | Closer view of the Royal Gurkha signboard |
| Offer tall | `jacket-sherpa-1080.webp` / `-540.webp` | Olive hooded sherpa-lined jacket held open by the shop owner |
| Offer small | `boot-608.webp` / `-304.webp` | Brown lace-up ankle boot held up on the shop floor |
| Wall ×8 | `wall-shoes`, `wall-quilted`, `wall-sweater`, `wall-duffel`, `wall-tracksuit`, `wall-anta`, `wall-field`, `wall-hoodie` (each `-608.webp` / `-304.webp`) | As alt text on each image |
| Nav panels ×3 | `panel-jackets`, `panel-bags`, `panel-tees` `-608.webp` | Jackets / Bags / Tees cards |

Source: all from the shop’s own public listings (Google Maps, Facebook, TikTok, Instagram). Full 51-photo library and credits: `leadgen/research/royal_gurkha/photos_final/`.

**Rights caveat:** SajiloWeb has no written licence for the photographs; the owner’s WhatsApp go-ahead is the permission. Several source frames carry TikTok/Facebook UI or reel text; the demo crops them clean, but high-resolution originals without overlays should replace them at launch.

---

## What is assumed (not verified by the shop)

Full list in `DEMO_CONTENT_NOTES.md`. Summary: opening hours “Every day 10:00 to 19:00”, all six price rows, and the address are marked `[data-assumed]` and must be confirmed by the owner before launch. Nothing on the page claims authorised-dealer status, a brand list, years in business, a review count, or social profile URLs.

---

## Deploy

1. Copy `royal-gurkha/` to `Porfolio/public/demos/royal-gurkha/`
2. Add `{ slug: 'royal-gurkha', label: 'Royal Gurkha', from: 'royal-gurkha' }` to `DEMOS` in `Porfolio/scripts/sync-demos.mjs`
3. Verify `Porfolio/next.config.ts` sends `noindex` on `/demos/*` (it does — the site header covers all `/demos/*` routes)

---
