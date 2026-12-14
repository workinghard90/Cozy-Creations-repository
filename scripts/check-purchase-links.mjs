import { readFileSync } from "node:fs";
const catalog = readFileSync("src/data/catalog.ts", "utf8");
const detail = readFileSync("src/routes/books/$collection/$product.tsx", "utf8");
const problems = [];
if (!detail.includes('product.status === "available" ? product.amazonUrl : undefined')) problems.push("Purchase URL must require available status");
if (!detail.includes("href={purchaseUrl}")) problems.push("Buy link must use guarded URL");
if (!detail.includes("const purchaseActions = purchaseUrl && (") || !detail.includes("{purchaseUrl ? (")) problems.push("Buy button must use guarded URL");
if (!detail.includes("{!purchaseUrl ? <p")) problems.push("Unavailable purchase copy must use guarded URL");
const blocks = catalog.split(/\n  \{\n    id: "/).slice(1);
for (const block of blocks) {
  const id = block.split('"')[0];
  const status = block.match(/\bstatus:\s*"([^"]+)"/)?.[1];
  const amazonUrl = block.match(/^\s*amazonUrl:\s*"([^"]+)"/m)?.[1];
  if (status === "available" && !amazonUrl) problems.push(id + " marked available without Amazon URL");
  if (amazonUrl && !/^https:\/\/(www\.)?amazon\.[a-z.]+\//.test(amazonUrl)) problems.push(id + " has invalid Amazon domain");
}
const shop = readFileSync("src/routes/shop.tsx", "utf8");
const tools = readFileSync("src/routes/digital-tools.tsx", "utf8");
const card = readFileSync("src/components/ToolkitCard.tsx", "utf8");
if (![shop, tools].every((source) => source.includes("<ToolkitCard />"))) problems.push("Toolkit purchase card must appear on Shop and Digital Tools");
const toolkitUrl = card.match(/^const toolkitUrl = "([^"]+)";$/m)?.[1];
if (toolkitUrl !== "https://payhip.com/b/yP0NK") problems.push("Toolkit must use its approved Payhip listing URL");
if (!card.includes("<a href={toolkitUrl}")) problems.push("Toolkit CTA must use the dedicated Payhip URL");
if (problems.length) {
  problems.forEach((message) => console.error("FAIL:", message));
  process.exitCode = 1;
} else {
  console.log("PASS: Amazon purchase guards and the dedicated Toolkit Payhip link are valid");
}
