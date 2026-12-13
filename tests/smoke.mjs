import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync("index.html", "utf8");
const app = readFileSync("app.js", "utf8");
const css = readFileSync("styles.css", "utf8");

const checks = [
  ["NEXORA Main Hub page title", /<title>NEXORA — Your Digital Workspace<\/title>/.test(html)],
  ["public Main Hub", /id="nexoraPublicHub"/.test(html)],
  ["six service entry cards", (html.match(/data-hub-service=/g) || []).length === 6],
  ["workspace has clear service descriptions", /id="sectionDescription"/.test(html) && /const descriptions=\{licenses:/.test(app)],
  ["website monitor minimum interval matches database constraint", !/option value="1">Every hour/.test(html) && app.includes('check_interval_hours:Math.max(6,Number(f.get("check_interval_hours"))||24)')],
  ["public tutorials and rules", /hub-learning/.test(html) && /hub-rules/.test(html)],
  ["public theme selector with five themes", /id="publicThemePicker"/.test(html) && (html.match(/<option value="(?:violet|gold|ocean|emerald|pearl)">/g) || []).length >= 5],
  ["learning resource search", /id="hubSearch"/.test(html) && /initPublicHubSearch/.test(app)],
  ["five named theme palettes", ["Midnight Violet","Obsidian Gold","Arctic Ocean","Emerald Luxe","Pearl Light"].every((name)=>html.includes(name))],
  ["signup rules acceptance", /acceptRules/.test(html) && /nexora_rules_accepted_at/.test(app)],
  ["service-specific friendly sign-in", /id="authSubtitle"/.test(html) && /NEXORA_SERVICES/.test(app) && /service-auth-card/.test(css)],
  ["public hub is default entry", /id="authTop" class="top auth-top hidden"/.test(html) && /class="card hidden" id="authCard"/.test(html)],
  ["marketplace shown only for marketplace selection", /class="public-storefront hidden"/.test(html) && /classList\.toggle\("hidden",service!=="store"\)/.test(app)],
  ["compact security reminder", /auth-security-note/.test(html) && /auth-security-note/.test(css)],
  ["return to public Main Hub", /id="backToHub"/.test(html) && /backToHub/.test(app)],
  ["hide unrelated marketplace on service entry", app.includes('$("publicStorefront").classList.add("hidden")')],
  ["public storefront container", /id="publicStorefront"/.test(html)],
  ["public catalogue loader", /get_public_store_products/.test(app)],
  ["buyer purchase action", /data-purchase/.test(app)],
  ["seller test approval action", /data-verify-purchase|data-seller-approve/.test(app)],
  ["private download function call", /nexora-product-download/.test(app)],
  ["owner finance panel", /ownerFinancePanel/.test(html) && /renderNexoraOwnerFinance/.test(app)],
  ["hybrid pricing defaults and commission kept separate", /marketplace_pricing_settings/.test(app) && /default_pricing_model/.test(app) && /commission_rate_bps/.test(app)],
  ["owner product pricing controls use protected RPC", /nexora_admin_list_product_pricing/.test(app) && /nexora_admin_set_product_pricing/.test(app)],
  ["markup preview and mobile pricing layout", /New customer price/.test(app) && /\.pricing-product-row/.test(css)],
  ["test-only purchase mode", /payment_method:"test_mode"/.test(app)],
  ["no live payment collection prompt", !/If you have already paid the seller/.test(app)],
  ["public catalogue responsive styling", /\.public-product-grid/.test(css) && /@media\(max-width:680px\)/.test(css)],
  ["explicit no-money purchase confirmation", /No payment will be collected or transferred/.test(app)],
];

for (const [name, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
}
assert.ok(checks.every(([, ok]) => ok), "NEXORA smoke checks failed");
