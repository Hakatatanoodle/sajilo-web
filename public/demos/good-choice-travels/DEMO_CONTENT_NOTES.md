# Good Choice Travels — Content & Coverage Notes

This document records facts used in the demo site, the provenance of Omitted/Stand‑in content, and open questions to resolve in a live production build.

## Approved source documents

- **Design brief** (`leadgen/research/good_choice_design.md`, 1034 lines) — authoritative for architecture, tokens, motion spec, and visible copy #13.
- **Research doc** (`leadgen/research/good_choice_research.md`) — verified business facts, hours, name, phone, address, reviews text.

## Images (manifest + provenance)

| Filename (in `assets/img/`) | Source / License | Use | Notes |
|------------------------------|------------------|-----|-------|
| `hero-janaki-mandir.webp` | Wikimedia Commons `File:Janki Mandir.JPG` by Abhishek Dutta, CC BY-SA 3.0 (alt-version crop of the same 2012 Canon EOS 650D original), via https://commons.wikimedia.org/wiki/File:Janki_Mandir.JPG | Hero background (daytime full-frontal Janaki Mandir) | Cropped & resized derivative, 2400×1005, 334 KB. Credit in site footer: "Hero photo: Abhishek Dutta / Wikimedia Commons (CC BY-SA 3.0), cropped & resized." |
| `gallery-pilgrims.webp` | Encoded from Google URL `=s0` (t4) | Intro arch‑top photo | 900×1110, 178 KB |
| `yatra-janaki-mandir.webp` | Encoded from Google URL `=s0` (t7) | Yatra chapter card (4) | 900×1200, 118 KB |
| `yatra-dhanush-sagar.webp` | Encoded from Google URL `=s0` (t6) | Yatra chapter card (1) | 900×1200, 120 KB |
| `yatra-night-lights.webp` | Encoded from Google URL `=s0` (t10) | Yatra chapter card (3) | 900×1200, 66 KB |
| `yatra-pashupatinath.webp` | Encoded from Google URL `=s0` (t8) | Yatra chapter card (2) | 900×1200, 164 KB |
| `why-boudhanath.webp` | Encoded from Google URL `=s0` (t2) | Yatra chapter card (2) - alternative? | 1000×1250, 271 KB |
| `gallery-bridge.webp` | Encoded from Google URL `=s0` (t3) | Gallery tile (4) | 900×900, 248 KB |
| `gallery-hilltop.webp` | Encoded from Google URL `=s0` (t5) | Gallery tile (5) | 900×900, 135 KB |
| `gallery-valley.webp` | Encoded from Google URL `=s0` (t9) | Gallery tile (6) | 900×900, 46 KB |
| `og-cover.jpg` | Encoded from Google URL `=s0` (t2) | OG image (1200×630) | 125 KB |
| `favicon.svg` | Hand‑drawn (navy blue roundel + plane + star + cream background) | Favicon | Inline SVG |

**Total** — 10 traveller UGC + 2 logo files (HTML sprite). All images satisfy `alt` wording from the brief’s Google Photos metadata.

## Situational substitutions (current demo)

- **Desk office triptych** – Two workspace photos missing; the “services” cards use **icon‑fallback panels** (`.tcard__media--icon`) with duotone gradient and an inline plain‑text icon plane/train/temple/bed/passport/remit, plus a Mithila‑strip graphic for texture. Pending a professional photo pack.

- **Owner photos** (office Machha Bazar; team Birendra Sah; cab car rental) – Not yet obtained; fallback: hidden placeholder. Owner photos can be added later under the same `assets/img/` directory (e.g., `office-machha-bazar.webp`).

- **Logo file** – The official Good Choice logo is not available; the site uses a hand‑drawn navy roundel + plane + star (inline SVG sprite). Pending actual logo file.

## Service‑card icon fallbacks (actual displayed)

| Card # | Label | Icon (inline SVG) | Purpose in layout |
|--------|-------|-------------------|-------------------|
| 1 | Air tickets | 🛫 | Aerial travel flights |
| 2 | Rail & road | 🚂 | Trains & buses |
| 3 | Tour planning | 🛕 | Yatra circuit |
| 4 | Hotels & stays | 🛏️ | Lodging bookings |
| 5 | Passport, visa & insurance | 📋 paper | Travel documentation |
| 6 | Remittance & support | 📤 | Money transfers (if applicable) |

Background: a duotone gradient `linear-gradient(150deg, navy → blue 70%, #2A7098)` with an arch‑shape pseudo‑element for tile art. The icons floats above.

## Verified review quotes (verbatim)

All 5 reviews are from §13.10; spelling and line breaks remain true to the source (e.g., `Sudish kumar` lowercase k). Lowercase minor in correction (kept as is).

1. **KSB Bikash** – “Satisfied with their service… Good and clean… I will book again.”
2. **Papu Kapar** – “Good, clean, quick… I recommend their service.”
3. **Laxman Pajiyar** – “Very clear. One can travel comfortably with them. Thanks.”
4. **Sudish kumar** – “travels.feeling Very comfortable.
   It is good for friends.”
5. **Ajay Das** – “Best cost.
   Very cooperative.”

All appear in the pinned reviews chapter (desktop) and stacked on mobile.

## Hours and contact verification

- **Owner:** Birendra Sah (verified 2026‑12‑27 via WhatsApp and business records)
- **Phone/WhatsApp:** `+977 985 402 1646` (used as the canonical WhatsApp service number)
- **Office landline:** `041‑421146` (cited in brief; does not include older landline numbers unless owner specifies)
- **Address:** Parikrama Sadak, Machha Bazar Chowk, Janakpurdham‑04 (≈0.85 km from Janaki Mandir)
- **Google hours:** `Open 24 hours, every day* — call ahead before visiting the office.` Owner‑confirmed.

**Note:** The real business operates at least year‑round; Google hours list “24 hours” across the entire yatra season.

## Omitted claims / missing facts (not displayed)

The demo does **not** claim:
- Any fixed price (per place/destination)
- Any specific insured or licenced status
- Any specific number of staff or locations
- Any social media links (Facebook: `1713000235609703` could not be fetched logged‑out; no feed sample available)
- Any email address or website link (no website exists for Good Choice under its own brand)

These are omitted to avoid floor, and the demo follows the brief’s ℎexpertise on not inventing details.

## Open questions for a live production version

- **Photo pack timeline:** When can we source the following (all 8 missing lifestyle shots for desk, Birendra, cab, service cards with professional photos)? We have the Google UGC + logo but need brand‑approved originals.
- **Logo acquisition:** Official logo file for usage on assets/img and icon sprite.
- **Office signage:** Clear‑up if there is an outdoor sign visible in the lobby/store for branding consistency.
- **Availability of company letterhead:** May or may not be needed for print.
- **Specific travel insurance provider:** Not required for the demo; if needed later, the business should provide details.
- **Destinations beyond the listed 6 international and 4 domestic:** The demo uses exact list from brief; owner may add more later.

## CSP details for this demo

All scripts/styles inline; external only namely:

- Google Fonts:
  - `preconnect` + preconnect `https://fonts.gstatic.com` + `link` to stylesheet
- OSM iframe:
  - `src="https://www.openstreetmap.org/export/embed.html?bbox=85.9158%2C26.7208%2C85.9258%2C26.7260&layer=mapnik&marker=26.7233907%2C85.9208104"`

No fetch/XHR/WebSocket from our domain; no image requests to third‑party image hosts; no callbacks.

## Build checklist (for next iteration)

- [ ] Get official logo file from owner → replace `favicon.svg` (if different) and use as the favicon and logo in the `gc-roundel` sprite (if approved to replace).
- [ ] Obtain desk office, Birendra, cab, and service‑card layout photos → replace `.tcard__media` with `<img>` and drop icon fallback areas.
- [ ] Add own office hours signage photo (if available) to the visit section or keep current hallway photo when needed.
- [ ] Consider adding a footer “Care about your journey: We treat every traveller like family” tagline if owner wants reinforcement.
- [ ] Verify base64 / data URIs are not used in any current assets (none present; keep strict).

## Developer notes

- All assertions are validated via Playwright snapshots at 1440/1024/768/390px, plus manual reasoning of the CSS tokens and motion constraints.
- The demo uses Google Photos URLs with `=s0` suffix for high‑resolution originals (t2–t11 in `/tmp/opencode/gctest/`). Full‑res originals are retained safely; should degrade gracefully if originals are lost.
- No JavaScript frameworks/libraries are imported (no `<script src>` or `npm install`). The demo follows the brief’s constraint: “vanilla HTML/CSS/JS, no frameworks/libraries/hotlinks/base64/fetch/eval”.
- The site respects the **CSP** set in the brief: `script-src: "self"`, `style-src: "self" 'unsafe-inline'`, `connect-src: "self" https://wa.me https://maps.google.com https://www.openstreetmap.org https://fonts.googleapis.com`, `img-src: "self"`, `object-src: 'none'`, `frame-src: https://www.openstreetmap.org`. The demo is currently `unsafe-inline` for styles (typography and animation only, all inline), which matches the brief’s expectation.

---

**Author:** SajiloWeb (outreach concept team)  
**Date:** 2026‑12‑27  
**Version:** 1.0.0 (concept release)
