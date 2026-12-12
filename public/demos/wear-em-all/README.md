# WEAR 'EM ALL — concept storefront demo

A single-page storefront concept for WEAR 'EM ALL, Gairidhara, Kathmandu.
Built as a self-contained static site inside the SajiloWeb portfolio and served
at `/demos/wear-em-all`.

Concept demo only — not a live store. Content provenance and business caveats
are documented in `DEMO_CONTENT_NOTES.md`.

## Running it

The demo is plain HTML/CSS/JS in this folder and needs no build step. Inside the
portfolio:

```bash
cd Porfolio
npm run dev
# http://localhost:3000/demos/wear-em-all
```

A rewrite in `Porfolio/next.config.ts` maps the clean route to
`/demos/wear-em-all/index.html`. All asset URLs are root-absolute
(`/demos/wear-em-all/assets/...`), so the page works with or without a trailing
slash and inside an iframe.

## Files

```text
index.html                  content and markup
assets/site.css             design system, layout and responsive rules
assets/site.js              filters, WhatsApp links, mobile menu, scroll reveals
assets/img/                 optimized WebP photos, logo, favicon and OG image
DEMO_CONTENT_NOTES.md       facts, sources, omissions and owner checklist
```

Fonts (Space Grotesk + DM Sans) load from Google Fonts. Everything else is
first-party. There are no JS libraries or build-time dependencies.

## Behaviour

- Category filters (All, T-shirts, Shirts, Trousers, Shorts, Jackets) update
  the grid and the visible count; filter buttons use `aria-pressed`.
- Brand rows deep-link to the collection and apply the matching filter.
- Every product card generates its own WhatsApp message containing the product
  name and asks for availability and price.
- Header, mobile menu, hero, gallery and contact actions link to WhatsApp,
  `tel:`, Google Maps and Instagram as appropriate.
- Mobile menu moves focus into the panel, closes on Escape or link selection,
  traps Tab/Shift+Tab, restores focus, and locks background scrolling.
- Skip link moves focus to `<main>`.
- Reveal-on-scroll is opt-out for `prefers-reduced-motion: reduce`.
- Images use `srcset`/`sizes`, lazy loading below the fold and explicit
  dimensions/aspect ratios to avoid layout shift.

## QA summary (12 December 2026)

Automated browser checks (Playwright, Chromium):

| Check | Result |
|---|---|
| Viewports 320, 375, 390, 768, 1024, 1440, 1920 | No horizontal overflow, no console/page errors, no failed requests |
| Images | 15/15 loaded at every viewport after normal scrolling |
| Reveals | 33/33 visible after a normal scroll-through |
| Filters | All 08; T-shirts 04; Shorts 01; brand row filters to Shorts and updates the count |
| WhatsApp | Every product link opens `wa.me/9779851079902` with a product-specific message |
| Contact links | `tel:+9779851079902`, Google Maps CID, and Instagram handle resolve correctly |
| Mobile menu | Opens with focus on the first link, Shift+Tab wraps inside the panel, Escape closes and restores focus, anchor navigation closes and scrolls |
| Skip link | Focuses `main` |
| Reduced motion | All content visible immediately; smooth scrolling disabled |
| Production route | `/demos/wear-em-all` → 200; trailing slash → 308 to the clean URL; CSS/JS/OG image → 200 |
| Headers | Demo CSP applied; `X-Robots-Tag: noindex, nofollow` present |
| `npm run build` | Passes (only pre-existing `<img>` warnings in unrelated components) |
| `npm run typecheck` | Passes |
| `npx eslint next.config.ts` | Passes |

## Known limits

- The demo is a static concept. It has no cart, checkout, CMS, analytics or form
  backend; WhatsApp is the only enquiry channel.
- Rating, review count, relative review dates and stock are snapshots from the
  research date and will drift.
- No prices, payment or delivery details are shown because none were verified.
- Photo usage and current stock must be confirmed by the owner.

Not deployed, committed or pushed.
