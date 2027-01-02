# Baba Ko Dhaba — Hotel, Janakpur — SajiloWeb Demo

A concept site for Baba Ko Dhaba, a hotel and restaurant in Janakpur, Nepal
(rooms, dhaba dining, event/conference space). Built independently as a
single-file static page and connected to the portfolio in January 2027.

**Live:** `sajiloweb.vercel.app/demos/baba-ko-dhaba/` (noindex)

---

## What it is

One self-contained `index.html` — inline CSS and inline JS, no external files
except Google Fonts (Cormorant Garamond + DM Sans via `@import`) and a Google
Maps location embed. Sections: intro splash, hero, story, stay (rooms),
dining, events, visit (map + directions).

## Files

| File | What it is |
|---|---|
| `index.html` | The whole page (inline CSS + JS) |
| `img/image-01.jpg` … `image-10.jpg` | The hotel's own photographs |

## Integration notes (January 2027)

- The original package embedded all 10 photographs as base64 data URIs inside
  `index.html` (4.6 MB of HTML). They are unpacked to `img/` and referenced
  root-absolute (`/demos/baba-ko-dhaba/img/image-XX.jpg`) per the asset-path
  rule in `public/demos/README.md`.
- `style.css` / `script.js` from the original ZIP are **not referenced** by
  `index.html` (the same CSS/JS is inline) and are not included here.
- Added `<meta name="robots" content="noindex,nofollow,noarchive">` — the
  `X-Robots-Tag: noindex` header on `/demos/*` covers it too.
- `next.config.ts` demo CSP `frame-src` was widened to allow
  `maps.google.com` / `www.google.com` for the map embed (previously only
  OpenStreetMap frames were allowed).

## Connecting a future demo

Put the files in `public/demos/<slug>/` (root-absolute asset paths), add the
slug to the rewrites in `next.config.ts`, add it to `DEMOS` in
`scripts/sync-demos.mjs`, and add a row to `public/demos/README.md`.
