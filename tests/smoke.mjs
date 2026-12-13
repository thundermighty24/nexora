import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync("index.html", "utf8");
const app = readFileSync("app.js", "utf8");
const css = readFileSync("styles.css", "utf8");

const checks = [
  ["marketplace page title", /<title>NEXORA — Digital Marketplace<\/title>/.test(html)],
  ["public storefront container", /id="publicStorefront"/.test(html)],
  ["public catalogue loader", /get_public_store_products/.test(app)],
  ["buyer purchase action", /data-purchase/.test(app)],
  ["seller test approval action", /data-verify-purchase|data-seller-approve/.test(app)],
  ["private download function call", /nexora-product-download/.test(app)],
  ["owner finance panel", /ownerFinancePanel/.test(html) && /renderNexoraOwnerFinance/.test(app)],
  ["test-only purchase mode", /payment_method:"test_mode"/.test(app)],
  ["no live payment collection prompt", !/If you have already paid the seller/.test(app)],
  ["public catalogue responsive styling", /\.public-product-grid/.test(css) && /@media\(max-width:680px\)/.test(css)],
  ["explicit no-money purchase confirmation", /No payment will be collected or transferred/.test(app)],
];

for (const [name, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
}
assert.ok(checks.every(([, ok]) => ok), "NEXORA smoke checks failed");
