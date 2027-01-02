#!/usr/bin/env node
/**
 * Sync the real demo websites into public/demos/.
 *
 * The demos' source of truth lives OUTSIDE this repo (sibling folders in
 * the parent directory, edited by the demo author). This script copies them
 * in VERBATIM — same filenames, same folder names — so the portfolio never
 * needs code changes when a demo changes.
 *
 * If a source is missing (e.g. a fresh clone on CI), the committed copy under
 * public/demos/ is kept and the script exits 0, so builds never break.
 *
 * Usage: npm run sync-demos
 */
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(join(dirname(fileURLToPath(import.meta.url)), ".."));
const parentDir = resolve(repoRoot, "..");
const demosDir = join(repoRoot, "public", "demos");

const DEMOS = [
  {
    slug: "dwaar",
    label: "Dwaar — Patan House Hotel",
    from: join(parentDir, "dwaar"),
  },
  {
    slug: "sajilo-hub-store",
    label: "Sajilo HUB — Clothing Store",
    from: join(parentDir, "sajilo_hub_clothing_store_updated"),
  },
  {
    slug: "ironforge-fitness",
    label: "IronForge Fitness",
    from: join(parentDir, "sajiloweb_gym_website_responsive"),
  },
  {
    slug: "sweet-house",
    label: "Sajilo Sweets House",
    from: join(parentDir, "sajilo_sweets_house_redesigned"),
  },
  {
    slug: "senses-spa",
    label: "Senses Spa & Wellness — Pokhara",
    from: join(parentDir, "senses-spa"),
  },
  {
    slug: "good-choice-travels",
    label: "Good Choice Travels & Tours — Janakpur",
    from: join(parentDir, "good-choice-travels"),
  },
  {
    slug: "derose-salon",
    label: "Dé RoseWood Salon — Biratnagar",
    from: join(parentDir, "derose-salon"),
  },
  {
    slug: "the-arm-salon",
    label: "THE ARM SALON — Hetauda",
    from: join(parentDir, "the-arm-salon"),
  },
  {
    slug: "baba-trekking",
    label: "Baba Trekking Shop and Bike Rental — Pokhara",
    from: join(parentDir, "baba-trekking"),
  },
  {
    slug: "royal-gurkha",
    label: "Royal Gurkha Branded Clothing Hub — Ghorahi, Dang",
    from: join(repoRoot, "royal-gurkha"),
  },
  {
    slug: "baba-ko-dhaba",
    label: "Baba Ko Dhaba — Hotel, Janakpur",
    from: join(repoRoot, "baba-ko-dhaba"),
  },
];

console.log("Syncing demo websites into public/demos/ …\n");
let failures = 0;

for (const demo of DEMOS) {
  const dest = join(demosDir, demo.slug);

  if (!existsSync(demo.from)) {
    console.warn(
      `⚠  ${demo.slug}: source not found (${demo.from}) — keeping the committed copy.`
    );
    continue;
  }

  try {
    rmSync(dest, { recursive: true, force: true });
    mkdirSync(dest, { recursive: true });
    cpSync(demo.from, dest, { recursive: true });
    console.log(`✓  ${demo.slug} — ${demo.label} (folder synced)`);
  } catch (err) {
    failures += 1;
    console.error(`✗  ${demo.slug}: ${err instanceof Error ? err.message : err}`);
  }
}

if (failures > 0) process.exitCode = 1;
else console.log("\nDone. The portfolio now serves the latest demo builds.");
