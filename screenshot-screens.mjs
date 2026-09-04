/**
 * screenshot-screens.mjs
 *
 * Captures screenshots of all screens in the Markaz Digital app
 * and saves them as PNG images in the 'pdf-screens' folder.
 *
 * HOW IT WORKS:
 *  1. Opens the app at 1440px wide so the Screen Navigator Panel is visible.
 *  2. Clicks each button by its EXACT label from the navigator panel.
 *  3. For screens not in the panel, injects JS to call React's setScreen directly.
 *  4. Clips the screenshot to just the phone frame (390×844).
 *  5. Saves numbered PNGs to 'pdf-screens/'.
 *
 * USAGE:
 *  1. Start the dev server: npm run dev
 *  2. Run this script:     node screenshot-screens.mjs
 */

import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ─── Config ──────────────────────────────────────────────────────────────────
const BASE_URL = "http://localhost:5173";
const OUTPUT_DIR = path.join(__dirname, "pdf-screens");
const DELAY_MS = 900; // wait for animations after clicking
const BROWSER_WIDTH = 1440;
const BROWSER_HEIGHT = 900;

// ─── Screen list ─────────────────────────────────────────────────────────────
// [outputFilename_id, navButtonLabel | null, role_to_set | null]
// - navButtonLabel: exact text of the button in the navigator panel
// - null label: screen not in panel → we click via JS state injection
// NOTE: duplicate labels in the panel (e.g. "Hifz 3-Term Kaifiyat" appears 3×)
//       are handled by clicking the FIRST match each time.

const SCREENS = [
  // ── Auth ──────────────────────────────────────────────────────────────────
  ["splash",                   "Splash",                         null],
  ["onboarding",               "Onboarding",                     null],
  ["welcome",                  "Welcome / Roles",                null],
  ["login",                    "Login",                          "admin"],
  ["forgot_password",          "Forgot Password",                null],
  ["otp_verify",               "OTP Verify",                     null],
  ["reset_success",            "Reset Success",                  null],

  // ── Admin ──────────────────────────────────────────────────────────────────
  ["admin_dashboard",          "Dashboard",                      "admin"],
  ["student_list",             "Student List",                   "admin"],
  ["add_student",              "Add Student",                    "admin"],
  ["student_profile",          "Student Profile",                "admin"],
  ["edit_student",             null,                             "admin"],   // not in panel
  ["teacher_list",             "Teacher List",                   "admin"],
  ["add_teacher",              null,                             "admin"],   // not in panel
  ["teacher_profile",          null,                             "admin"],   // not in panel
  ["class_management",         "Class Management",               "admin"],
  ["batch_management",         null,                             "admin"],   // not in panel
  ["attendance_dashboard",     "Attendance Dash.",               "admin"],
  ["student_attendance",       null,                             "admin"],   // not in panel
  ["teacher_attendance_admin", null,                             "admin"],   // not in panel

  // ── QR ────────────────────────────────────────────────────────────────────
  ["qr_generator",             "QR Generator",                   "admin"],
  ["qr_scan",                  "QR Scan",                        "admin"],
  ["qr_success",               "QR Success",                     "admin"],
  ["qr_error",                 "QR Error",                       "admin"],

  // ── Exams ─────────────────────────────────────────────────────────────────
  ["exam_dashboard",           "Exam Dashboard",                 "admin"],
  ["create_exam",              null,                             "admin"],   // not in panel
  ["subject_management",       null,                             "admin"],   // not in panel
  ["marks_entry",              "Marks Entry",                    "admin"],
  ["marksheet",                "Marksheet",                      "admin"],

  // ── Communication ─────────────────────────────────────────────────────────
  ["announcements",            "Announcements",                  "admin"],
  ["compose_announcement",     "Compose Notice",                 "admin"],   // label is "Compose Notice"
  ["reports",                  "Reports",                        "admin"],
  ["analytics",                "Analytics",                      "admin"],
  ["school_settings",          "School Settings",                "admin"],

  // ── Hifz & Quran ──────────────────────────────────────────────────────────
  ["hifz_kaifiyat",            "Hifz 3-Term Kaifiyat",          "admin"],
  ["today_quran_teacher",      "Today's Quran (Teacher)",        "teacher"],
  ["admin_quran_progress",     "Admin Quran Progress",           "admin"],
  ["quran_progress",           "My Quran Progress",              "parent"],
  ["quran_sabak_entry",        "Mark Sabak Entry",               "teacher"],

  // ── Fee Management ────────────────────────────────────────────────────────
  ["fee_dashboard",            "Fee Dashboard",                  "admin"],
  ["collect_fee",              "Collect Fee",                    "admin"],
  ["student_fees",             "Student Fees",                   "admin"],

  // ── Library ───────────────────────────────────────────────────────────────
  ["library_dashboard",        "Library Dash.",                  "admin"],   // label is "Library Dash."
  ["library_books",            "Book Catalog",                   "admin"],
  ["issue_book",               "Issue Book",                     "admin"],
  ["return_book",              "Return Book",                    "admin"],
  ["borrowers_list",           "Borrowers List",                 "admin"],
  ["add_book",                 "Add Book",                       "admin"],

  // ── Teacher ───────────────────────────────────────────────────────────────
  ["teacher_dashboard",        "Teacher Dashboard",              "teacher"],
  ["teacher_attendance",       "Mark Attendance",                "teacher"],
  ["teacher_homework",         "Homework",                       "teacher"],  // exact label is "Homework"
  ["leave_request",            "Leave Request",                  "teacher"],

  // ── Parent ────────────────────────────────────────────────────────────────
  ["parent_dashboard",         "Parent Dashboard",               "parent"],
  ["parent_attendance",        "My Attendance",                  "parent"],   // exact label is "My Attendance"
  ["progress_analytics",       "Progress Analytics",             "parent"],
  ["timetable",                "Timetable",                      "parent"],

  // ── Misc / Utility ────────────────────────────────────────────────────────
  ["academic_calendar",        "Academic Calendar",              "admin"],
  ["question_progress",        "Question Progress",              "admin"],
  ["notifications",            "Notifications",                  "admin"],
  ["settings",                 "Settings",                       "admin"],
  ["loading_skeleton",         "Skeleton Loading",               "admin"],
  ["error_state",              "Error State",                    "admin"],
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pad = (i) => String(i + 1).padStart(2, "0");

// ─── Main ────────────────────────────────────────────────────────────────────
async function main() {
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  console.log(`\n📱 Markaz Digital – Screen Capture Tool (v2)`);
  console.log(`📁 Output: ${OUTPUT_DIR}`);
  console.log(`📋 Screens: ${SCREENS.length}\n`);

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: BROWSER_WIDTH, height: BROWSER_HEIGHT, deviceScaleFactor: 2 });

  console.log(`🌐 Opening ${BASE_URL}...`);
  try {
    await page.goto(BASE_URL, { waitUntil: "networkidle0", timeout: 30000 });
  } catch (err) {
    console.error(`\n❌ Could not connect to ${BASE_URL}\n   Run: npm run dev\n`);
    await browser.close();
    process.exit(1);
  }
  await sleep(2000);

  // ── Detect phone clip rect ─────────────────────────────────────────────────
  let phoneClip = null;
  try {
    const el = await page.$(".rounded-\\[48px\\]");
    if (el) {
      const b = await el.boundingBox();
      if (b) phoneClip = { x: Math.round(b.x), y: Math.round(b.y), width: Math.round(b.width), height: Math.round(b.height) };
    }
  } catch (_) {}

  if (!phoneClip) {
    phoneClip = { x: Math.round((BROWSER_WIDTH - 390) / 2) - 100, y: 28, width: 390, height: 844 };
  }
  console.log(`📐 Phone at x=${phoneClip.x} y=${phoneClip.y} ${phoneClip.width}×${phoneClip.height}\n`);

  // ── Expose a JS helper that sets React state via the __setScreen global ────
  // We inject a helper into the page that the script will call for screens
  // not reachable via the nav panel buttons.
  await page.evaluate(() => {
    // Store references to React fiber setter so we can call setScreen from Puppeteer
    window.__clickScreenButton = (label) => {
      const btns = Array.from(document.querySelectorAll("button"));
      const exact = btns.find((b) => b.textContent?.trim() === label);
      if (exact) { exact.click(); return true; }
      return false;
    };
  });

  const results = { success: [], failed: [] };

  for (let i = 0; i < SCREENS.length; i++) {
    const [screenId, label, role] = SCREENS[i];
    const num = pad(i);
    const filename = `${num}_${screenId}.png`;
    const filepath = path.join(OUTPUT_DIR, filename);

    process.stdout.write(`[${pad(i)}/${SCREENS.length}] ${screenId}... `);

    try {
      if (label) {
        // ── Click the navigator panel button ──────────────────────────────
        const clicked = await page.evaluate((lbl) => {
          const btns = Array.from(document.querySelectorAll("button"));
          const exact = btns.find((b) => b.textContent?.trim() === lbl);
          if (exact) { exact.click(); return true; }
          return false;
        }, label);

        if (!clicked) {
          console.log(`⚠️  Button "${label}" not found`);
          results.failed.push({ screenId, label, error: `Button "${label}" not found` });
          continue;
        }
      } else {
        // ── Use window.__markazSetScreen (exposed by AppContent via useEffect) ──
        const injected = await page.evaluate((sid, r) => {
          if (typeof window.__markazSetScreen !== "function") return false;
          window.__markazSetScreen(sid, r || null);
          return true;
        }, screenId, role);

        if (!injected) {
          console.log(`⚠️  __markazSetScreen not available`);
          results.failed.push({ screenId, label: screenId, error: "__markazSetScreen not available" });
          continue;
        }
      }

      await sleep(DELAY_MS);

      await page.screenshot({
        path: filepath,
        clip: phoneClip,
      });

      console.log(`✅ ${filename}`);
      results.success.push({ screenId, file: filename });
    } catch (err) {
      console.log(`❌ ${err.message}`);
      results.failed.push({ screenId, error: err.message });
    }
  }

  await browser.close();

  // ── Summary ───────────────────────────────────────────────────────────────
  console.log(`\n${"─".repeat(55)}`);
  console.log(`✅ Captured : ${results.success.length} / ${SCREENS.length} screens`);
  if (results.failed.length) {
    console.log(`❌ Failed   : ${results.failed.length}`);
    results.failed.forEach(({ screenId, error }) => console.log(`   • ${screenId}: ${error}`));
  }
  console.log(`\n📁 ${OUTPUT_DIR}`);
  console.log(`${"─".repeat(55)}\n`);

  fs.writeFileSync(
    path.join(OUTPUT_DIR, "0_summary.json"),
    JSON.stringify({ timestamp: new Date().toISOString(), total: SCREENS.length, captured: results.success.length, success: results.success, failed: results.failed }, null, 2)
  );
  console.log(`📄 Summary written to: 0_summary.json\n`);
}

main().catch((err) => { console.error("Fatal:", err); process.exit(1); });
