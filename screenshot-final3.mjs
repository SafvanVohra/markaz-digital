import puppeteer from "puppeteer";
import path from "path";
const OUTPUT_DIR = "pdf-screens";
const BASE_URL = "http://localhost:5173";
const sleep = ms => new Promise(r => setTimeout(r, ms));
const MISSING = [
  ["50", "teacher_attendance", "teacher"],
  ["51", "teacher_homework",   "teacher"],
  ["52", "leave_request",      "teacher"],
];
const browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await page.goto(BASE_URL, { waitUntil: "networkidle0", timeout: 30000 });
await sleep(2500);
const clip = { x: 409, y: 28, width: 390, height: 844 };
for (const [prefix, screenId, role] of MISSING) {
  process.stdout.write(`[${prefix}] ${screenId}... `);
  await page.evaluate((sid, r) => window.__markazSetScreen(sid, r), screenId, role);
  await sleep(900);
  await page.screenshot({ path: path.join(OUTPUT_DIR, `${prefix}_${screenId}.png`), clip });
  console.log(`✅ ${prefix}_${screenId}.png`);
}
await browser.close();
console.log("\nAll done!");
