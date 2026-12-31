# Baba Trekking Shop and Bike Rental — Demo Content Notes & Owner Questions

What this demo says, where every fact and photo came from, what was deliberately left out, and what
the owner must confirm before anything here can be used as the shop's real website.

**Status:** concept demo by SajiloWeb, built 31 December 2026 after the owner replied “Ok” on WhatsApp
at 09:50 and the demo was promised within 24–48 hours. `noindex`; not linked from the main SajiloWeb
site. Demo URL: https://sajiloweb.vercel.app/demos/baba-trekking. Every number, quote, service and
claim below is traced to a public source or a signboard visible in the shop's public photos — nothing
is invented. Where a fact could not be verified, the page says so or omits it (§9 lists every such
place).

## 1. Source material

| Source | What it gave us |
|---|---|
| WhatsApp chat with **981-7184056** (`9779817184056@s.whatsapp.net`, 31 Dec 2026) | First-touch outreach 08:02 → “Ok” 09:50 → demo promised in 24/48 hours 09:51. No business details were discussed yet. |
| Google Maps listing “Baba Trekking Shop and Bike Rental” (place ID `ChIJn0L-QVyVlTkRI2A-LZL-cRo`, CID `1905584021132173347`, 28.2141073, 83.9580087, plus code `6X75+J6 Pokhara`) | 5.0★ rating, 95 reviews, topic chips, 3 visible reviews, hours, category, 66-photo count, phone, address wording, “Add website” (no website) |
| Google Maps photos (signed-out “limited view”) | 1 owner-uploaded listing photo + 14 guest review photos = **15 unique photos** |
| Current signboard (in the main photo) | “SINCE 1999 · BABA TREKKING SHOP · TREKKING GEAR \| BIKE RENTAL \| OUTDOOR EQUIPMENT”, five photo/icon tiles, phones 981-7184056 and 9846030234 |
| Old signboard (in review photo #03) | “Pro. Shreejal Tripathi · Since 1999 · BABA TREKKING SHOP AND MOTORBIKE RENTAL · Lakeside-6, Pokhara Hallanchowk · For buy, Sell, rent and Exchange / Experience Trekking Guide & Motorbike hire.” + drawings of a motorbike, tent, jacket, boots, bottle, trousers, backpack and scooter |
| In-shop signs (review photo #08) | “BIKE FOR RENT” and “LAKER SCOOTER RENT” on the back wall |
| `leadgen/research/baba_research.md` | Full research log, competitor snapshot, confidence levels, open questions |
| `leadgen/research/baba/reviews.json`, `gmaps_raw.json`, `photos_gmaps_meta.json` | Verbatim review text, listing fields, photo provenance |

## 2. Verified facts shown on the page

| Fact | Value on the page | Basis |
|---|---|---|
| Name | **Baba Trekking Shop and Bike Rental**; header lockup “BABA TREKKING SHOP”, sub “Since 1999 · Bike rental” | Google listing + current signboard |
| Old name | “Baba Trekking Shop and Motorbike Rental” (story photo + quote caption) | Old signboard in photo #03 |
| What it is | Trekking gear shop, outdoor equipment shop and motorbike/scooter rental | Google category “Outdoor clothing and equipment shop”; current signboard “Trekking gear \| Bike rental \| Outdoor equipment” |
| Established | **1999** | Both the current and the old signboard read “Since 1999” |
| Rating | **5.0 from 95 Google reviews**, “all five stars”, “Checked 31 Dec 2026” | Google Maps, 31 Dec 2026 (rating summary shows 95 × 5★) |
| Reviews | Three verbatim Google quotes (§6) | `reviews.json` — only the 3 visible in the signed-out limited view |
| Topic chips | Friendly staff 6 · Trekking gear 4 · Gears 4 · Behaviour 3 · Bike rental 2 · Jacket 2 · Local hospitality 2 · Discount 2 · Scooter 2 · Business 2 | Google review summary, 31 Dec 2026; counts will shift |
| Photos on Google | “66 photos” is in the research notes but not printed as a claim on the page | Google listing count |
| Where | “Lakeside-6, Hallanchowk, Pokhara, Gandaki Province 33700” + “Google Maps: Lakeside Rd, Pokhara 33700 · Plus code 6X75+J6” | Signboards (“Lakeside-6, Pokhara Hallanchowk”) + Google listing (Lakeside Rd, Gandaki Province 33700) — wording to confirm (§7) |
| Hours | **Every day, 8:00 AM – 9:30 PM**; note that festival days can differ | Google Maps, checked 31 Dec 2026 |
| Phone / WhatsApp | **981-7184056** → every `wa.me` link and `tel:` link; **9846030234** → second `tel:` link and signboard re-creation | Google listing + current and old signboards |
| Directions | OpenStreetMap embed with pin chip, “Get directions” (Google Maps), “Open in Google Maps” | Coordinates above |
| Sign / landmark | “the blue ‘Baba Trekking Shop’ signboard above the open doorway” | Main listing photo |

Nothing else is claimed. There are **no** invented testimonials, prices, bike models, rental terms,
deposits, licence requirements, staff counts, awards, brands or dealership claims, guide rates or
“book now” promises. The page does not say whether bikes must be booked ahead (unknown) — it only
asks guests to message or call.

## 3. Phone numbers — what we used and why

| Number | Where it appears publicly | In the demo? |
|---|---|---|
| **+977 981-7184056** | Google listing, current signboard (first number), the WhatsApp chat that replied “Ok” | **Yes** — the WhatsApp number and first call number everywhere |
| **+977 984-6030234** | Current signboard (second number) and old signboard | **Yes, as a call link only** in the Visit section, labelled “(also on the signboard)”. Not used for WhatsApp |
| +977 982-510-4180 | Old signboard only (photo #03) | **No** — listed here only; may be a disconnected/older line |

One WhatsApp number is used so messages land in the inbox the owner already replies from. Ask which
number(s) should be shown, and what each is for, before launch.

## 4. Images — manifest & provenance

All photos are the shop's own publicly posted Google Maps pictures (1 owner-uploaded listing photo +
14 guest review photos), grabbed on 31 Dec 2026 in the signed-out limited view, then cropped, converted
to WebP and resized. Originals are untouched under `leadgen/research/baba/photos_gmaps/`.
**No stock photos, no AI-generated imagery.** All 15 photos are used; five of them are cropped into
more than one asset (doorway / tiles / bike section), so no photo is wasted and nothing unused ships.

Source codes: `gm_main` = listing photo, `gm_review` = guest review photo.

| File | Source photo (owner) | Where it appears | Size (px) |
|---|---|---|---|
| `hero-door.webp` | main photo (shop) — crop (0.08, 0.55, 1.0, 1.0) | Hero, real lit doorway below the recreated signboard (preloaded, also OG cover) | 1400×913 |
| `sign-old.webp` | #03 · gm_review_03 (K.P Entertainment) — 4:5 crop | Story — old daytime storefront and old signboard | 960×1200 |
| `svc-wall.webp` | #15 · gm_review_15 (Suprim Karki) | Service 01 — Buy trekking gear (wall of jackets, backpacks, tees, caps) | 675×900 |
| `svc-packs.webp` | #14 · gm_review_14 (Amrut Drcs) | Service 02 — Rent trekking gear (colourful jackets and packs on racks) | 675×900 |
| `svc-boots.webp` | #02 · gm_review_02 (K.P Entertainment) | Service 03 — Outdoor equipment (shelves of boots, shoes, sandals) | 678×900 |
| `bike-shop.webp` | #08 · gm_review_08 (Fenil Patel) — crop (0, 0.37, 1, 0.66) | Bike rental section — interior showing the “BIKE FOR RENT” and “LAKER SCOOTER RENT” signs, rolled sleeping bags and packs on the shelf | 1300×503 |
| `g-shop-1.webp` | #04 · gm_review_04 (Vinay Rampariya) | Gallery 1 (wide feature) — “Trying on gear in the shop” | 900×675 |
| `g-shop-2.webp` | #05 · gm_review_05 (Vinay Rampariya) | Gallery 2 — “Packing up for the trail” | 678×900 |
| `g-shop-3.webp` | #06 · gm_review_06 (Vinay Rampariya) | Gallery 3 — “Gear picked, ready to go” | 678×900 |
| `g-shop-4.webp` | #07 · gm_review_07 (Vinay Rampariya) | Gallery 4 — “Choosing a jacket” | 678×900 |
| `g-shop-5.webp` | #12 · gm_review_12 (Amrut Drcs) | Gallery 5 — “The jacket wall” | 675×900 |
| `g-shop-6.webp` | #13 · gm_review_13 (Amrut Drcs) | Gallery 6 — “Fitting friends” | 675×900 |
| `g-trail-1.webp` | #09 · gm_review_09 (Fenil Patel) | Gallery 7 — “Himalayan peak at dusk” | 675×900 |
| `g-trail-2.webp` | #10 · gm_review_10 (Fenil Patel) | Gallery 8 — “Annapurna Base Camp” (guest at the Annapurna Base Camp 4130 m sign) | 675×900 |
| `g-trail-3.webp` | #11 · gm_review_11 (Fenil Patel) | Gallery 9 — “On the green trail” | 675×900 |
| `tile-jackets.webp` | #15 · gm_review_15 (Suprim Karki) — 16:9 crop | Recreated signboard tile 1 | 420×236 |
| `tile-boots.webp` | #02 · gm_review_02 (K.P Entertainment) — 16:9 crop | Recreated signboard tile 2 | 420×236 |
| `tile-packs.webp` | #14 · gm_review_14 (Amrut Drcs) — 16:9 crop | Recreated signboard tile 3 | 420×236 |
| `tile-abc.webp` | #10 · gm_review_10 (Fenil Patel) — 16:9 crop | Recreated signboard tile 4 (prayer flags at Annapurna Base Camp) | 420×236 |
| `tile-mountain.webp` | #09 · gm_review_09 (Fenil Patel) — 16:9 crop | Recreated signboard tile 5 (Himalayan peak at dusk) | 420×236 |
| `og-cover.jpg` | Built from `hero-door.webp` + recreated brand type (`build_og_cover.py`) | Open Graph / Twitter card image | 1200×630 |
| `favicon.svg` | Drawn for this demo (mountains + trekker + yellow trail on navy) | Favicon | vector |

Alt text was written per photo to describe what is actually in the frame. Tiles are decorative
(`aria-hidden`); the lightbox `<img>` carries the photo's alt text and the dialog announces the title
and category.

**Photo credits (Google reviewers, for the owner's reference):** K.P Entertainment (#02, #03),
Vinay Rampariya (#04–#07), Fenil Patel (#08–#11), Amrut Drcs (#12–#14), Suprim Karki (#15). The main
photo (#01) is the listing's own photo. None of these names are printed on the page.

## 5. The hero signboard is a virtual recreation

The main Google photo of the shopfront is soft and the signboard is washed out, so it was **not** used
as the hero. Instead the page re-creates the signboard scene in HTML/CSS/SVG:

- **Text taken from the current signboard:** “SINCE 1999”, “BABA”, “TREKKING SHOP”,
  “TREKKING GEAR | BIKE RENTAL | OUTDOOR EQUIPMENT”, and the two phones 981-7184056 / 9846030234.
- **Five tiles:** the real sign has five small image tiles in a row; the demo uses five 16:9 crops
  from the shop's own Google photos in the same position.
- **Logo mark:** a mountain range and a trekker with a pole on a yellow trail, redrawn as an SVG for
  the header, footer, favicon and signboard. It is an **interpretation** of the shop's sign emblem
  (mountain + figure), not a traced copy of the original artwork.
- **Doorway:** beneath the sign sits a real crop of the lit shop entrance from the main photo
  (`hero-door.webp`), so the scene ends in an actual photograph of the shop.
- **Wording on the page:** the scene is labelled “Recreated Baba Trekking Shop signboard…” for screen
  readers, the README explains it, and the footer carries the concept-demo credit. On the owner's
  live site the recreation should be replaced with (or checked against) the shop's own sign artwork.

Colours were sampled from the signboard: deep navy `#0B1338`, brand blue `#1C2F8C`/`#14246E`,
bright blue `#3F5BD6`, sign yellow `#F6B92E`, red `#D8392B` (the “SINCE 1999” line on the real sign),
cream paper `#F4EFE2`. Type: Archivo Black (BABA wordmark), Barlow Condensed 800 (display / sign),
Barlow (body).

## 6. Services — where each one comes from

| # | Service on the page | Source | Notes on wording |
|---|---|---|---|
| 01 | Buy trekking gear | Current sign “TREKKING GEAR”; old sign “For buy, Sell, rent…”; shelves of jackets, packs, boots, tees, caps in photos | Item list (jackets, down layers, backpacks, boots, tees, trousers) describes only what is visible in photos |
| 02 | Rent trekking gear | Old sign “rent”; current stock and rental context | No rental price, minimum days or deposit is claimed — “send us your dates” |
| 03 | Outdoor equipment | Current sign “OUTDOOR EQUIPMENT”; old sign drawings of tent, sleeping bag/bottle, poles visible in the doorway photo, caps, rolled sleeping bags in #08 | “Tents, sleeping bags, poles, bottles, caps…” — tents are on the old sign icon set, not photographed as stock; confirm |
| 04 | Buy, sell & exchange | Old sign “For buy, Sell, rent and Exchange” | Page attributes it to the sign (“the sign outside has said…”), asks owner to confirm it is still offered |
| 05 | Trekking guide | Old sign “Experience Trekking Guide & Motorbike hire” | Page says “the shop has offered guide arrangements… ask us”; no guide names, routes or rates |
| 06 | Motorbike & scooter rental | Business name (“…and Bike Rental”), current sign “BIKE RENTAL”, in-shop signs “BIKE FOR RENT” / “LAKER SCOOTER RENT”, review topics “Bike rental 2”, “Scooter 2” | No bike model, cc, rate or licence claim. No photo of the fleet exists in the public photos, so none is shown |

## 7. Reviews shown (verbatim, light spacing normalised)

| Reviewer | Meta on Google | Text on the page |
|---|---|---|
| K.P Entertainment | 5★ · 1 review · 2 photos · 2 months ago | “I found best quality equipment and eco friendly environment. Also had a great shopping experience at Baba trekking shop and bike rental! highly recommended for anyone looking for quality gear in pokhara. will definitely visit soon ❤️” |
| Vinay Rampariya | 5★ · 2 reviews · 4 photos · a month ago | “Great experience with baba trekking shop! Highly recommended ❤️” |
| Fenil Patel | 5★ · 4 reviews · 7 photos · a month ago | “Product quality and owner friendliness is very good trekking with this shop gadget is very nice 😊 …” (Google shows a “More” cut — the ellipsis is kept) |

Wording, casing and emoji are as Google showed them; only whitespace around punctuation and emoji was
normalised for typesetting. The owner's review replies are not quoted. Only 3 of 95 reviews were
visible in the signed-out view; the page links to the Google listing for the rest and says “three of
the shop's reviews” are shown.

## 8. Owner questions — ask on WhatsApp before building the live site

1. **Photos:** Can we use these Google photos (including the guest photos by K.P Entertainment,
   Vinay Rampariya, Fenil Patel, Amrut Drcs and Suprim Karki)? Do you have originals, and photos of
   the **bikes/scooters**, the front of the shop in daylight, or the team?
2. **Bikes:** Which motorbikes/scooters do you rent? Daily rates? Deposit? Licence / passport needed?
   Can visitors ride to Sarangkot / Begnas? Do you have fleet photos?
3. **Gear prices:** Do you want a rental and sale price list on the site (e.g. jacket/day, sleeping
   bag/day, tent/day)? If not, keep “message us for a quote”.
4. **Old-sign services:** Are **buy / sell / exchange** of used gear and **trekking-guide hire** still
   offered in 2026? Any guide you work with?
5. **Phones:** Is **981-7184056** the main number for calls and WhatsApp? What are **9846030234** and
   the old **9825104180** used for — show them, label them, or drop them?
6. **Name & address:** Is “Baba Trekking Shop and Bike Rental” the name you want? How should the
   address read (Lakeside-6, Hallanchowk / Lakeside Rd, Pokhara 33700)? Is the old signboard owner
   name still current?
7. **Stock & brands:** Which brands do you stock? (The North Face logo is visible on the sign and
   garments — do you want that mentioned? The demo currently makes no brand claim.)
8. **Hours:** 8:00 AM – 9:30 PM every day — still right? Closed on any festival days?
9. **Logo & socials:** Do you have a logo file, email, Facebook/Instagram/TikTok page?
10. **Next steps:** Is there anything you want changed on this demo? Do you want your own domain and
    a full website with more pages/photos/Google Maps presence?

## 9. Deliberately left out / not verified

| Item | Status |
|---|---|
| Prices for gear sale/rental, bike rental, guide | Not shown — no public source; every ask points to WhatsApp. No currency symbols appear on the page. |
| Bike models, cc, deposit, licence/passport rules | Not shown — unknown; the bike section asks visitors to check on WhatsApp and says to ask what deposit and licence or passport details they'll need. |
| Any photo of a bike or scooter | None exists in the public photos, so none is shown — the bike section uses the real in-shop “BIKE FOR RENT” / “SCOOTER RENT” signs instead. |
| Owner name “Pro. Shreejal Tripathi” | On the old signboard only; **not shown** on the page, unconfirmed as the current owner. |
| Old third phone 9825104180 | Not on the page. |
| The North Face / any brand dealership | Not claimed; no brand names appear in the copy. |
| Email, social media, online booking, payment | None found / not offered. |
| 66-photo count, 95-review breakdown beyond all-5★ | Not printed; only the 3 visible review quotes are shown. |
| Tents as photographed stock | Tents appear as an icon on the current/old sign; no tent photo exists — copy lists tents among outdoor equipment based on the sign, to confirm with the owner. |
| Whether walk-ins are fine for bike hire | Not claimed; “message us for today's price and what's free”. |

## 10. Before launch: what changes when this stops being a demo

1. Fill in §8 answers and update copy (name, address, phones, services, prices/policies if supplied,
   hours, brands, socials).
2. Remove `noindex, nofollow, noarchive` and move the cleaned build out of `Porfolio/public/demos/`
   (or point the shop's own domain at a de-concepted copy).
3. Remove the concept-demo wording, the “Website concept by SajiloWeb. Demonstration only.” footer
   line, the “checked 31 Dec 2026” snapshot wording and the FAQ sentence about rates “so there is no
   single price to quote here” if real prices are added.
4. Replace the redrawn logo and recreated signboard with the shop's real logo/sign artwork or
   confirmed photos; replace `og-cover.jpg`.
5. Replace guest review photos with the owner's originals if the reviewers' permission isn't clear;
   add real bike/team photos when supplied.
6. Re-run `leadgen/research/baba/qa/` after any edit.

## 11. Known limitations of this demo

- **Limited Google view:** signed out, Google Maps showed only 3 reviews and 15 photos of 66. No
  attempt was made to bypass the sign-in wall.
- **No prices or policies:** the shop publishes none online; nothing is invented. This is deliberate.
- **Signboard is a recreation:** colours, text and layout follow the real sign, but the logo mark and
  glow are the demo's own rendering (see §5).
- **No booking system / contact form:** every action opens WhatsApp with a prefilled message or dials
  a phone number; no backend, no stored data, no cookies, no analytics.
- **Motion is presentation only:** scroll reveals, word-split headings, the ticker marquee, stat
  counters, photo parallax, the pinned services rail (≥1024×640 only) and the gallery filmstrip add
  no facts or claims. `prefers-reduced-motion: reduce` and a no-JS browser get the full content
  static; see `README.md` §Behaviour notes. The counters and the gallery/section counters are
  decorative (`aria-hidden`) and always end on the real numbers (`1999`, `5.0`, `95`, `7`, `01 / 05`,
  `01 / 09`).
- **Older browsers:** the pinned services rail, drag-to-scroll and smooth rails rely on
  `IntersectionObserver`, `overflow: clip`, pointer events and `scroll-snap` (current Chromium,
  Firefox and Safari). If `IntersectionObserver` is missing everything is revealed immediately; if
  the script throws, `html.js` is removed and the page falls back to its fully visible static state.
- **Map:** OpenStreetMap embed (free, no key). On a very old browser the map may stay blank, but the
  pin chip, “Get directions” and “Open in Google Maps” links work regardless.
- **Fonts:** Archivo Black + Barlow Condensed + Barlow from Google Fonts (the only third-party request
  besides the map iframe and, after leaving the site, WhatsApp / Google Maps links).
- **Language:** English only. **Currency:** none shown.
- **No Safari/iOS device lab run:** tested in Chromium (desktop + mobile emulation). `<dialog>`
  `showModal()`, `details[name]` exclusive accordion, container queries and CSS `clamp()` need a
  current browser (2023+). On older browsers the FAQ items open independently and the lightbox is
  skipped rather than breaking the page; the main WhatsApp and call buttons never depend on JS.
- **Snapshot data:** rating, review count, topic chips, hours and photos were read on 31 Dec 2026 and
  will age.

## 12. Testing notes (reproducible)

Scripts live in `leadgen/research/baba/qa/` and run against the local static preview
(`http://127.0.0.1:8123/demos/baba-trekking/`):

- `test_interactions.py [base_url]` — link audit, noindex/heading/alt checks, image locality, five
  signboard tiles, JSON-LD, no-currency check, desktop hero first-screen geometry (signboard + doorway
  fully visible at 1440×900), image loading (gallery filmstrip swept to load lazy slides), lightbox
  (9 photos, count, ArrowRight, next, prev wrap, Esc, focus restore, backdrop close), FAQ; **motion
  suite** at 1440×900 (hero entrance, split `h1` + 9 split headings, ticker marquee pause/resume +
  44 px control, pre-reveal states, hero drift, counters `1999 / 5.0 / 95 / 7`, photo parallax,
  visit reveals, pinned services rail travel/counts/arrows/off-screen focus, gallery filmstrip
  arrows/drag/click, all 60 reveals + headings end visible, progress bar `0 → 0.5 → 1`, zero console
  errors); **mobile 390×844** (sticky bar, menu button, CTA above fold, signboard in first screen,
  no horizontal overflow, 44 px ticker control, services + gallery native swipe rails with working
  arrows, menu dialog open/lock/hidden bar/link scroll/Esc/focus, lightbox swipe + close);
  **reduced motion** 1280×900 (no pin, everything visible, static ticker, counters final, rail
  arrows work, no console errors); **no-JS** (all content visible, static ticker, JS-only controls
  hidden, both rails native scrollers, first FAQ open); console and network capture. Last run
  (31 Dec 2026): all **102 checks pass** on the local static preview, the Porfolio production server
  (`next start`) and the live Vercel URL; console clean (desktop + mobile); no HTTP ≥ 400.
- `audit_overflow.py [base_url]` — zero horizontal overflow at 320, 360, 390, 414, 768, 1024, 1280 and
  1440 px. Last run: clean at every width on the local preview, the Porfolio production server and
  the live URL.
- `shots_review.py <width> <height> [prefix] [selectors…]` — section screenshots reviewed at 1440,
  1366, 1280, 1024 (768 and 640 tall), 844×390, 768, 390 and 320 px; the pinned rail is captured at
  0 / 50 / 100 % of its scroll track and the gallery at start and end.

Notes: headless Chromium emits `GL Driver Message … GPU stall due to ReadPixels` warnings from WebGL
init; they are filtered and are not page errors. The OSM map needs a moment after scrolling into view
to paint tiles; the embed, pin, controls and attribution load. Live response confirmed
`X-Robots-Tag: noindex, nofollow`, the `/demos/:path*` CSP (Google Fonts + OpenStreetMap frame
allowed, self-hosted images/scripts), a 308 redirect from `/demos/baba-trekking/` to
`/demos/baba-trekking`, and `img/og-cover.jpg` returning 200. Screenshots and the static preview
server are scratch artefacts and are not committed.
