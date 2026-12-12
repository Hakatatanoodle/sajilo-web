# DEMO_CONTENT_NOTES — WEAR 'EM ALL

Concept storefront demo built for WEAR 'EM ALL by SajiloWeb.
Route: `/demos/wear-em-all`
Last content pass: 12 December 2026

This file records where every claim on the page came from, what was deliberately
left out, and what the owner still needs to confirm before this demo is treated
as a live storefront.

## Source material

All business facts were taken from the supplied research bundle:

- `wear-em-all/MANIFEST.md` — verified facts, conflicts and warnings
- `wear-em-all/info.json` — business, contact, hours, rating and social data
- `wear-em-all/menu_or_products/products.json` — product names, categories and
  observations taken from the photos
- `wear-em-all/reviews/reviews_featured.json` — verbatim Google reviews
- `wear-em-all/photos/photos_index.json` — photo dimensions and descriptions
- Supplied logo, storefront, interior and product photos

The Google Maps source for the listing is CID `15321325230157338779`.

## Verified facts used on the page

| Claim on the page | Source | Notes |
|---|---|---|
| Name: WEAR 'EM ALL / Wear 'Em All | Storefront signage + logo + Google Maps | Typographic variants of the same business |
| Address: 1 Gairidhara Sadak, Kathmandu, Bagmati Province 44600, Nepal | Google Maps | — |
| Hours: 12 PM – 8 PM, every day | Google Maps | Same hours all seven days; no holiday exceptions listed |
| Phone / WhatsApp: +977 985-1079902 | Google Maps | WhatsApp number matches the listed phone; WhatsApp presence not independently verified |
| Rating: 4.8 / 5 from 107 Google reviews | Google Maps | Count captured on 11 December 2026; ratings change over time |
| Exchange: easy exchange within 3 days | Owner's Google Maps description | Presented as stated by the store |
| Coordinates: 27.7175° N / 85.3271° E | Google Maps | Rounded from 27.7175321, 85.3270675 |
| Brands observed: Harley-Davidson, Rip Curl, Hurley | Store's public Google photo gallery | Not presented as an official partnership or retailer status |
| Hurley shorts: Navy / Green / Black / Beige, sizes 30–38 | Label overlay on the store's photo | No price was shown |
| Instagram: @wearemall_official | Owner's Google Maps description | Profile was behind a login wall during research; handle is shown with a link only |
| Product and interior imagery | Store's public Google photo gallery | See image caveat below |

## Reviews

Three of the five captured reviews are shown **verbatim**, including their
original spelling, punctuation and emoji:

1. Kamal Shrestha — "a month ago"
2. Rajan Shrestha — "4 months ago"
3. Kumar Lama — "3 months ago"

The page states that these are a selection and not all 107 reviews. Review
dates are relative to the December 2026 research date.

## Deliberately not claimed

The demo does **not** state or imply any of the following, because none was
verified:

- Prices, discounts, promotions or "sale" pricing
- Stock levels, current availability, restock dates or "new arrival" status
- Payment methods (cash, card, QR, eSewa, Khalti, etc.)
- Delivery, shipping, COD or online ordering
- An established year, founding story or ownership history
- Official brand partnership, sponsorship, authorised-retailer or distributor status
- Women's, kids' or unisex stock — all evidence points to menswear, but the
  business has not confirmed its range
- Accessibility features (Google lists them, but they were not verified)
- Social media follower counts or engagement
- Thrift, secondhand, vintage or used-clothing positioning

### Why there is no "thrift" wording

The Google listing carries a user-suggested Nepali label that translates to
"secondhand/used-clothing store", while the owner's own posts advertise "New
Arrival" branded Harley-Davidson, Rip Curl and Hurley items. The research bundle
flags this as an unresolved conflict. The demo therefore uses neutral language:
"branded casualwear", "store gallery", "featured styles" and "in-store style"
were avoided in favour of "store gallery".

## Image caveat

The product photos were uploaded to the store's public Google Business gallery.
Several look like brand catalogue/lookbook shots rather than photographs of the
shop's own racks. They are valid evidence of the brands and styles the store
promotes, but they should **not** be presented as unique in-store inventory or
as a live stock list. Before publishing, the owner should confirm:

- that they hold the rights to use each image on their own website
- which items are actually in stock today
- whether they want their own product photography instead

## Owner confirmation checklist

Before this concept becomes a live storefront:

1. Confirm current prices for 6–10 hero products (or approve a "message for
   price" model).
2. Confirm current stock and whether the featured pieces are still available.
3. Confirm payment methods and delivery/COD options.
4. Confirm the exact shop unit/floor inside the Samrat Group Nepal building.
5. Confirm holiday hours and any temporary closures.
6. Confirm whether the range is menswear only, or includes women's/unisex items.
7. Confirm the exchange policy wording and any conditions.
8. Confirm WhatsApp is the right contact channel and that the number is monitored.
9. Confirm the Instagram handle is correct and active.
10. Confirm rights to all photos and the logo, or supply replacement assets.
11. Confirm whether the "secondhand" listing label is accurate; if the store
    genuinely sells used clothing, the positioning must be revised with the owner.
12. Replace the demonstration footer and add real legal/privacy pages if the site
    goes live.

## Editing the demo

- Copy, products and links: `index.html`
- Visual system and responsive layout: `assets/site.css`
- Filters, WhatsApp messages, mobile menu and scroll reveals: `assets/site.js`
- Images: `assets/img/`
- The clean route is provided by the additive rewrite in `Porfolio/next.config.ts`.

Product enquiry messages are generated from each card's `data-product` value, so
adding a product only needs a new `.product` article with `data-category`,
`data-name` and a `data-inquire` link carrying `data-product`.

## Status

Concept demo only. No deployment, commit or push has been made. The page is
marked `noindex, nofollow, noarchive`; `/demos/` is also disallowed in
`robots.txt` and served with `X-Robots-Tag: noindex, nofollow`.
