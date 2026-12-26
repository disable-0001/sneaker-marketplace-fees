import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import DATA from "./docs/data.js";
import { compare, number, payout } from "./docs/payout.js";
assert.deepEqual(["250", "249,99", "1.250", " 250.5 €", "", "x"].map(number), [250, 249.99, 1250, 250.5, null, null]);
for (const c of Object.values(DATA)) for (const p of Object.values(c)) for (const [price, pay] of p) assert.equal(payout(p, price), pay);
// The page and payout.py give the same result.
for (const [c, price] of [["ES", 220], ["DE", 333], ["US", 150]]) {
  const py = execFileSync("python", ["payout.py", price, "--country", c], { encoding: "utf8" });
  for (const [k, p] of Object.entries(DATA[c])) if (p.length) assert.ok(py.includes(payout(p, price).toFixed(2)), `${c} ${k}`);
}
const r = compare(DATA.NL, { "StockX|Level 1": 250, "Alias / GOAT|Rating 90+": 260, "eBay|Business seller": 250, "WeTheNew|Bank transfer": 90 });
assert.deepEqual(r, { rows: [{ site: "GOAT / Alias", value: 222.4 }, { site: "StockX", value: 215 }], skipped: [{ site: "eBay", why: "missing" }, { site: "WeTheNew", why: "range" }] });
console.log("ok");
