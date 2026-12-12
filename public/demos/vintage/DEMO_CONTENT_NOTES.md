# DEMO_CONTENT_NOTES — VINTAGE DÉ HOME · BAR & GRILL

Concept restaurant demo built for Vintage Dé Home · Bar & Grill by SajiloWeb.
Route: `/demos/vintage` (served as `/demos/vintage/`)
Last content pass: 12 December 2026

This file records where every claim on the page came from, what was deliberately
left out, what was transcribed from the physical printed menu, and what the owner
still needs to confirm before this demo is treated as a live storefront.

## Source material

All business facts and menu data were taken from the supplied research bundle:

- `vintage-bar-grill/photo/` — all original restaurant photographs, including
  photographs of the printed food menu (pages 07, 12) and printed beverage menu
  (pages 08, 17).
- `vintage-bar-grill/reviews/reviews_featured.json` — five verbatim Google
  reviews with relative dates and ratings.
- `vintage-bar-grill/menu_or_products/menu.json` — third-party BiteOut reference
  only; NOT authoritative and NOT used for pricing or items.
- `vintage-bar-grill/logo/e12e3d42-a5b1-477c-8378-78d447f5da66.jpeg` — source logo.
- Exact verified business facts (see below).

## Verified facts used on the page

| Claim on the page | Source | Notes |
|---|---|---|
| Name: Vintage Dé Home · Bar & Grill | Logo + printed menus | Displayed as "VINTAGE DÉ HOME / BAR & GRILL" |
| Address: Ekantakuna Marg, Lalitpur, Bagmati Province 44700, Nepal | Verified business data | Full address as supplied |
| Phone: +977 970 001 5034 | Verified business data | Shown as clickable tel link |
| WhatsApp: https://wa.me/9779700015034 | Verified business data | Pre-filled message |
| Google Maps: https://maps.google.com/?cid=11148547519650705474 | Verified business data | CID listing |
| Coordinates: 27.6705368 N, 85.3114531 E | Verified business data | Rounded to 4 decimals in page text |
| Hours: 7:00 AM – 10:00 PM, every day | Printed menu + verified data | Printed menu states "Opening Hours: 7AM to 10PM" |
| Rating: 4.5 / 5 from 103 Google reviews | Google listing (Dec 2026) | Aggregate count captured at research date; changes over time |
| Currency: Nepali Rupees (NPR) | Printed menu | Stated on printed menu |
| Tax note: "All prices are in Nepali Rupees and include all applicable taxes." | Printed menu | Verbatim; shown on menu page |
| Managed by: NAMANTA HOSPITALITY | Footer | Shown in footer |

## Menu transcription — source and fidelity

The entire menu was transcribed from photographs of the printed food menu
(pages 07 and 12) and printed beverage menu (pages 08 and 17). Every item name,
description and price below is taken from the physical menu. Names were NOT
"corrected" to match familiar spellings.

File: `Porfolio/public/demos/vintage/assets/menu-data.js`

Modes rendered: The Kitchen (lunch & dinner), Breakfast (7 AM – 10 AM), The Bar
(cocktails, coffee & cellar). Top-level mode buttons replace showing all 17
printed categories at once; refined category pills are used within each mode.

### Items flagged as uncertain / unreadable (NOT guessed)

These were transcribed as faithfully as possible but carry a caveat because the
physical print was not fully legible at transcription time. They are shown in the
demo exactly as read, but the owner should re-check them against the menu:

| Item / field | As printed in demo | Uncertainty |
|---|---|---|
| Chicken Choila | "Classic grilled chicken tossed with Nepali served warm, an ideal pairing with drinks." | Missing word after "Nepali" (likely "spices" or similar) |
| Gurkhas & Guns 750ml | Spirits section, domestic liquor | Brand spelling unclear |
| Khumbu Kusch | Draft beer | Name spelling unclear |
| 8848 750ml | Vodka section, bottle price | Missing trailing "l" on size ("750ml" vs "750m") |
| Markers Mark | Bourbon section | Spelling as printed (official is "Maker's Mark") |
| Surya (Red/Light) | Tobacco section | Dual price "500 / 45" — unclear which is pack vs single |
| Shikhar Ice | Tobacco section | Dual price "450 / 40" — unclear which is pack vs single |

### Deliberately excluded from the menu data

- Dietary symbols / allergen tags: the printed menu uses none. The page states
  this explicitly and advises guests to ask the team.
- Halal, vegetarian, vegan or gluten-free labels: none appear on the printed
  menu; none were added.
- Any item not on the printed menu: e.g. sushi (photo 09) and fried rice (photo
  13) exist as photos but are NOT verified menu items, so they are not used as
  dish illustrations or menu entries.

### Breakfast hours

The printed food menu does not state breakfast hours. The page states "Served 7 AM – 10 AM" based on verified business data; the owner should confirm this matches actual breakfast service times.

## Reviews

Five recent Google reviews are shown **verbatim**, including original spelling,
punctuation and the 4-star review that mentions the balcony:

1. Benoit Carne — "a month ago" — 5 stars
2. kim hyunjung — "a month ago" — 5 stars
3. Kamal Dhital — "6 months ago" — 5 stars
4. Rejika Joshi — "9 months ago" — 4 stars (mentions indoor seating, balcony and meeting room)
5. chams films production — "2 weeks ago" — 5 stars

The page states these are a featured selection, not the full set of 103 reviews,
and that the 4.5 / 5 rating and 103-review count are Google's listing totals.
Dates are relative to the December 2026 research date.

## Deliberately not claimed

The demo does **not** state or imply any of the following, because none was
verified:

- Reservations, online ordering or table booking
- Delivery, takeaway or catering
- Payment methods (cash, card, QR, eSewa, Khalti, etc.)
- An established year, founding story or ownership history
- Facilities beyond what reviews support: no specific claim is made about a
  balcony, meeting room or parking as a fact — the balcony is only mentioned
  because a guest described it in a review, and the page notes guests should
  "ask the team when you book"
- Accessibility features
- Wi-Fi availability
- Live music or events schedule
- Social media follower counts or engagement
- Ingredient sourcing beyond printed descriptions
- Halal, vegetarian, vegan or gluten-free certification

## Image caveat

All photography on the site is supplied real photography of Vintage Dé Home
(dishes, drinks, table settings, atmosphere), resized and subset to WebP.

- No stock or AI-generated food imagery is used.
- The `google-maps-image.jpg` screenshot was deliberately NOT used as finished
  site imagery. A styled OpenStreetMap embed is used for the location map, with
  attribution shown ("MAP © OPENSTREETMAP CONTRIBUTORS") and a link to open in
  Google Maps.
- Photos of sushi (photo 09) and fried rice (photo 13) exist in the source
  bundle but those items are NOT on the printed menu, so they are not used to
  illustrate any menu dish.

## Owner confirmation checklist

Before this concept becomes a live storefront:

1. Re-check the uncertain menu items listed above against the printed menu.
2. Confirm current prices across the kitchen, breakfast and bar sections.
3. Confirm breakfast service hours (page states 7 AM – 10 AM).
4. Confirm whether breakfast is served all day or only mornings.
5. Confirm the balcony/meeting room/parking situation if those details are to be
   stated as fact (currently only attributed to a guest review).
6. Confirm payment methods and whether WhatsApp is monitored for table requests.
7. Confirm rights to use all supplied photos and the logo on the website.
8. Replace the demonstration footer and add real legal/privacy pages if live.

## Editing the demo

- Copy, menu data and links: `index.html` + `assets/menu-data.js`
- Visual system and responsive layout: `assets/site.css`
- Hero entrance, four-row focus, pinned journey, menu filtering, review stage,
  mobile menu, reveals, reduced motion: `assets/site.js`
- Images: `assets/img/`
- Clean route and CSP (OpenStreetMap frame-src): `Porfolio/next.config.ts`

## Status

Concept demo only. No deployment, commit or push has been made. The page is
marked `noindex, nofollow, noarchive`; `/demos/` is served with
`X-Robots-Tag: noindex, nofollow` and its own demo CSP.
