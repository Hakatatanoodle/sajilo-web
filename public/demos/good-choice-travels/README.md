# Good Choice Travels & Tours — Janakpur (concept demo)

Free concept showcase site for **Good Choice Travels & Tours Pvt. Ltd. (Janakpur)**, built by SajiloWeb outreach.

**Live at:** [https://sajiloweb.vercel.app/demos/good-choice-travels/](https://sajiloweb.vercel.app/demos/good-choice-travels/)

## Overview

A responsive, static HTML/CSS/JS site showcasing Good Choice's services as a travel desk in Janakpur Dham, built from a verified design brief (`leadgen/research/good_choice_design.md`) and research doc (`good_choice_research.md`). The design uses a "marigold and peacock blue" palette (navy, cream, marigold, gingered detail) with Fraunces + Mukta typography, hero boarding-pass rotator, pinned yatra/reviews chapters, and client-side WhatsApp composer.

**Implemented sections:**
- Hero (Janaki Mandir daytime frontal photo by Abhishek Dutta / Wikimedia Commons, CC BY-SA 3.0; rating, H1, boarding-pass ticket, 6-route rotator, scroll cue)
- Intro (eyebrow, mithila strip, arch‑top image, stats, why travellers)
- Departures ticker (A/B rows, drift on enter)
- Services (icon‑fallback ticket‑stub cards with pre‑filled wa.me, native scroll snap rail + nav buttons)
- Yatra chapter (pinned cards at 13%/37%/63%/87% with 2400‑px stage, 12% yatra step; pill captions)
- Yatra route (vertical timeline in 899px mobile, horizontal mask + 5 stops)
- Why (split: photo + 4 list items with number runs)
- Gallery (marquee with two identical sets, hover pause, lightbox `<dialog>`)
- Reviews chapter (pinned review cards at 11%/31%/50%/69%/89%; quotes verbatim)
- Visit (address, hours, phone/WhatsApp, client composer form, OSM iframe)
- Footer (brand, nav links, contact info, legal note)

## File structure

```
good-choice-travels/
├── index.html          (57.8 KB)
├── assets/
│   └── img/
│       ├── hero-janaki-mandir.webp      (2400×1005, 334 KB; CC BY-SA 3.0, see DEMO_CONTENT_NOTES.md)
│       ├── gallery-pilgrims.webp        (900×1110, 178 KB)
│       ├── yatra-janaki-mandir.webp     (900×1200, 118 KB)
│       ├── yatra-dhanush-sagar.webp     (900×1200, 120 KB)
│       ├── yatra-night-lights.webp      (900×1200,  66 KB)
│       ├── yatra-pashupatinath.webp     (900×1200, 164 KB)
│       ├── why-boudhanath.webp          (1000×1250, 271 KB)
│       ├── gallery-bridge.webp          (900×900, 248 KB)
│       ├── gallery-hilltop.webp         (900×900, 135 KB)
│       ├── gallery-valley.webp          (900×900,  46 KB)
│       ├── og-cover.jpg                 (1200×630, 125 KB)
│       └── favicon.svg                  (brand icon)
│   ├── site.css               (45.1 KB)
│   └── site.js                (24.8 KB)
├── README.md
└── DEMO_CONTENT_NOTES.md
```

## Tech stack

- **HTML5** — single file per brief, inline JSON-LD, no heavy frameworks
- **CSS3** — CSS variables, explicit breakpoints (320/360/390/420/600/767/860/900/901/1024/1025+), no `@import`, no external stylesheets (Google Fonts only via link)
- **JavaScript (vanilla IIFE)** — progressive enhancement only, no globals, no `fetch`/`eval`/`console.log`, `prefers-reduced-motion` hard‑coded best‑case for all scenes, `html.no-js` fallback for every hidden markup
- **External requests** — Google Fonts (2 preconnect + 1 stylesheet), one OSM iframe; all else blocked by CSP (inline `style-src`, `script-src`, `connect-src`, `img-src`, `frame-src`, `object-src: 'self'`)
- **Images** — 10 WebP traveller UGC + pair of logos (inline SVG sprite); hero + icons; lazy loading via `loading="lazy"`; all have `alt` from matched Google Photos metadata

## Accessibility

- **Contrast** — navies, inks, blues on cream; marigold on navy only for large accents (star, WA buttons, jump links)
- **Keyboard navigation** — mobile menu (Esc/backdrop/link), carousel (arrows + rail), lightbox (backdrop, close, prev/next, arrow keys), composer (form fields), navigation links
- **Focus styles** — `focus-visible` outline const 2px `--blue` on all interactive (including `.tcard__cta`, gallery tiles, footer nav/contact links)
- **Skip link** — top left, moves to top on focus
- **Semantics** — strictly one `<h1>`, one `<header>`, one `<footer>`, one `<main>`, one nav footer; headings follow h1 → h2 → h3; eyes‑adjusted separate paragraph class; little personal variable names
- **Zones** — carousel rail `role="region" aria-label="What we book"`; lightbox `<dialog aria-label="Photo from Good Choice travellers"`
- **Presets** — `prefers-reduced-motion` forces every `data-reveal`, split, ticker, marquee, pin, ticket, carousel visible/static, no autoplay, closes drift, pins removed
- **No-JS** — all content readable without scripts (hidden classes scoped under `.js` only); ticker strip horizontal scroll; carousel rail scrollable with native buttons hidden; gallery marquee horizontal scroll; composer shows `<noscript>` notice and plain wa.me/tel links; submit button hidden by CSS

## Motion and animation

| Scene | Technology | Behaviour |
|-------|------------|------------|
| Hero H1 | Chars split + `--stagger` | Staggered reveal on load (0.15s after `.is-loaded`) |
| Hero ticket rotator | CSS keyframes + JS `setInterval` | KTM → PKR → AYJ → DXB → DOH → KUL (2800‑ms) after load (full pause hidden/pointerenter); paused under reduced + hidden tab |
| Intro arch | CSS `--arch-r` + JS `requestAnimationFrame` | Rect. radius smooths from 50vw → 420px as intro enters (700‑px view) |
| Ticker drift | Lerp pull from viewport center | 12% ease‑in, max shift limited by viewport width for ≤767px; both rows go opposite |
| Carousel (services) | Native scroll‑snap rail + `setInterval` auto‑scroll | Centered card reveal + staggered wipe (0.25s) + `will-change: transform, clip-path`; auto‑autoplay 4.5s after reveal, pause on hover/focus/pointerdown/hide/offscreen; disabled on reduced |
| Pinned chapters (yatra & reviews) | Single rAF loop, JS `transform: translate3d(0,Y,0)` | Cards float from 92vh to –135% of own height in 2400‑px stage; yatra step 0.12, reviews step 0.07; enabling only at 1024px + no reduction; teardown removes inline styles when disabled |
| Route rail | SVG mask `stroke-dashoffset` on 1‑stroke dash | Horizontal mask for desktop (line + reveal) + vertical dashed left for mobile; triggered by IntersectionObserver |
| Gallery marquee | CSS keyframes (`d‑marquee`) | Two identical sets (`padding-right: var(--gap)`), seamless loop, hover/focus pause; hide duplicate set (`aria-hidden`, `tabindex="-1"`) under reduced/no‑JS (not pinned) |
| Lightbox | `<dialog>` + JS `showModal`/`close` | Keyframe swap (opacity 0 → 1) for img, caption update; focus returns to trigger tile on close |
| Composer | JS `clip-path` sweep + IO trigger | Fields fade‑up + `echos` with `imagesera` via `calc(var(--fi,0) * 0.1s)` stagger for consume; no network, on submit builds wa.me URL with `encodeURIComponent`; popup to `window.open` and fallback to same tab if blocked |

All animations have robust noscript/reduced‑motion fallbacks. No `console.log` exists in a deployed build.

## Copy deck verbatim

The following visible copy strings are taken verbatim from the design brief (#13); typographic quotes/brackets/dashes/stars are preserved.

**Eyebrow/skull caps:**
- `Janakpur Dham · Since 2006`
- `What we book`
- `The Janakpur Dham yatra`
- `Plan your darshan`
- `Why Janakpur calls us first`
- `From our travellers' cameras`
- `Reviews`
- `Come see us at Machha Bazar Chowk.`

**Headings:**
- `EVERY JOURNEY BEGINS<br>WITH A GOOD CHOICE.`
- `JANAKPUR’S TRAVEL DESK<br>FOR NEARLY TWO DECADES.`
- `ONE DESK.<br>EVERY WAY TO GO.`
- `WHERE THE<br>RAMAYANA BEGINS.`
- `JANAKPUR DHAM,<br>STOP BY STOP.`
- `WHY JANAKPUR<br>CALLS US FIRST.`
- `GOOD CHOICES,<br>FRAME BY FRAME.`
- `RATED 4.5 BY<br>180 TRAVELLERS.`
- `WHERE WILL YOUR GOOD CHOICE TAKE YOU?`
- `COME SEE US AT<br>MACHHA BAZAR CHOWK.`
- `Tell us what you need and we will open WhatsApp with your message ready.`

**Descriptions/leads:**
Intro: `From a small office on Parikrama Sadak at Machha Bazar Chowk, Good Choice Travels & Tours has booked flights, trains, hotels and yatra for the people of Janakpur — and for the pilgrims who come here — since 2006. Led by Birendra Sah, our team is known for straight answers, fair prices and service that treats every traveller like family.`

Why section items:
1. `24‑hour support and flexible bookings`
2. `Direct contacts on yatra routes`
3. `Honest pricing, no hidden fees`
4. `Decades‑of‑experience, not a billboard`

Reviews:
- `KSB Bikash – Satisfied...`
- `Papu Kapar – Good, clean...`
- `Laxman Pajiyar – Very clear...`
- `Sudish kumar – Comfortable...`
- `Ajay Das – Best cost...`

Rates and info (from research, not displayed on site):
- `Saryu–Kamala Express (604 km, direct from Janakpurdham)`
- `There are 3 darshan options for each day of your stay`
- `Spectacular sunrise at Janakpur Dham (7:00-7:20 AM)`

## Privacy & facts

- Owner/manager: **Birendra Sah** (confirmed 2026‑12‑27 WhatsApp and business records)
- Phone: `+977 985 402 1646` (WhatsApp & mobile)
- Office landline: `041‑421146` (quoted in brief; no website/socials/email published)
- Address: Parikrama Sadak, Machha Bazar Chowk, Janakpurdham‑04 (≈0.85 km from Janaki Mandir)
- Google Map CID link: `https://maps.google.com/?cid=1385269629269692086`
- OSM embed: `https://www.openstreetmap.org/export/embed.html?bbox=85.9158%2C26.7208%2C85.9258%2C26.7260&layer=mapnik&marker=26.7233907%2C85.9208104`
- Google hours: `Open 24 hours, every day* — call ahead before visiting the office.` (owner‑confirmed)
- Reviews: 4.9★ / 180 reviews (173 five‑star) on Google Maps (logged‑out snapshot 2026‑12‑27)

Google Photos traveller UGC were used as brand‑approved stand‑ins (see `DEMO_CONTENT_NOTES.md`). No other 
proprietary data, internal pricing, or client lists are exposed.

## QC checklist (summary — for developer review)

**Images & assets**
- ✓ 10 WebP inline (hero, yatra‑×3, why, gallery‑×3, og‑cover) — lazy loaded; no broken links
- ✓ Inline SVG sprite (`gc-roundel`, `mithila-strip`, icon set 10) — all aria‑hidden
- ✓ Favicon SVG, OG cover (1200×630) present

**Links & forms**
- ✓ Every wa.me href is from the brief’s `text=` set (general + 7 service variants), has `target="_blank" rel="noopener noreferrer"`
- ✓ Tel links (`+9854021646`, `+977421146`) present and correct
- ✓ Google Maps and OSM iframe srcs exactly as in brief
- ✓ Composer JS builds complete wa.me URL; no `required` attributes; empty form → general template

**Accessibility**
- ✓ Headings: h1 → h2 → h3 without skips; only one h1, header, footer, main, nav
- ✓ `html.no-js` default enables all markup; only styling hidden under `.js`
- ✓ `prefers-reduced-motion` enforces visible, static states for each scene (see notes)
- ✓ Keyboard nav on menu/carousel/lightbox/composer; focus returns correctly
- ✓ Skip link visible on focus; high contrast for navigational elements

**Responsive**
- ✓ No horizontal overflow at 320/390/420/600/767/860/900/1024/1440px (verified via JS check)
- ✓ Mobile menu toggles correctly (Esc/backdrop/link), body scroll locked, focus trapped
- ✓ Ticket shown only at ≥1025px; hidden otherwise
- ✓ Pinning enabled only at ≥1024px + no preference
- ✓ Gallery marquee / ticker scrollable / scroll‑snap on mobile (no‑JS fallback)
- ✓ Touch target heights ≥44px on 390px viewport (verified via Playwright)

**Performance**
- ✓ CSS ≤48 KB (45.1 KB), JS ≤32 KB (24.8 KB) unminified
- ✓ No external `<script src>` (font only via `<link>`)
- ✓ All images have fetchpriority/luke/lazy
- ✓ No console logs, no `fetch` / `eval`, inline JSON‑LD validated

**Documentation**
- ✓ README.md (this file) with file list, tech stack, copy deck, facts, checklist
- ✓ DEMO_CONTENT_NOTES.md (see next file) documenting provenance of traveller UGC, filler icons, missing photos, open questions

## How to run locally

```bash
cd good-choice-travels
# Serve static files (e.g., Python http.server or npx serve)
python3 -m http.server
# Open http://localhost:8000
```

The site respects `prefers-reduced-motion` and works with JavaScript disabled (layouts degrade gracefully).

## Changelog

- **2026‑12‑27** — First concept release (SajiloWeb outreach). No gameplay or persistent backend.

## License

Website concept by SajiloWeb. **Demonstration only**. Not for commercial use or redistribution.
