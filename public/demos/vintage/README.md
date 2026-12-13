# Vintage Dé Home · Bar & Grill — demo implementation report

Site: Vintage Dé Home · Bar & Grill (Ekantakuna, Lalitpur)
Route: `https://sajiloweb.vercel.app/demos/vintage/`
Folder: `Porfolio/public/demos/vintage/`
Build date: 12 December 2026

## What was built

A premium, immersive static demo website for Vintage Dé Home · Bar & Grill,
following the same self-contained HTML/CSS/JS architecture as the existing
Wear 'Em All demo (`public/demos/wear-em-all/`). No new repo, no deployment,
no changes to Wear 'Em All.

Sections (in page order):
1. Hero — cinematic entry with full-bleed hero photo (portrait art direction on
   mobile), masked type reveal, Google rating card, scroll cue.
2. Four ways in — four horizontal rows (Experience / Venue / Drinks / Food)
   with hover + focus active image and caption focus.
3. The Experience — photo grid + guest quote + stats + Google listing link.
4. The Food journey — pinned horizontal scroll on desktop (5 plates), native
   swipe + scroll-snap on mobile, category jump-links to the menu.
5. The Menu — full printed-menu transcription in three modes (The Kitchen,
   Breakfast, The Bar), category pills, dish list with dot leaders and prices,
   print photo, tax note, dietary disclaimer.
6. The Bar — drinks grid + mini marquee + explore-the-bar CTA.
7. The Guestbook — five verbatim Google reviews with prev/next, keyboard
   navigation, progress bar, rating card.
8. The Place — photo grid + review-attributed quote.
9. Find Us — contact details, CTA buttons (call / WhatsApp / directions),
   styled OpenStreetMap embed + Google Maps link.
Footer — brand, contact, explore links, wordmark.

## Files

- `index.html` — full section architecture, accessible header / mobile menu /
  skip link / JSON-LD restaurant schema, root-absolute asset paths,
  `noindex nofollow noarchive` robots meta, OG/Twitter metadata.
- `assets/menu-data.js` — `window.VINTAGE_MENU`; full structured transcription
  of the printed food + beverage menus (currency NPR, tax note, hours note,
  modes/categories/groups/items with prices and descriptions). Uncertain items
  flagged rather than guessed.
- `assets/site.css` — design system (espresso/leather/brass/sand/ivory tokens,
  Cormorant Garamond + DM Sans), one ease, one duration set, responsive layout
  at 1440/1024/760/420 px, `prefers-reduced-motion` fallbacks.
- `assets/site.js` — hero entrance, header scroll state, hero parallax,
  restrained IntersectionObserver reveals, mobile menu (focus trap, Escape,
  restore focus), four-row focus behaviour, pinned journey scroll math,
  menu filtering/rendering with aside image swap, review stage, keyboard
  anchors, reduced-motion handling.
- `assets/img/` — optimized WebP derivatives (hero desktop + mobile crops, four
  rows, experience, journey panels, menu category previews, menu print, OG
  cover, logo mark, favicons); hero preloaded, below-fold images lazy-loaded.
- `DEMO_CONTENT_NOTES.md` — source traceability, uncertain-item flags,
  deliberately-not-claimed list, owner confirmation checklist.
- `README.md` — this report.

## Route + headers (`Porfolio/next.config.ts`)

Rewrites added (additive, Wear 'Em All untouched):
- `/demos/vintage` → `/demos/vintage/index.html`
- `/demos/vintage/` → `/demos/vintage/index.html`

Demo CSP extended with `frame-src 'self' https://www.openstreetmap.org` for the
OpenStreetMap embed (the only cross-origin frame). `/demos/` keeps its own
CSP and `X-Robots-Tag: noindex, nofollow`.

## Design decisions (from brief)

- Brand palette: espresso `#291D1B`, leather `#57372C`, brass `#A47C52`,
  sand `#D9C7A9`, ivory `#F3EEE4`, optional olive `#69715E`.
- Typography: Cormorant Garamond (display), DM Sans (text).
- Motion: custom native JS + CSS (rAF / IntersectionObserver / sticky pinned
  horizontal track); no GSAP / Lenis.
- Desktop may pin / horizontally scroll; mobile uses native swipe or stacked
  layouts.
- No invented reviews, social accounts, emails, reservations, ordering,
  facilities, ingredients or dietary labels.
- Only supplied real photography; no stock / AI food imagery; no Google Maps
  screenshots as finished imagery.

## Build results

Commands run in `Porfolio/`:
- `npm run build` — PASSED (Next.js 15 static export, no errors)
- `npx tsc --noEmit` — PASSED (typecheck clean)
- `npx eslint next.config.ts` — PASSED (no lint errors)

## QA results (Playwright, headless Chromium)

Served locally via `python3 -m http.server` on `public/`, tested at
375 / 390 / 768 / 1024 / 1440 px widths, plus desktop interaction,
mobile menu, and reduced-motion passes.

### Layout / overflow (all widths)
- No horizontal overflow: `document.documentElement.scrollWidth === clientWidth`
  at 375, 390, 768, 1024, 1440.
- Zero broken images (`naturalWidth === 0`) at every width.
- Hero art direction: mobile (`≤700 px`) loads the portrait
  `hero-mobile-*.webp` set via `<picture>`; desktop loads the 16:9
  `hero-*.webp` set. The unused set is not downloaded.
- Hero height tracks viewport (837–907 px); hero title scales fluidly
  (115–153 px) and never wraps/clips at any width.

### Interactions
- Menu mode switcher works: Kitchen → Bar shows correct categories
  (Cocktails … Tobacco), count `88 dishes & drinks`, correct aside image and
  first item.
- Journey deep-link (Pizza panel → menu) lands on `#menu`, scrolls into view,
  activates "Vintage Pizza" category under The Kitchen.
- Tobacco category (no image) renders `menu-aside-media is-empty` placeholder
  with correct items/prices.
- Review stage: next/prev advance `01 → 02`, prev disabled at first card,
  keyboard ArrowLeft/Right supported.
- Desktop journey pinned scroll produces transform progress (`scaleX`,
  translateX) as the user scrolls through the section.
- Desktop `.menu-toggle` correctly hidden at >1024 px.

### Mobile (390 × 844)
- `.menu-toggle` opens menu: `body.menu-open`, `aria-hidden="false"`,
  `aria-expanded="true"`, focus moves into menu, `overflow: hidden`.
- Escape closes menu: `aria-hidden="true"`, focus returns to toggle,
  `overflow` restored.
- Journey uses native horizontal scroll (`overflow-x: auto`, scroll-snap),
  panel ~320 px within 390 px wrap — no JS transform on mobile.

### Reduced motion (`prefers-reduced-motion: reduce`)
- Journey unpins (`position: relative`, auto height), native scroll,
  `transform: ""`.
- Hero reveal elements opacity `1`, transform none; line-mask spans unmasked.
- Marquee animation disabled; all CSS transitions zeroed.
- No errors logged.

### Accessibility
- Skip link present and focus-reveals.
- Header `aria-expanded` / `aria-hidden` stay in sync with menu state.
- Focus trap in mobile menu (Tab cycles, Escape closes, focus restored).
- Menu buttons use `aria-pressed`; review buttons disable correctly at ends.
- `scroll-padding-top` accounts for fixed header; `scroll-margin-top` on
  `#menu` prevents header overlap.

## Screenshots

Captured at every breakpoint for hero, chapter, experience, journey, menu,
drinks, guestbook, place, find, footer (full page + section crops). QA
artifacts are in `/tmp/opencode/vintage-qa2/` and `/tmp/opencode/hero-final/`
(not committed).

## Open Graph image

Generated by rendering HTML with the actual brand fonts (Cormorant Garamond,
DM Sans) and the real hero photo (grilled chicken bowl), then saved as
`assets/img/og-cover.jpg` (1200 × 630, WebP-sourced, JPEG 88%). Referenced by
`og:image` and `twitter:image` meta tags.

## Status

Demo live at `https://sajiloweb.vercel.app/demos/vintage/` (committed to `main`,
Vercel auto-deploy). Page marked `noindex, nofollow, noarchive`; `/demos/`
disallowed and served with `X-Robots-Tag: noindex, nofollow`.

## Remaining (owner approval)

- Re-check the uncertain menu items in `DEMO_CONTENT_NOTES.md` (Chicken Choila
  missing word, Gurkhas & Guns, Khumbu Kusch, 8848 size, Markers Mark spelling,
  Surya/Shikhar dual prices).
- Confirm breakfast hours, payment methods, WhatsApp monitoring, and asset
  rights.
