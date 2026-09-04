import fs from "fs";

const dict = JSON.parse(fs.readFileSync("scripts/full_gujarati_dict.json", "utf8"));

// Lowercase map
const lowerMap = {};
for (const [k, v] of Object.entries(dict)) {
  lowerMap[k.toLowerCase()] = v;
}

// Convert numbers
export function toGujaratiNum(n) {
  if (n === null || n === undefined) return "";
  return String(n).replace(/[0-9]/g, (d) => "૦૧૨૩૪૫૬૭૮૯"[+d]);
}

// Sort keys by length descending for greedy substring replacement
const sortedKeys = Object.keys(dict)
  .filter(k => k.length >= 3 && !/^[0-9\s]+$/.test(k))
  .sort((a, b) => b.length - a.length);

export function translateText(text, lang = "gu") {
  if (!text || typeof text !== "string") return "";
  if (lang === "en") return text;

  const trimmed = text.trim();
  if (!trimmed) return text;

  // 1. Exact match
  if (dict[text]) return toGujaratiNum(dict[text]);
  if (dict[trimmed]) {
    const res = toGujaratiNum(dict[trimmed]);
    return text.replace(trimmed, res);
  }

  // 2. Lowercase match
  if (lowerMap[trimmed.toLowerCase()]) {
    const res = toGujaratiNum(lowerMap[trimmed.toLowerCase()]);
    return text.replace(trimmed, res);
  }

  // 3. Substring replacement for known phrases
  let translated = text;
  for (const key of sortedKeys) {
    if (translated.includes(key)) {
      translated = translated.split(key).join(dict[key]);
    }
  }

  // 4. Convert any remaining numbers
  translated = toGujaratiNum(translated);

  return translated;
}

// Test sample cases
const tests = [
  "Ahmed Bilal",
  "Qari Saeed Ahmed",
  "₹1,200",
  "MD-001",
  "+91 98765 43210",
  "Attendance: 94%",
  "Due: Tomorrow",
  "Madrasa will remain closed from 15th to 20th June on account of Eid-ul-Adha. All classes resume on 21st June InshaAllah.",
  "Fee payment reminder: August fees due",
  "8 years · Morning & Afternoon",
  "Term 1 Final Written & Oral Examinations",
  "Surah Al-Baqarah – Verses 1–10",
  "Class / Level",
  "Total Students",
  "Fees Collected"
];

for (const t of tests) {
  console.log(`EN: "${t}"`);
  console.log(`GU: "${translateText(t, 'gu')}"\n`);
}
