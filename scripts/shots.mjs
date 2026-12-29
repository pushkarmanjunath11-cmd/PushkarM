// One-off: capture optimized desktop screenshots of the live project sites.
// Uses the globally-installed Playwright + Chromium.
// Run:  node scripts/shots.mjs
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const OUT = path.join(process.cwd(), "public", "work");

const targets = [
  { url: "https://meridian-ivory-one.vercel.app/", file: "meridian.png" },
  { url: "https://forgeathletics-steel.vercel.app/", file: "forge.png" },
  { url: "https://elanstudio-seven.vercel.app/", file: "salon.png" },
];

// Capture at 2x for crisp retina previews; next/image downsizes per `sizes`.
const VIEWPORT = { width: 1440, height: 900 };

async function run() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 2,
  });

  for (const t of targets) {
    const page = await ctx.newPage();
    console.log(`→ ${t.url}`);
    await page.goto(t.url, { waitUntil: "networkidle", timeout: 60000 });
    // Let hero/above-the-fold animations settle.
    await page.waitForTimeout(2500);
    const dest = path.join(OUT, t.file);
    // Clip to the top viewport — a clean "above the fold" hero shot.
    await page.screenshot({
      path: dest,
      clip: { x: 0, y: 0, width: VIEWPORT.width, height: VIEWPORT.height },
    });
    console.log(`   saved ${dest}`);
    await page.close();
  }

  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
