# Demo websites — real, runnable builds

These folders contain the actual demo websites, copied from the source
folders that live outside this repo. They are embedded live on the
case-study pages (`src/components/LiveDemoFrame.tsx`) — visitors click
around inside the real build, not a screenshot.

They are **concept demos, not live businesses**. Each page is `noindex`
and discloses that it is a concept demo, and is iframed with `sandbox`. The sandbox
**must keep `allow-same-origin`** (see `LiveDemoFrame.tsx`): without it, Vercel
preview deployments with Deployment Protection redirect every demo CSS/JS/image
request to vercel.com/sso-api and the demo renders as unstyled HTML. Only put
first-party static files in `public/demos/`. `/demos/` is
also disallowed in `robots.ts`.

## The update contract (important)

To publish a demo change: **overwrite the files here, keeping the same
filenames and folder names — no code changes needed.** Or run:

    npm run sync-demos

which copies the current source demos from the parent directory.

**Asset paths:** demos are served at `/demos/<slug>` (Next.js strips the trailing
slash), so any local `href`/`src` in their `index.html` must be root-absolute —
e.g. `/demos/royal-gurkha/img/boot-608.webp`, not `img/boot-608.webp`. Relative
paths resolve against `/demos/` and 404, leaving an unstyled HTML page.

| Folder | Source | Shown at |
|---|---|---|
| `dwaar/` | `../../dwaar/` | `/work/dwaar` |
| `sajilo-hub-store/` | `../../sajilo_hub_clothing_store_updated/` | `/work/sajilo-hub-store` |
| `ironforge-fitness/` | `../../sajiloweb_gym_website_responsive/` | `/work/ironforge-fitness` |
| `sweet-house/` | `../../sajilo_sweets_house_redesigned/` | `/work/sajilo-sweets-house` |
| `senses-spa/` | `../../senses-spa/` | `/demos/senses-spa/` (client demo, not linked from the main site) |
| `good-choice-travels/` | `../../good-choice-travels/` | `/demos/good-choice-travels/` (outreach concept demo) |
| `derose-salon/` | `../../derose-salon/` | `/demos/derose-salon/` (outreach concept demo, not linked from the main site) |
| `the-arm-salon/` | `../../the-arm-salon/` | `/demos/the-arm-salon/` (outreach concept demo, not linked from the main site) |
| `baba-trekking/` | `../../baba-trekking/` | `/demos/baba-trekking/` (outreach concept demo, not linked from the main site) |
| `royal-gurkha/` | `royal-gurkha/` (in repo) | `/demos/royal-gurkha/` (outreach concept demo, not linked from the main site) |
| `baba-ko-dhaba/` | `baba-ko-dhaba/` (in repo) | `/demos/baba-ko-dhaba/` (client demo, not linked from the main site) |

Adding a future demo = put its files in `public/demos/<slug>/`, add the
source to `scripts/sync-demos.mjs`, and set `demoUrl` on the project in
`src/content/work.ts`.
