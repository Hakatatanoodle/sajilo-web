# THE ARM SALON — Demo Content Notes & Owner Questions

What this demo says, where every fact and photo came from, what was deliberately left out, and what
the owner must confirm before anything here can be used as the salon's real website.

**Status:** concept demo by SajiloWeb, built 29 December 2026. `noindex`; not linked from the
main SajiloWeb site. Live at https://sajiloweb.vercel.app/demos/the-arm-salon (`/demos/the-arm-salon/`
308-redirects to it). Every number, quote, service and claim below is traced to a public source or the
owner's own WhatsApp messages — nothing is invented. Where a fact could not be verified, the page
says so or omits it (the register in §7 lists every such place).

## 1. Source material

| Source | What it gave us |
|---|---|
| WhatsApp chat with Aneesh Xettri (`9779806877833@s.whatsapp.net`, 28 Dec 2026) | “demo first”, “15 din” backlog, ❤️ reaction to WhatsApp/AI integration; the promise that the demo would arrive 29 Dec |
| Google Maps listing “THE ARM SALON” (place ID `ChIJja3dcu1J6zkR6NQmTpcQ7bk`, 27.4240728, 85.0317687, plus code C2FJ+JP) | 5.0★ rating, 139 reviews + histogram, 5 visible reviews, topic chips, hours, category, 77-photo count, phone, address wording |
| Google Maps photo viewer (signed-out “limited view”) | 10 listing photos + 3 review photos (1 duplicate) = **12 unique photos** |
| Storefront / signboard photos (`gm_main_09`, `gm_main_05`) | “Pro. Aneesh Xettri”, “THE ARM — SALON — Men's Hair & Beauty Salon”, numbers 9806877833 / 9844202523, “Hetauda-4, Shitalmahal Chowk” |
| Wall-menu photo (`gm_main_10`, zoom crops in `leadgen/research/arm/`) | All 13 service names; **prices not legible** → none printed |
| `leadgen/research/arm_research.md` | Full research log, competitor snapshot, confidence levels |
| `leadgen/research/arm_design.md` | Authoritative design brief (copy deck, tokens, section plan, QA list) |
| `leadgen/research/arm/reviews.json`, `gmaps_raw.json`, `photos_gmaps_meta.json` | Verbatim review text, rating histogram, photo provenance |

## 2. Verified facts shown on the page

| Fact | Value on the page | Basis |
|---|---|---|
| Name | **THE ARM SALON** (signboard lockup “THE ARM / SALON”) | Google listing + signboard |
| What it is | Men's hair & beauty salon / barber shop | Google category “Barber shop”; signboard “Men's Hair & Beauty Salon” |
| Where | “Shitalmahal Chowk, Hetauda-4, Bagmati Province 44107”, “Google Maps spells it ‘Sital Mahal Chowk’ · Plus code C2FJ+JP” | Signboard spelling + Google listing — **wording to confirm** (§7) |
| Hours | Sun–Fri 7:30 AM – 9:00 PM; Sat 7:30 AM – 8:00 PM; note that festival days such as Tamu Lhosar can differ | Google listing, checked 29 Dec 2026; Google flagged Wed 30 Dec (Tamu Lhosar) “hours might differ” |
| Rating | 5.0 from 139 Google reviews — 5★ 138, 4★ 1, 3★ 0, 2★ 0, 1★ 0 — “Checked 29 Dec 2026” | Google Maps; the 4★ is shown, not hidden |
| Topic chips | Haircut 17 · Clean environment 16 · Salon 10 · Friendly owner 3 · Fade 2 · Behaviour 2 | Google review summary (29 Dec 2026); “hair salon 2” was not shown as a chip to keep the row tidy — counts may shift |
| Reviews | Five verbatim Google quotes (§6) | `reviews.json`; spelling, casing and emoji kept exactly |
| Photos on Google | “77 photos on Google” (intro stat) and 12 of them shown (§4) | Google listing count; limited view only exposed 12 unique |
| Services | All 13 wall-menu rows (§5), grouped on the page as Hair and Shave, skin & head | Wall-menu photo `gm_main_10` |
| Phone / WhatsApp | **+977 980-6877833** → `tel:+9779806877833`, `wa.me/9779806877833` | Google listing + the WhatsApp chat that replied to us — **second signboard number exists** (§3) |
| Owner | Not named on the page beyond the signboard photo; demo notes record “Pro. Aneesh Xettri” | Signboard + WhatsApp contact name — **spelling to confirm** |
| Directions | OpenStreetMap embed with pin chip, “Get directions” (Google Maps) and “Open in Google Maps” links | Coordinates above |
| Sign / landmark | “Look for the black board with the scissors above the glass front” | Storefront photos `gm_main_09`, `gm_main_05` |

Nothing else is claimed. There are **no** invented testimonials, prices, founding years, staff counts,
awards, certifications, package deals, “since 20XX” lines or booking promises. The page does **not**
say whether walk-ins or appointments are preferred (unknown) — it only asks guests to message or call.

## 3. Phone numbers — what we used and why

| Number | Where it appears publicly | In the demo? |
|---|---|---|
| **+977 980-6877833** | Google listing, signboard (first number), the WhatsApp chat that replied to us | **Yes — the only number on the page** |
| +977 984-4202523 | Signboard (second number) | **No** — listed here only until the owner says what it is for (calls? second line?) |

One number is used everywhere so calls and messages land in the inbox the owner already replies from.
Ask whether the second number should be shown (and labelled) on the live site.

## 4. Images — manifest & provenance

All photos are the salon's own publicly posted pictures on its Google Maps listing (owner-uploaded
listing photos + guest review photos), grabbed on 29 Dec 2026 in the signed-out limited view, then
converted to WebP and resized for the web. Originals are untouched under
`leadgen/research/arm/photos_gmaps/`. **No stock photos, no AI-generated imagery, no repeats across
sections** — all 12 unique reachable photos are used exactly once.

Source codes: `gm_main` = listing photo, `gm_review` = guest review photo.

| File | ID / source | Where it appears | Size (px) |
|---|---|---|---|
| `hero-front.webp` | 09 · gm_main_09 · listing | Arrive hero, daytime storefront with full signboard (also OG cover, preloaded) | 1200×1600 |
| `interior.webp` | 04 · gm_main_04 · listing | Enter — the room (chairs, backlit oval mirrors, basin) | 975×1300 |
| `svc-cut.webp` | 01 · gm_main_01 · listing | Enter mosaic — haircuts & fades (owner holding phone after a taper) | 750×1000 |
| `svc-colour.webp` | 12 · gm_review_12 · guest photo by **Yabesh Sintan** | Enter mosaic — colour & highlights (blonde-haired stylist in a “THE ARM” tee between two caped clients) | 750×1000 |
| `svc-wash.webp` | 11 · gm_review_11 · guest photo by **MOB AYUSH** | Enter mosaic — wash, clean-up & facials (hair wash at the basin) | 750×1000 |
| `menu-wall.webp` | 10 · gm_main_10 · listing | Wall menu section (framed price menu, oval mirror, product counter) | 828×1100 |
| `g-fade.webp` | 06 · gm_main_06 · listing | Work 1 — “Curly top, skin fade” | 825×1100 |
| `g-mirror.webp` | 07 · gm_main_07 · listing | Work 2 — “The mirror wall” (client selfie in sunglasses) | 825×1100 |
| `g-towel.webp` | 08 · gm_main_08 · listing | Work 3 — “Red towel, fresh cut” | 825×1100 |
| `g-cut.webp` | 03 · gm_main_03 · listing | Work 4 — “At the window” (masked stylist in black apron by the glass front) | 825×1100 |
| `g-chairs.webp` | 02 · gm_main_02 · listing | Work 5 — “Under the lamp” (stylist in floral shirt cutting a client under a pendant light). Source is a narrow crop of a wider upload | 562×1000 |
| `g-night.webp` | 05 · gm_main_05 · listing | Arrive hero — “After dark” toggle (sign and glass front at night) | 825×1100 |
| `og-cover.jpg` | Built from `hero-front.webp` + brand type | Open Graph / Twitter card image | 1200×630 |
| `favicon.svg` | Drawn for this demo (red scissors mark) | Favicon | vector |

Unused: source photo 13 (`gm_review_13`, guest photo by **Pranish Lama**) is a byte-identical
duplicate of photo 03, so it is not shipped. 65 further Google photos were not reachable in the
signed-out limited view (see §9).

Alt text was written per photo to describe what is actually in the frame. The lightbox `<img>` inside
the titled dialog carries `alt=""` on purpose (the slide title is announced by the dialog).

**What we'd like from the owner:** permission to keep the 12 public photos (two are guest review
photos by MOB AYUSH and Yabesh Sintan — credited here; ask the owner / reviewers before a live
launch), the original high-resolution files, and any extra shots of beard shaves, facials, colour work
or the team. The scissors mark in the header/favicon is redrawn for this demo (the signboard scissors
are the real mark) — ask for the original logo file.

## 5. Services shown (from the wall menu — no prices)

The framed board inside the salon (“THE ARM — PRICE MENU”) has 13 rows. Names are legible in
`gm_main_10`; **the red price digits are too blurred at public photo resolution to transcribe
reliably**, so no price appears anywhere on the page or in the JSON-LD. The page says rates are on the
board inside and asks guests to message for today's prices.

| # | As printed on the board | Group on the page |
|---|---|---|
| 1 | Hair Cutting | Hair |
| 2 | Highlight (Boys) | Hair |
| 3 | Highlight (Girls) | Hair |
| 4 | Black Colour | Hair |
| 5 | Ash Colour (Cap) | Hair |
| 6 | Ash Colour (Global) | Hair |
| 7 | Beard Shave | Shave, skin & head |
| 8 | Cleansing | Shave, skin & head |
| 9 | Scrub | Shave, skin & head |
| 10 | Cleansing with Scrub and Steamer | Shave, skin & head |
| 11 | Facial (Lotus) | Shave, skin & head |
| 12 | Facial (Glow) | Shave, skin & head |
| 13 | Head Massage | Shave, skin & head |

The Enter section's booking index groups these rows plus what the reviews and photos confirm
(haircut/fade: chips “Haircut 17”, “Fade 2” and the cut photos; colour: rows 2–6 and review photo 12;
wash/facials: review photo 11 and rows 8–13; beard shave: row 7 and the window decal “HAIR CUT &
SHAVES”). No extra service (women's haircuts, keratin, nails, waxing, spa, packages) is claimed.
The board's footer (address/phone/opening note) was too blurred to quote, so it is not used.

## 6. Reviews — verbatim (as visible on Google, 29 Dec 2026)

1. **MOB AYUSH** (1 review · 1 photo · a month ago): “The best neat clean salon in town😍😍😍 service
   is also topnotch🌊🌊🌊🌊🌊…” — cut short by Google's “More” link and marked with an ellipsis.
2. **Yabesh Sintan** (1 review · 1 photo · a month ago): “Ramro service with kind behavior and clean
   environment ❤️❤️ highly recommended❤️❤️”
3. **Pranish Lama** (1 review · 1 photo · 2 weeks ago): “Best service highly recommend to all”
4. **Parbej Ansari** (1 review · a week ago): “The best neat and clean salon in town🔥🔥🔥🔥 worth the
   ✂️✂️✂️…” — cut short by Google's “More” link and marked with an ellipsis.
5. **Shyambabu Kumar** (1 review · 2 weeks ago): “One of the best salon in town❤️❤️❤️ Owner dai is very
   friendly and the environment is also neat and clean🎀🎈🎈 Recommended to everyone✌🏻✌🏻✌🏻✌🏻…” — cut
   short by Google's “More” link and marked with an ellipsis.

Names, emoji, grammar and casing are kept exactly as published. The topic chips (“Haircut 17”,
“Clean environment 16”, “Salon 10”, “Friendly owner 3”, “Fade 2”, “Behaviour 2”) are Google's review
topics captured on 29 Dec 2026; the rating and counts are a snapshot and change as new reviews arrive.

## 7. Owner must confirm before launch (content confidence register)

| # | Item | What the demo shows now | Needed from owner |
|---|---|---|---|
| 1 | Phone / WhatsApp | Only +977 980-6877833 | Confirm main number; what is 9844202523 for, and should it appear? |
| 2 | Exact address & spelling | “Shitalmahal Chowk, Hetauda-4, Bagmati Province 44107” (signboard spelling), noting Google writes “Sital Mahal Chowk” | Preferred spelling; ward number; nearest landmark |
| 3 | Business name / owner name | “THE ARM SALON”; signboard photo shows “Pro. Aneesh Xettri” | Exact name styling and spelling of the owner's name |
| 4 | Full rate card | Not shown — every price prompt says rates are on the board and to ask on WhatsApp | Current prices for all 13 services (and any missing ones) if they want prices published |
| 5 | Services & menu | The 13 rows from the wall board; no wash/styling/kids'/women's haircuts claimed | Is the board current? Anything missing? Is “Highlight (Girls)” the only service for women/girls? |
| 6 | Booking / walk-ins | No policy claimed; page says message on WhatsApp for a time, or call | Walk-ins welcome? WhatsApp booking? Typical wait? |
| 7 | Hours & festivals | Sun–Fri 7:30 AM–9:00 PM, Sat 7:30 AM–8:00 PM (Google, 29 Dec 2026); festival-day note | Correct? Closed any day? Dashain/Tihar/New Year hours? |
| 8 | Reviews & rating snapshot | 5.0 / 139 as of 29 Dec 2026, five visible quotes with ellipses; topic chips | Anything to remove or add; whether to quote the longer hidden review text |
| 9 | Photos | 12 of 77 public Google photos, incl. two guest review photos (MOB AYUSH, Yabesh Sintan) | Permission to use the public photos; originals; extra beard/facial/colour/team photos; whether guest photos are OK |
| 10 | Logo | Scissors mark redrawn for the demo header/favicon | Original logo file / signboard artwork |
| 11 | Socials / email | None shown (none found) | Any Facebook, Instagram, TikTok or email to link? |
| 12 | Payments & parking | None shown | Cash only? QR/Fonepay? Parking nearby? |
| 13 | Language | English only | Nepali additions? |
| 14 | Domain & timeline | Demo only; owner mentioned 15 days of work | Preferred domain (.com / .com.np); when to start the paid build |

## 8. Before launch: what changes when this stops being a demo

1. Fill in §7 answers and update copy (name, address, services, prices if supplied, booking policy, hours).
2. Remove `noindex, nofollow, noarchive` (meta + `X-Robots-Tag`), either route the demo off `/demos/`
   to the root domain or move the cleaned build out of `Porfolio/public/demos/`.
3. Remove the concept-demo wording, the “Website concept by SajiloWeb. Demonstration only.” footer
   line (replace with agreed credit), the “Checked 29 Dec 2026” snapshot wording and the “we've kept
   prices off this page on purpose” note (or replace it with real prices if supplied).
4. Replace the demo scissors mark and `og-cover.jpg` with the owner's real logo/photography if supplied.
5. Replace guest review photos with the owner's originals if the reviewers' permission isn't clear.
6. Add privacy/consent notes if analytics, a booking form or a pixel is added (none today).
7. Re-run `leadgen/research/arm/qa/` after any edit.

## 9. Known limitations of this demo

- **Limited Google view**: signed out, Google Maps showed only 5 of 139 reviews and 12 unique photos
  of 77 (“limited view”). No attempt was made to bypass the sign-in wall. The page quotes only the
  visible text (three reviews are cut with an ellipsis where Google showed “More”) and shows the 12
  photos it could reach.
- **Prices unknown**: the wall board's price digits are unreadable in the public photo; nothing is
  printed. This is deliberate, not an omission.
- **No booking system / contact form** — every action opens WhatsApp with a prefilled message or
  dials the phone; there is no backend, no stored data, no cookies, no analytics.
- **Map**: OpenStreetMap embed (free, no key). On a very old browser without WebGL the map area may
  stay a blank placeholder, but the pin chip, “Get directions” and “Open in Google Maps” links work.
- **Fonts**: Archivo Black + Archivo + IBM Plex Mono from Google Fonts (the only third-party request
  besides the map iframe and, after leaving the site, WhatsApp / Google Maps links).
- **Language**: English only. **Currency**: none shown.
- **No Safari/iOS device lab run**: tested in Chromium (desktop + mobile emulation). `<dialog>`
  `showModal()`, `details[name]` exclusive accordion and CSS `clamp()` need a current browser
  (2023+). On older browsers the FAQ items simply open independently and the lightbox is skipped
  rather than breaking the page; the main WhatsApp and call buttons never depend on JS.
- **Snapshot data**: rating, review count, topic chips and hours were read on 29 Dec 2026 and will
  age.

## 10. Testing notes (reproducible)

Scripts live in `leadgen/research/arm/qa/`; their last recorded run was against the previous
build, and their selectors/counts need updating for Direction A:

- `test_interactions.py [base_url]` — link audit, noindex/heading/alt checks, 12-photo manifest check,
  JSON-LD, wall menu, hero first-screen checks, image loading, lightbox, review slider, FAQ, mobile
  menu, mobile lightbox swipe, no-JS fallback, console and network capture. Previous run
  (29 Dec 2026): all 64 checks pass on the local static preview, the Porfolio production server
  (`next start`) and the live Vercel URL; console clean (desktop + mobile), no HTTP ≥ 400.
- `audit_overflow.py [base_url]` — checks `scrollWidth <= clientWidth` and lists any unclipped
  element crossing the viewport at 320/360/390/414/768/1024/1280/1440. Previous run (29 Dec 2026):
  clean everywhere on the local preview, the Porfolio production server and the live URL.
- `shots_review.py <width> <height> [prefix] [selectors…]` — section screenshots for manual review
  (1440, 1024, 768, 390, 320 used).
- Direction A redesign pass (29 Dec 2026, headless Chromium, local static preview): 27/27 checks —
  zero horizontal overflow at 320/360/390/414/768/1024/1280/1440, hero Day/After dark toggle,
  5-photo lightbox, review slider, FAQ exclusive open, mobile menu dialog, no-JS fallback; plus
  static audits (18 WhatsApp links, 5 tel links, anchors/IDs, single h1, 12 photos once, JSON-LD,
  13 menu rows, no prices/currency). External font/map requests were blocked in that sandbox.

Notes: headless Chromium emits `GL Driver Message … GPU stall due to ReadPixels` warnings from
WebGL init; they are filtered and are not page errors. The live response was confirmed to carry
`X-Robots-Tag: noindex, nofollow` and the `/demos/:path*` CSP (Google Fonts + OpenStreetMap frame
allowed, self-hosted images/scripts), with `img/og-cover.jpg` returning 200. Screenshots and the
static preview server are scratch artefacts and are not committed.
