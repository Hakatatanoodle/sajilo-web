# Royal Gurkha — Demo Content Notes

Assumed facts, unverified claims, photo sources, overlays, clean-original caveats, and owner questions for the Royal Gurkha demo at `royal-gurkha/index.html`.

---

## 1. Marked `data-assumed` on the page (owner must confirm before launch)

| # | Fact on the page | Where | Why it is assumed |
|---|---|---|---|
| 1 | Opening hours “Every day · 10:00 to 19:00” | `#visit` and footer `dl.hours` | No opening hours are published in any source; the owner has not answered. No `[data-open-now]` line is used and `data-assumed` stops system.js from reading them as live. |
| 2 | Limited-piece top — Rs 1,500 — “Instagram, 14 Jan 2026” | `#prices` row 1 | Reel overlay “LIMITED PIECE AVAILABLE 🔥 1500/- ONLY” over a white tee and a grey fleece; historical post; item name is neutral wording. |
| 3 | Terrex pant — Rs 1,000 — “Instagram, 28 Feb 2026” | `#prices` row 2 | Reel overlay “Terrex pant at Rs:- 1000 only”; reel also shows “06 days left”; historical post. |
| 4 | Jeans, offer price — Rs 2,050 — “Facebook reel, date not shown” | `#prices` row 3 | FB reel overlay reads “Offer Price:-2050/-”; reel date not exposed. |
| 5 | ANTA track top — Rs 9,999 MRP — “Fresh Drop · TikTok, 28 Dec 2026” | `#prices` row 4 | Overlay “MRP price:- 9999/-” under “Fresh Drop / Immortal Pact”; MRP = marked retail price, not a selling price. |
| 6 | New Year pants — 30–50% off — “TikTok, 30 Dec 2026” | `#prices` row 5 | Poster “30%–50% OFF on Selected Pants · Limited Time Only”; expiry unstated. |
| 7 | New Year sale — 35–50% off — “TikTok, 31 Dec 2026” | `#prices` row 6 | Poster “NEW YEAR SALE 35% TO 50% OFF · LIMITED TIME OFFER”; caption says offer on pants; expiry unstated. |
| 8 | Opening hours “Every day · 10:00 to 19:00” (footer duplicate) | Footer `dl.hours` | Same assumption as #1. |

All seven distinct facts are `[data-assumed]` elements; the gate lists them as the assumed-facts WARN for the report. The offer head line (“Prices from the shop’s posts… Each row gives the post and its date.”) and the per-row small lines keep them from reading as current prices.

---

## 2. Verified facts used (with source)

| Fact | Value | Source |
|---|---|---|
| Name | “Royal Gurkha” (signboard ROYAL–GURKHA · BRANDED CLOTHING HUB; Google listing “Royal Gurkha Branded Clothing Hub”) | Signboard, Google listing |
| Short name | “Royal Gurkha” | Displayed on the page |
| Address | “Sahid Umesh Marg, Ghorahi-15, Dang” | Signboard, Facebook, Instagram, TikTok banner, TikTok/IG map sticker |
| Phone / WhatsApp | `980-8232113` → `https://wa.me/9779808232113`, `tel:+9779808232113` | Google Maps, signboard, Facebook, Instagram, TikTok bio |
| Delivery | “Across Nepal, arranged on WhatsApp” | TikTok delivery post (17 Dec 2026); terms not stated, not claimed |
| Landmark | “Below the Jyoti Bikash Bank sign” | Storefront photos, Dec 2026 IG/FB stories, 30 Dec 2026 poster |
| Assortment | Branded jackets, jeans, sneakers and bags | Products photographed in research |

Not printed on the page: no brand list, no “authorised dealer” claim, no years in business, no review count, no social profile URLs, no Google rating 4.9★/51 (true but not printed — a place page may not print a rating unless the brief gives it for that use).

---

## 3. Left off the page on purpose

| Item | Why |
|---|---|
| “Non printed 2250 / printed 2400” (TikTok 31 Dec 2026) | Caption names no product; research notes conflict; not tied to an item |
| 1st Anniversary offer, Mega Sale 20% | Amounts unreadable / status unknown |
| Giveaway (Mar 2026) | Ended |
| Second phone `984-9233359` | Role unconfirmed |
| “Powered by Amit Fancy, Birgunj” | Partner credit on one poster; not part of the shop’s own lockup; not featured |
| Social profile links | Handles known but URLs not confirmed; no `sameAs` in JSON-LD |
| Canonical URL | Domain unknown; line stays commented in `<head>` |
| JSON-LD `openingHours`, `geo`, `telephone`, `aggregateRating` | Hours assumed; coordinates and phone would trip the address pack for no gain on a noindex demo; rating is not shown |

---

## 4. Questions for the owner (before launch)

1. Confirm opening hours (days + times) and whether the second number `984-9233359` is for calls/WhatsApp.
2. Which prices and offers are live today? End date of the New Year pants sale; confirm Terrex Rs 1,000, jeans Rs 2,050, limited-piece Rs 1,500, ANTA Fresh Drop MRP, and the printed/non-printed 2,250/2,400 caption.
3. Full price list / typical starting prices the shop is happy to publish; delivery charge, COD and payment options.
4. Opening date (the Dec 2025 “1st Anniversary” board suggests a 2025 opening?) — for a possible “since” line.
5. Which brands the shop is an authorised dealer for (Joma, ANTA, 361°, ERKE, Kint, etc.) and which are house labels.
6. Original logo files, high-resolution photographs without reel text overlays, and confirmed social URLs.

---

## 5. Photographs (all the client’s own)

15 slots, 27 WebP files in `royal-gurkha/img/`. Source library: `leadgen/research/royal_gurkha/photos_final/` (51 candidates, `INDEX.md`, `CREDITS.md`, `manifest.json`).

| Slot | File(s) | Source | Alt text | Notes |
|---|---|---|---|---|
| Hero | `storefront-night-1440.webp` / `-720.webp` | `01_storefront/storefront_night_full.jpg` | Royal Gurkha storefront at night | `fetchpriority="high"`, `data-phone-fill` |
| Visit | `storefront-sign-1080.webp` / `-540.webp` | `01_storefront/storefront_night_sign_closeup.jpg` | Closer view of signboard | 1:1 at ≥1024; 4:3 below |
| Offer tall | `jacket-sherpa-1080.webp` / `-540.webp` | `03_tiktok/tt10_sherpa_lined_jacket_tryon.jpg` | Olive sherpa-lined jacket | `picture-develops` moment host; `crossorigin="anonymous"` |
| Offer small | `boot-608.webp` / `-304.webp` | `05_facebook/fb11_brown_boot_closeup.jpg` | Brown lace-up ankle boot | No legend text in square crop |
| Wall ×8 | `wall-*-608.webp` / `-304.webp` | `05_facebook/` | As on each image | 8 square cells |
| Nav panels ×3 | `panel-*-608.webp` | `05_facebook/` | Jackets / Bags / Tees | Panel only; hidden on phone sheet |

**Rights caveat:** Every photograph is from the shop’s own public Google Maps listing, Facebook page, TikTok and Instagram. SajiloWeb has no written licence — the owner’s WhatsApp go-ahead is the permission. Several source frames show the owner/staff and carry TikTok/Facebook UI or reel text; the demo crops them clean, but clean high-resolution originals should replace them at launch. The tall sherpa frame and the ANTA box frame show third-party product marks — shown as stock in the shop, not as sponsorship.

---

## 6. Layout notes

- Offer `#prices` at ≥1024: 12-col grid; groups A (cols 1–3) and B (cols 4–6), tall photo (cols 7–10), small boot (cols 11–12 when screen tall enough). At 1024–1279: 4-col split per group.
- Wall `#shop` at ≥1024: 4×2 square cells, 2px gap. At 640–1023: 2×4 cells at 7:8. At ≤639: 2×4 at 3:5.
- Moment `picture-develops`: film look 1.6s once on enter on the tall sherpa-jacket photograph.
- Close word: `ROYAL GURKHA` fitted across the wrap via container-query type sizing.
- Phone head-side: note + link share one line (nowrap), so the link stays clear of the fixed action bar.
- No text on photographs; linked photos zoom 1.03 on hover.

---

## 7. Waivers (in `.taste-skill/waivers.json`)

| Check | Target | Reason |
|---|---|---|
| `phone-number` | `header.nav > div.wrap.nav__bar > div.nav__actions > a.btn.btn--primary` | WhatsApp order number is the shop’s primary contact per the design brief |
| `map-link` | `div.visit.visit--card > div.visit__cols:nth-of-type(2) > div.visit__col.stack-4:nth-of-type(1) > a.link` | Search names the street and town as published on the shop’s own listings |

2 of 5 allowed waivers used. Both listed here.

---

## 8. Canonical placeholder

```
<!-- canonical: add <link rel="canonical"> here once the shop's domain is confirmed -->
```

No canonical URL yet — the shop’s domain is unknown. Add it before launch.

---
