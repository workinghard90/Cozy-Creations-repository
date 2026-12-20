// C06 public help desk checks. Run: node scripts/check-companion-help.mjs
// Asserts coverage from the public knowledge pack and that no private /
// post-purchase / owner material can leak through an answer.
import assert from "node:assert/strict";
import { answerCompanion, QUICK_QUESTIONS } from "../src/components/companionHelp.ts";

const during = new Date("2026-12-19T12:00:00Z");
const after = new Date("2027-01-15T12:00:00Z");
const cases = [
  ["Turn vs Toolkit — which one?", /do not sync/, /n1Ope/],
  ["difference between ReadyToTurn and ReadyToRoll", /properties[\s\S]*vehicles/, /\/shop/],
  ["ReadyToRoll or the vehicle logbook?", /digital[\s\S]*printed/, /books-and-logbooks/],
  ["Start Here", /1\) Open[\s\S]*2\) Back up[\s\S]*3\) Get help/, /mailto:/],
  ["how do I install on iPhone", /buyer files[\s\S]*Add to Home Screen/, null],
  ["new phone, how do I move records", /Export a backup[\s\S]*restore/, null],
  ["can I uninstall to update Android", /Back up first[\s\S]*never uninstall/i, null],
  ["records already open in another tab", /keep just one open[\s\S]*Don't clear/, null],
  ["I cleared browser data, recover my records", /can't recover[\s\S]*backup file/i, /mailto:/],
  ["lost my download", /Don't buy it again[\s\S]*purchase/, /mailto:/],
  ["form won't print", /PDF app[\s\S]*copy/, /mailto:/],
  ["Amazon shipping damaged book", /Amazon's order help/, null],
  ["does it work offline", /isn't guaranteed/, null],
  ["free sample", /free/, /n1Ope/],
  ["What's ReadyToTurn?", /\$19\.99 one-time/, /3J4zV/],
  ["What's ReadyToRoll?", /\$19\.99 one-time/, /cS97j/],
  ["What's in the Toolkit?", /five reusable/, /yP0NK/],
  ["small business toolkit price", /isn't released yet/, null],
  ["mileage logbook standard or compact", /\$9\.99 each/, null],
  ["vehicle logbook paperback or hardcover", /\$15\.99/, null],
  ["children's coloring books", /Books & Logbooks/, null],
  ["prices and subscription", /no subscription[\s\S]*ProductLaunchSale/, /\/shop/],
  ["refund", /30-day any-reason/, /mailto:/],
  ["where is my data, cloud sync account", /No account[\s\S]*device\/browser/, null],
  ["contact human support", /one support inbox[\s\S]*never send your password/, /mailto:/],
  ["what do you sell", /ReadyToTurn/, /\/shop/],
  ["zxqv unrelated question", /won't guess/, /mailto:/],
];
let n = 0;
for (const [q, textRe, linkRe] of cases) {
  const a = answerCompanion(q, during);
  assert.match(a.text, textRe, q);
  if (linkRe) assert.match(a.link?.href ?? "", linkRe, q);
  n++;
}
// Sale code must stop being claimed after Dec 31, 2026.
assert.doesNotMatch(answerCompanion("Toolkit price sale code", after).text, /ProductLaunchSale/);
assert.doesNotMatch(answerCompanion("prices", after).text, /ProductLaunchSale/);
// Quick chips all answer (no fallback).
for (const q of QUICK_QUESTIONS) assert.doesNotMatch(answerCompanion(q, during).text, /won't guess/, q);
// Leak tripwires across a broad probe set.
const probes = [...cases.map((c) => c[0]), ...QUICK_QUESTIONS, "expo link", "owner sales records", "password"];
for (const q of probes) {
  const a = answerCompanion(q, during);
  const blob = a.text + " " + (a.link?.href ?? "");
  assert.doesNotMatch(blob, /expo\.app|cozy-maintenance|cozy-auto-care/i, `post-purchase leak: ${q}`);
  assert.doesNotMatch(blob, /ops-record|needs_attention|Check-18|keystore/i, `private leak: ${q}`);
}
console.log(`OK: companion help ${n} cases + sale expiry + ${QUICK_QUESTIONS.length} quick chips, no leaks`);
