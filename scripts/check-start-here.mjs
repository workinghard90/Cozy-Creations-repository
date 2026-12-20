// Start Here guard: public pages must never leak post-purchase web-app
// links or the draft/unreleased Small Business Toolkit, and every live
// product in the generated data must have a sitemap entry.
import { readFileSync } from "node:fs";

const data = readFileSync("src/data/startHere.ts", "utf8");
const sitemap = readFileSync("public/sitemap.xml", "utf8");
const failures = [];

for (const banned of ["expo.app", "small-business-toolkit", "pwa_url"]) {
  if (data.includes(banned)) failures.push(`startHere.ts contains banned: ${banned}`);
}
const ids = [...data.matchAll(/"id": "([^"]+)"/g)].map((m) => m[1]);
if (ids.length === 0) failures.push("no products in startHere.ts");
for (const id of ids) {
  if (!sitemap.includes(`https://cozycreationsbyautumn.com/start-here/${id}`)) {
    failures.push(`sitemap missing /start-here/${id}`);
  }
}
if (!sitemap.includes("https://cozycreationsbyautumn.com/start-here</loc>")) {
  failures.push("sitemap missing /start-here");
}
for (const required of ["Back up your records", "Get help"]) {
  const route = readFileSync("src/routes/start-here/$product.tsx", "utf8");
  if (!route.includes(required)) failures.push(`product route missing: ${required}`);
}

if (failures.length) {
  console.error("FAIL start-here:\n" + failures.join("\n"));
  process.exit(1);
}
console.log(`PASS: Start Here ${ids.length} products, no leaks, sitemap complete`);
