// Responsive audit — captures the live portfolio at four breakpoints and
// reports any horizontal overflow. Run against the production server on :3000.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const EXE =
  "C:/Users/2025/AppData/Local/ms-playwright/chromium-1260/chrome-win64/chrome.exe";
const URL = process.env.AUDIT_URL || "http://localhost:3000/";
const OUT = "C:/M50/Portfolio/.audit";
mkdirSync(OUT, { recursive: true });

const SIZES = [
  { label: "mobile-375", width: 375, height: 812 },
  { label: "tablet-768", width: 768, height: 1024 },
  { label: "laptop-1280", width: 1280, height: 900 },
  { label: "desktop-1440", width: 1440, height: 900 },
];

const browser = await chromium.launch({ executablePath: EXE });
for (const s of SIZES) {
  const ctx = await browser.newContext({
    viewport: { width: s.width, height: s.height },
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "networkidle" });

  // Scroll through the page to trigger whileInView reveals, then return to top.
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.6;
    const max = document.body.scrollHeight;
    for (let y = 0; y <= max; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 180));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
  await page.waitForTimeout(600);

  // Detect horizontal overflow.
  const overflow = await page.evaluate(() => {
    const de = document.documentElement;
    return {
      scrollW: de.scrollWidth,
      clientW: de.clientWidth,
      overflowing: de.scrollWidth > de.clientWidth + 1,
    };
  });

  await page.screenshot({ path: `${OUT}/${s.label}.png`, fullPage: true });
  console.log(
    `${s.label}: scrollW=${overflow.scrollW} clientW=${overflow.clientW} ${
      overflow.overflowing ? "⚠ OVERFLOW" : "ok"
    }`,
  );
  await ctx.close();
}
await browser.close();
console.log("done");
