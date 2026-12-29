# Dé RoseWood Salon — Demo Content Notes & Owner Questions

What this demo says, where every fact and photo came from, what was deliberately left out, and what
the owner must confirm before anything here can be used as the salon's real website.

**Status:** concept demo by SajiloWeb, built 28–29 December 2026. `noindex`; not linked from the
main SajiloWeb site. Every number, price, quote and claim below is traced to a public source or the
salon's own reply — nothing is invented. Where a fact could not be verified, the page says so or
omits it (the register in §7 lists every such place).

## 1. Source material

| Source | What it gave us |
|---|---|
| Google Maps listing “Dé RoseWood Salon” (place ID `ChIJaWnWIgB17zkR0Hmlcueal2o`, 26.4682014, 87.2769625) | 4.9★ rating, 96 reviews + histogram, 5 visible reviews, hours, category, photo set, address wording, plus code |
| Facebook page “Dé RoseWood Salon” (`61578768893266`) | Interior & work photos, reel frames, 2027 offer poster, morning-bonus poster, email, alternate number |
| Instagram `@de.rosewood.salon` | Photo cross-checks, bio phone, address wording (“Munalpath / Trimurti Path”) |
| WhatsApp chat with the salon (28 Dec 2026) | “Sure send us your demo” — the go-ahead for this demo |
| `leadgen/research/derose_research.md` | Full research log and confidence levels |
| `leadgen/research/derose_design.md` | Authoritative design brief (copy, tokens, section plan, QA list) |
| `leadgen/research/derose/reviews.json`, `gmaps_raw.json` | Verbatim review text, rating histogram |

## 2. Verified facts shown on the page

| Fact | Value on the page | Basis |
|---|---|---|
| Name | **Dé RoseWood Salon** (serif wordmark “Dé RoseWood”, small caps “SALON · BIRATNAGAR”) | Facebook / Instagram spelling; “De Rosewood Salon” kept in meta keywords, JSON-LD `alternateName`, review quotes |
| What it is | Full-service women-owned beauty studio: hair, nails, skin & facials, lashes, brows & waxing, bridal & party makeup | Google category, posts, photo set, reviews |
| Where | “Munalpath Sai Complex, Biratnagar, Koshi Province” + “Google Maps pin: Trimurti Path · Plus code F79G+7Q” | Combines Google + IG/FB address wording — **exact wording to confirm** (§7) |
| Hours | Open every day, 10:00 AM – 7:00 PM | Google listing (28 Dec 2026) |
| Rating | 4.9 from 96 Google reviews — 5★ 92, 4★ 3, 3★ 0, 2★ 0, 1★ 1 — “checked 28 Dec 2026” | Google Maps; 1★ is shown, not hidden |
| Reviews | Five verbatim Google quotes (§5) | `reviews.json`; spelling & casing kept exactly |
| Phone / WhatsApp | **+977 970-5462651** → `tel:+9779705462651`, `wa.me/9779705462651` | Google listing, IG first number, and the chat that replied to us — **alternates exist** (§3) |
| Instagram | `@de.rosewood.salon` | Public profile |
| Facebook | Page “Dé RoseWood Salon” | Public page |
| Email | `rosewood.salon.biratnagar@gmail.com` (footer) | Facebook page intro — **confirm it is monitored** |
| Women-owned | “Women-owned”, “run by women” | Google attribute + salon's own messaging |
| Offers | Eight offers from the Christmas & New Year **2027** poster + morning haircut bonus, all “as posted — confirm on WhatsApp” | Salon's own December 2026 Facebook posters O01, O02 |
| Directions | OpenStreetMap embed with pin, plus “Get directions” (Google Maps) and “Open in Google Maps” links | Coordinates above |

Nothing else is claimed. There are **no** invented testimonials, awards, founding years, staff names,
client counts, certifications, package prices or “since 20XX” lines.

## 3. Phone numbers — what we used and why

| Number | Where it appears publicly | In the demo? |
|---|---|---|
| **+977 970-5462651** | Google listing, Instagram (first number), the WhatsApp chat that replied to us | **Yes — the only number on the page** |
| +977 980-4776373 | Instagram (second number) | No — listed here only |
| +977 976-2950363 | Facebook page | No — listed here only |

One number is used everywhere so calls and messages all land in one inbox. If another number should
be added (e.g. a landline for calls), give us the exact preferred number and label.

## 4. Images — manifest & provenance

All photos are the salon's own publicly posted pictures (Google Business Profile, Facebook page and
Facebook reels), grabbed on 28 Dec 2026, converted to WebP and resized for the web. Originals are
untouched under `leadgen/research/derose/`. **No stock photos, no AI-generated imagery, no repeats
across sections**, and **I01 / I04 are excluded** because they look like concept renders/AI images
with garbled lettering (the brief lists them as not authentic).

Source codes: `gm_main` / `gm_review` = Google Maps listing/review photos, `fb_photo` = Facebook page
photos, `fb_reel` = Facebook reel frames.

| File | ID / source | Where it appears | Size (px) |
|---|---|---|---|
| `i14.webp` | I14 · fb_photo_036 | Hero, main arch photo (also OG cover, preloaded) | 1206×1206 |
| `h03.webp` | H03 · gm_review_10 | Hero, small overlap portrait (preloaded) | 844×1500 |
| `i12.webp` | I12 · fb_photo_034 | Intro, main arch photo | 1200×1200 |
| `i20.webp` | I20 · fb_photo_042 | Intro, overlap photo (gold wall lettering) | 800×800 |
| `h02.webp` | H02 · gm_main_08 | Service card 01 — Hair | 787×1400 |
| `n10.webp` | N10 · fb_photo_050 | Service card 02 — Nails (red festive French) | 1000×1000 |
| `m04.webp` | M04 · fb_photo_066 | Service card 03 — Bridal & Makeup | 1000×1000 |
| `i19.webp` | I19 · fb_photo_041 | Service card 04 — Skin & Facials (“A moment of care, just for you” arch) | 1000×1000 |
| `m09.webp` | M09 · fb_reel_032 | Service card 05 — Lashes, Brows & Waxing. **Source reel frame was sideways; rotated 90° counter-clockwise** (`ROTATE = {"M09": 90}` in `build_demo_images.py`) | 900×506 |
| `h04.webp` | H04 · gm_review_11 | Lookbook Hair 1 — Rose-brown wavy lob | 844×1500 |
| `h09.webp` | H09 · fb_photo_048 | Lookbook Hair 2 — Smoky lilac balayage | 1000×1000 |
| `h25.webp` | H25 · fb_reel_007 | Lookbook Hair 3 — Long glossy brown waves | 787×1400 |
| `h32.webp` | H32 · fb_reel_025 | Lookbook Hair 4 — Golden balayage waves | 787×1400 |
| `h37.webp` | H37 · fb_reel_035 | Lookbook Hair 5 — A little one's haircut | 720×1280 |
| `n02.webp` | N02 · fb_photo_014 | Lookbook Nails 1 — Lilac & gold chrome | 960×960 |
| `n08.webp` | N08 · fb_photo_021 | Lookbook Nails 2 — Red & pink French | 960×960 |
| `n15.webp` | N15 · fb_photo_074 | Lookbook Nails 3 — Burgundy & gold | 960×960 |
| `n17.webp` | N17 · fb_photo_076 | Lookbook Nails 4 — Taupe chrome | 960×960 |
| `n21.webp` | N21 · fb_photo_080 | Lookbook Nails 5 — Pale lilac chrome French | 960×960 |
| `n29.webp` | N29 · fb_photo_088 | Lookbook Nails 6 — Pink chrome French | 960×960 |
| `p05.webp` | P05 · fb_photo_061 | Lookbook Nails 7 — Pink French pedicure | 960×960 |
| `m01.webp` | M01 · fb_photo_063 | Lookbook Bridal 1 — Bridal red, framed by an arch | 960×960 |
| `m02.webp` | M02 · fb_photo_064 | Lookbook Bridal 2 — Traditional red lehenga | 1000×1000 |
| `m06.webp` | M06 · fb_reel_027 | Lookbook Bridal 3 — Golden lehenga close-up | 720×1280 |
| `m07.webp` | M07 · fb_reel_036 | Lookbook Bridal 4 — Soft glam party makeup | 506×900 |
| `h17.webp` | H17 · fb_photo_025 | Lookbook Bridal 5 — Floral bridal braid | 1000×1000 |
| `i05.webp` | I05 · gm_main_09 | Lookbook Salon 1 — Inside the salon (wide floor) | 975×1300 |
| `i07.webp` | I07 · gm_main_10 | Lookbook Salon 2 — The arch mirror | 976×1300 |
| `i08.webp` | I08 · gm_review_07 | Lookbook Salon 3 — The arch reception | 975×1300 |
| `i17.webp` | I17 · fb_photo_039 | Lookbook Salon 4 — Gold on marble | 1000×1000 |
| `i21.webp` | I21 · fb_reel_016 | Lookbook Salon 5 — The bridal room | 607×1080 |
| `o01.webp` | O01 · fb_photo_002 | Offers — Christmas & New Year 2027 poster (viewer + thumbnail) | 1104×1104 |
| `o02.webp` | O02 · fb_photo_001 | Offers — morning haircut bonus poster (viewer + thumbnail) | 1200×1200 |
| `i18.webp` | I18 · fb_photo_040 | Closing CTA band backdrop (decorative) | 1100×1100 |
| `og-cover.jpg` | Built from `i14.webp` + brand type (`build_og_cover.py`) | Open Graph / Twitter card image | 1200×630 |
| `favicon.svg` | Drawn for this demo (maroon arch + star mark) | Favicon | vector |

Alt text was written per photo to describe what is actually in the frame (the scrape captions were
not always literal, e.g. I05 is a wide salon floor, I20 is the gold wall sign, I18 is the product
shelf/sofa/coffee table). Decorative images (`i18`, poster thumbnail inside a labelled button, the
lightbox `<img>` inside the titled dialog) carry `alt=""` on purpose.

**What we'd like from the owner:** their own original photos (higher resolution, properly lit),
photos of the team and the exterior/signage, and a vector logo file. The logo mark on the page is a
drawn placeholder (arch + star), not the salon's official logo.

## 5. Offers shown (from the salon's own posters — confirm before booking)

The poster says **Christmas & New Year 2027**. All eight offers plus the morning bonus are listed
with the wording “as posted” and a confirm-on-WhatsApp disclaimer on screen.

| # | Poster | Offer | As printed |
|---|---|---|---|
| — | O02 | Morning bonus: hair wash 11 AM–2 PM → **free haircut** | “Valid till 1 January, as posted” (year not printed; read as the upcoming 1 Jan 2027) |
| 01 | O01 | **Casmera Facial** | Six-session package; the seventh facial free. “Package valid one year, as posted.” → Book 6, get 1 free |
| 02 | O01 | **Luxury Hair Spa** | Rs 2,027 — includes complimentary ozone steam |
| 03 | O01 | **Pedicure** | Rs 2,027 — includes toe gel nails |
| 04 | O01 | **Nail Extensions** | Rs 2,027 — inclusive of nail art |
| 05 | O01 | **Global Hair Colour** | Rs 5,499 — all-over colour, as posted |
| 06 | O01 | **Hair Treatments** | 15% off — “ask which treatments are included” |
| 07 | O01 | **O3+ Facial** | 27% off on O3+ facials |
| 08 | O01 | **Scalp Detox** | Rs 2,027 |

**Caveats to settle with the owner:**
- The **expiry date** of the 2027 festive offers is not stated on the poster. The page says “confirm
  on WhatsApp before booking” and “prices are subject to change”.
- The morning bonus “valid till 1st January” has no year printed. Either confirm 1 Jan 2027 or give
  the real end date. **After 1 January 2027 this card must be removed or updated** — it will read as
  expired otherwise.
- Exact inclusions for “Hair Treatments 15% off” were not readable on the poster; the card asks
  rather than guessing.
- Older/historical posters from the page were **not** used (their offers may have expired).

## 6. Reviews — verbatim (as visible on Google, 28 Dec 2026)

1. **Babita Acharya** (6 reviews · 1 photo · a month ago): “I was looking for a hair salon, and grateful
   to find De’ Rosewood Salon in Biratnagar. ❤️❤️❤️ very satisfied customer here, will be back when I
   return from the USA soon.”
2. **Bishal Pratap** (Local Guide · 83 reviews · 2 weeks ago): “One of the best beauty salon in
   Biratnagar most recommended”
3. **Subhu Rajbanshi** (1 review · 14 photos · edited 10 months ago): “The attention to detail and
   care you give is truly impressive. Best salon visit ever, highly recommended 😍”
4. **sappu limbu** (1 review · 1 photo · 6 months ago): “A very welcoming environment and an amazing
   experience with the service. The staff were friendly, professional, and made me feel comfortable
   throughout my visit. I would love to visit again frequently. I highly recommend everyone to visit
   De Rosewood Salon at least once and experience their excellent service for themselves.”
5. **Amshu Thapa** (6 reviews · 12 photos · edited 7 months ago): “I really loved this place. So
   trustable and everyone around there is so helpful highly recommended to everyone 😍😍”

Names, emoji, grammar and casing are kept exactly as published (including lowercase “sappu limbu”
and the two spellings “De’ Rosewood” / “De Rosewood”). The review-topic chips (“Cozy salon ×8”,
“Professional team ×6”, “Skilled staff ×6”, “Attention to detail ×4”, “Makeup ×4”, “Eyelash
extensions ×3”) are counts of Google review tags/topics captured on 28 Dec 2026. The rating and
counts are a snapshot: they change as new reviews arrive.

## 7. Owner must confirm before launch (content confidence register)

| # | Item | What the demo shows now | Needed from owner |
|---|---|---|---|
| 1 | Phone / WhatsApp | Only +977 970-5462651 | Confirm main number; say whether 980-4776373 / 976-2950363 should also appear and for what |
| 2 | Exact address & landmark | “Munalpath Sai Complex, Biratnagar, Koshi Province” + “Trimurti Path · Plus code F79G+7Q” | Floor/shop no., exact building name, nearest landmark, whether “Munalpath” or “Trimurti Path” comes first |
| 3 | Offers validity | All 8 offers + morning bonus, “as posted — confirm on WhatsApp” | End date of the 2027 offers; confirm the morning bonus date; exact inclusions for Hair Treatments 15% off; whether prices include GST |
| 4 | Full rate card | Not shown — every price prompt says “prices on request / exact quote on WhatsApp” | Rate card for regular services (cut, colour, keratin, nails, facials, waxing, lashes, makeup) if they want prices published |
| 5 | Bridal packages, trial, home service, deposits | FAQ says packages aren't listed online — ask on WhatsApp; no claims made | What packages exist, trial availability, home/on-site service, booking/deposit policy, lead time |
| 6 | Booking policy | FAQ: “It's best to message ahead… ask on WhatsApp what's free today.” | Walk-ins welcome? Deposit? Cancellation? |
| 7 | Email | `rosewood.salon.biratnagar@gmail.com` in footer | Is it monitored, or should it be removed? |
| 8 | Socials | Instagram + Facebook linked in Visit and footer | Which to prioritise; any other handles (TikTok etc.) |
| 9 | Reviews & rating snapshot | 4.9 / 96 as of 28 Dec 2026, five quotes | Anything to remove (e.g. the 4-line review) or leave as is |
| 10 | Photos | 34 of the salon's public photos, incl. rotated M09; I01/I04 excluded as likely renders | Permission to use these; originals/team/exterior photos; real logo (vector); whether to show AI-style renders or not |
| 11 | Team, owner name, years in business, certifications | None shown | Supply if they want them displayed |
| 12 | Language | English only | Nepali / Hindi additions? |
| 13 | Business name styling | “Dé RoseWood Salon” | Confirm accent/wordmark (“Dé RoseWood” vs “De Rosewood”) |
| 14 | Service menu wording | Hair, Nails, Bridal & Makeup, Skin & Facials, Lashes/Brows & Waxing | Final menu names & any missing service |

## 8. Before launch: what changes when this stops being a demo

1. Fill in §7 answers and update copy, phone numbers, offers, price list and photos.
2. Remove `noindex, nofollow, noarchive` (meta + `X-Robots-Tag`), either route the demo off
   `/demos/` to the root domain or move the cleaned build out of `Porfolio/public/demos/`.
3. Remove the concept-demo wording, the “Website concept by SajiloWeb. Demonstration only.” footer
   line (replace with agreed credit), the “checked 28 Dec 2026” snapshot wording and the
   “Offers … as posted — confirm on WhatsApp before booking” disclaimers (or keep the latter if the
   owner prefers offers to stay WhatsApp-confirmed).
4. Replace placeholder logo/favicon with the salon's own; update `og-cover.jpg` with real photography
   if supplied; remove the morning-bonus card once it expires.
5. Add privacy/consent notes if analytics, a booking form or a pixel is added (none today).
6. Re-run `leadgen/research/derose/qa/` after any edit.

## 9. Known limitations of this demo

- **No booking system / contact form** — every action opens WhatsApp with a prefilled message or
  dials the phone; there is no backend, no stored data, no cookies, no analytics.
- **Map**: OpenStreetMap embed (free, no key). It draws with WebGL inside the frame; on a very old
  browser without WebGL the map area stays the cream placeholder, but the pin chip and both Google
  Maps links still work.
- **Fonts**: Cormorant Garamond + Jost from Google Fonts (the only third-party request besides the
  map iframe and, after leaving the site, WhatsApp/Instagram/Facebook/Google Maps links).
- **Language and currency**: English; “Rs” as printed on the salon's posters.
- **Offers go stale**: the 2027 poster and the “till 1 January” bonus are time-bound by nature.
- **No Safari/iOS device lab run**: tested in Chromium (desktop + mobile emulation). `<dialog>`
  `showModal()`, `details[name]` exclusive accordion and CSS `clamp()` need a current browser
  (2023+). On older browsers the FAQ items simply open independently, and the JS skips the gallery /
  poster lightbox rather than breaking the page; the main WhatsApp and call buttons never depend on JS.

## 10. Testing notes (reproducible)

Scripts live in `leadgen/research/derose/qa/`:

- `test_interactions.py [base_url]` — link audit, noindex/heading/alt checks, image loading, filters,
  gallery lightbox, poster viewer, review slider, FAQ, mobile menu, mobile lightbox swipe, console
  and network capture. Last run (29 Dec 2026): all 49 checks pass on the local static preview, the
  Porfolio production server and the live URL; console clean (desktop + mobile), no HTTP ≥ 400.
- `audit_overflow.py [base_url]` — checks `scrollWidth <= clientWidth` and lists any unclipped
  element crossing the viewport at 320/360/390/414/768/1024/1280/1440. Last run (29 Dec 2026): clean
  everywhere on the local preview, the Porfolio production server and the live URL.
- `shots_review.py <width> <height> [prefix] [selectors…]` — section screenshots for manual review.

Notes: headless Chromium emits `GL Driver Message … GPU stall due to ReadPixels` warnings from
WebGL init; they are filtered and are not page errors. The OSM embed's pin/zoom/attribution render
from HTML, while its vector tiles are drawn on a WebGL canvas that only paints intermittently in
this headless environment — verified painting when a GPU/SwiftShader path is available. Screenshots
and the static preview server are scratch artefacts and are not committed.
