import puppeteer from "puppeteer";
import path from "path";
import fs from "fs";

const sleep = ms => new Promise(r => setTimeout(r, ms));
const BASE_URL = "http://localhost:5173";

console.log("Launching Puppeteer to test Gujarati translation across screens...");
const browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });

await page.goto(BASE_URL, { waitUntil: "networkidle0", timeout: 30000 });
await sleep(2000);

// Switch language to Gujarati using window.__markazSetLanguage
console.log("Switching language to Gujarati ('gu')...");
await page.evaluate(() => {
  window.__markazSetLanguage("gu");
});
await sleep(1500);

// Test screens
const screensToTest = [
  ["admin_dashboard", "admin"],
  ["student_list", "admin"],
  ["student_profile", "admin"],
  ["teacher_list", "admin"],
  ["fee_dashboard", "admin"],
  ["collect_fee", "admin"],
  ["announcements", "admin"],
  ["marksheet", "admin"],
  ["academic_calendar", "admin"],
  ["hifz_kaifiyat", "teacher"],
  ["timetable", "parent"],
];

const results = [];
fs.mkdirSync("test-screenshots", { recursive: true });

for (const [screenId, role] of screensToTest) {
  await page.evaluate((s, r) => window.__markazSetScreen(s, r), screenId, role);
  await sleep(1000);

  // Extract visible texts from phone container
  const data = await page.evaluate(() => {
    const container = document.getElementById("phone-screen-container");
    if (!container) return { text: "", hasEnglishDigits: false, gujaratiChars: 0 };
    const text = container.innerText || "";
    const hasEnglishDigits = /[0-9]/.test(text);
    const gujaratiMatches = text.match(/[\u0A80-\u0AFF]/g) || [];
    const englishWordMatches = text.match(/\b[A-Za-z]{3,}\b/g) || [];
    return {
      snippet: text.slice(0, 300).replace(/\n+/g, " "),
      totalLength: text.length,
      gujaratiCharCount: gujaratiMatches.length,
      englishDigits: (text.match(/[0-9]/g) || []).length,
      gujaratiDigits: (text.match(/[૦-૯]/g) || []).length,
      sampleEnglishWords: [...new Set(englishWordMatches)].slice(0, 10),
    };
  });

  console.log(`\n--- Screen: ${screenId} (${role}) ---`);
  console.log(`Snippet: ${data.snippet}`);
  console.log(`Gujarati chars: ${data.gujaratiCharCount}`);
  console.log(`Gujarati digits: ${data.gujaratiDigits}, English digits: ${data.englishDigits}`);
  if (data.sampleEnglishWords.length > 0) {
    console.log(`Remaining English words (if any):`, data.sampleEnglishWords);
  }

  // Take screenshot
  const clip = { x: 409, y: 28, width: 390, height: 844 };
  await page.screenshot({ path: path.join("test-screenshots", `gu_${screenId}.png`), clip });
}

// Test toggling back to English
console.log("\nTesting toggle back to English ('en')...");
await page.evaluate(() => {
  window.__markazSetLanguage("en");
});
await sleep(1000);

const enData = await page.evaluate(() => {
  const container = document.getElementById("phone-screen-container");
  const text = container ? container.innerText : "";
  const gujaratiMatches = text.match(/[\u0A80-\u0AFF]/g) || [];
  return {
    snippet: text.slice(0, 300).replace(/\n+/g, " "),
    gujaratiCharCount: gujaratiMatches.length,
    englishDigits: (text.match(/[0-9]/g) || []).length,
  };
});
console.log("English snippet:", enData.snippet);
console.log("Gujarati chars after restoring EN:", enData.gujaratiCharCount);

await browser.close();
console.log("\nLive Gujarati test complete!");
