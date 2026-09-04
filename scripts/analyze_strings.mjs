import fs from "fs";

const app = fs.readFileSync("src/app/App.tsx", "utf8");
const trans = fs.readFileSync("src/app/translations.tsx", "utf8");

const dictMatches = [...trans.matchAll(/"([^"]+)":\s*"([^"]+)"/g)].map(m => m[1]);
const dictSet = new Set(dictMatches);

// Extract all string literals in App.tsx
const allStringMatches = [...app.matchAll(/"([^"\n]{2,120})"/g), ...app.matchAll(/'([^'\n]{2,120})'/g)]
  .map(m => m[1].trim())
  .filter(s => {
    if (/^[a-z0-9\-\_\:\.\/]+$/i.test(s) && (s.includes("/") || s.includes("px") || s.includes("#") || s.startsWith("text-") || s.startsWith("bg-") || s.startsWith("p-") || s.startsWith("w-") || s.startsWith("h-") || s.startsWith("flex") || s.startsWith("grid") || s.startsWith("rounded") || s.startsWith("border"))) return false;
    if (/^[0-9\s\.\,\-\:\/]+$/.test(s)) return false;
    return /[A-Za-z]/.test(s) && s.length > 1;
  });

const jsxTextMatches = [...app.matchAll(/>([^<>{}\n]+)</g)]
  .map(m => m[1].trim())
  .filter(s => s.length > 1 && /[A-Za-z]/.test(s) && !/^[0-9\s\.\,\-\:\/]+$/.test(s));

const allUnique = [...new Set([...allStringMatches, ...jsxTextMatches])].sort();

const missing = allUnique.filter(s => !dictSet.has(s));

fs.writeFileSync("scripts/extracted_strings.json", JSON.stringify(missing, null, 2));
console.log(`Total missing string phrases: ${missing.length}`);


