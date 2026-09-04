/**
 * make-pdf.mjs
 * Combines all screenshots from pdf-screens/ into a single PDF file.
 * Usage: node make-pdf.mjs
 */

import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SCREENS_DIR = path.join(__dirname, "pdf-screens");
const OUT_PDF = path.join(__dirname, "Markaz_Digital_UI_Screens.pdf");

// Phone dimensions in points (1pt = 1/72 inch)
// 390×844 px at 96dpi → convert to points: px * 72/96
const W = 390 * 72 / 96;   // ≈ 292.5 pt
const H = 844 * 72 / 96;   // ≈ 633 pt

// Page size: A4 portrait with phone centered
const PAGE_W = 595.28;  // A4 width in points
const PAGE_H = 841.89;  // A4 height in points
const MARGIN = 40;
const LABEL_H = 22;

// Scale phone to fit within A4 page with margins
const AVAIL_W = PAGE_W - MARGIN * 2;
const AVAIL_H = PAGE_H - MARGIN * 2 - LABEL_H;
const SCALE = Math.min(AVAIL_W / W, AVAIL_H / H);
const PHONE_W = W * SCALE;
const PHONE_H = H * SCALE;
const X = (PAGE_W - PHONE_W) / 2;
const Y = MARGIN + LABEL_H + (AVAIL_H - PHONE_H) / 2;

async function main() {
  // Get all PNG files sorted
  const pngs = fs
    .readdirSync(SCREENS_DIR)
    .filter((f) => f.endsWith(".png") && !f.startsWith("0_"))
    .sort();

  if (pngs.length === 0) {
    console.error("❌ No PNG files found in pdf-screens/");
    process.exit(1);
  }

  console.log(`\n📄 Markaz Digital – PDF Generator`);
  console.log(`📁 Input  : ${SCREENS_DIR}`);
  console.log(`📋 Screens: ${pngs.length}`);
  console.log(`📄 Output : ${OUT_PDF}\n`);

  const doc = new PDFDocument({
    size: [PAGE_W, PAGE_H],
    margin: 0,
    info: {
      Title: "Markaz Digital – UI Screens",
      Author: "Markaz Digital",
      Subject: "All App Screens UI Documentation",
    },
  });

  const stream = fs.createWriteStream(OUT_PDF);
  doc.pipe(stream);

  for (let i = 0; i < pngs.length; i++) {
    const filename = pngs[i];
    const filepath = path.join(SCREENS_DIR, filename);

    // Generate a human-readable label from the filename
    const label = filename
      .replace(/^\d+_/, "")   // remove leading number
      .replace(/\.png$/, "")  // remove extension
      .split("_")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

    if (i > 0) doc.addPage();

    // Light gray background
    doc.rect(0, 0, PAGE_W, PAGE_H).fill("#F5F5F0");

    // Screen number + label at top
    doc
      .fill("#1A1A1A")
      .font("Helvetica-Bold")
      .fontSize(11)
      .text(`${String(i + 1).padStart(2, "0")}  ${label}`, MARGIN, MARGIN, {
        width: PAGE_W - MARGIN * 2,
        align: "center",
      });

    // Draw subtle phone shadow
    doc
      .rect(X + 3, Y + 3, PHONE_W, PHONE_H)
      .fill("#00000015");

    // Draw phone screenshot
    doc.image(filepath, X, Y, { width: PHONE_W, height: PHONE_H });

    // Draw thin border around phone
    doc
      .rect(X, Y, PHONE_W, PHONE_H)
      .lineWidth(1)
      .stroke("#CCCCCC");

    process.stdout.write(`[${String(i + 1).padStart(2, "0")}/${pngs.length}] ${label} ✅\n`);
  }

  doc.end();

  await new Promise((resolve, reject) => {
    stream.on("finish", resolve);
    stream.on("error", reject);
  });

  const sizeMB = (fs.statSync(OUT_PDF).size / 1024 / 1024).toFixed(1);
  console.log(`\n${"─".repeat(55)}`);
  console.log(`✅ PDF created successfully!`);
  console.log(`📄 File  : ${OUT_PDF}`);
  console.log(`📦 Size  : ${sizeMB} MB`);
  console.log(`📋 Pages : ${pngs.length}`);
  console.log(`${"─".repeat(55)}\n`);
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
