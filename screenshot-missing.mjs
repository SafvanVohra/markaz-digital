/**
 * screenshot-missing.mjs
 * Captures only the 8 screens that were missing (not in the nav panel).
 * Requires: npm run dev  (dev server at http://localhost:5173)
 * Requires: window.__markazSetScreen to be exposed (added in App.tsx)
 */

import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = path.join(__dirname, "pdf-screens");
const BASE_URL = "http://localhost:5173";
const DELAY_MS = 900;

// The 8 missing screens that need state injection
// [file_prefix, screenId, role]
const MISSING = [
  ["12", "edit_student",             "admin"],
  ["14", "add_teacher",              "admin"],
  ["15", "teacher_profile",          "admin"],
  ["17", "batch_management",         "admin"],
  ["19", "student_attendance",       "admin"],
  ["20", "teacher_attendance_admin", "admin"],
  ["26", "create_exam",              "admin"],
  ["27", "subject_management",       "admin"],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  console.log(`\n📱 Capturing 8 missing screens via window.__markazSetScreen\n`);

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });

  console.log(`🌐 Opening ${BASE_URL}...`);
  await page.goto(BASE_URL, { waitUntil: "networkidle0", timeout: 30000 });
  await sleep(2500); // give React time to mount + register window.__markazSetScreen

  // Verify the helper is available
  const helperReady = await page.evaluate(() => typeof window.__markazSetScreen === "function");
  if (!helperReady) {
    console.error(`\n❌ window.__markazSetScreen not found.`);
    console.error(`   Make sure the dev server has hot-reloaded the updated App.tsx.\n`);
    await browser.close();
    process.exit(1);
  }
  console.log(`✅ window.__markazSetScreen is ready\n`);

  // Detect phone frame
  let clip = null;
  try {
    const el = await page.$(".rounded-\\[48px\\]");
    if (el) {
      const b = await el.boundingBox();
      if (b) clip = { x: Math.round(b.x), y: Math.round(b.y), width: Math.round(b.width), height: Math.round(b.height) };
    }
  } catch (_) {}
  if (!clip) clip = { x: 409, y: 28, width: 390, height: 844 };
  console.log(`📐 Phone at x=${clip.x} y=${clip.y} ${clip.width}×${clip.height}\n`);

  const success = [];
  const failed = [];

  for (const [prefix, screenId, role] of MISSING) {
    const filename = `${prefix}_${screenId}.png`;
    process.stdout.write(`[${prefix}] ${screenId}... `);

    try {
      await page.evaluate((sid, r) => {
        window.__markazSetScreen(sid, r);
      }, screenId, role);

      await sleep(DELAY_MS);

      await page.screenshot({
        path: path.join(OUTPUT_DIR, filename),
        clip,
      });

      console.log(`✅ ${filename}`);
      success.push(filename);
    } catch (err) {
      console.log(`❌ ${err.message}`);
      failed.push({ screenId, error: err.message });
    }
  }

  await browser.close();

  console.log(`\n${"─".repeat(50)}`);
  console.log(`✅ Captured: ${success.length} / ${MISSING.length}`);
  if (failed.length) {
    console.log(`❌ Failed : ${failed.length}`);
    failed.forEach(({ screenId, error }) => console.log(`   • ${screenId}: ${error}`));
  }
  console.log(`📁 ${OUTPUT_DIR}`);
  console.log(`${"─".repeat(50)}\n`);
}

main().catch((err) => { console.error("Fatal:", err); process.exit(1); });
