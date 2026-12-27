import assert from "node:assert/strict";
import test from "node:test";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, ITEM_MAP, TOTAL_OSS_FORKS, TOTAL_OSS_STARS, commercialItems, estimateMonthlyUsd, freemiumItems, items, ossItems, quoteItems } from "../src/lib/catalog";
import { buildNetworkWorkbook } from "../src/lib/workbook";
import { createApiApp } from "../src/worker/api";

test("catalog counts match exact 152-item distribution", () => {
  assert.equal(items.length, 152);
  assert.equal(commercialItems.length, 40);
  assert.equal(freemiumItems.length, 8);
  assert.equal(ossItems.length, 23);
  assert.equal(quoteItems.length, 81);
  assert.equal(COMPARE_PAIRS.length, 32);
  assert.equal(BUDGET_SCENARIOS.length, 24);
  assert.equal(TOTAL_OSS_STARS, 462201);
  assert.equal(TOTAL_OSS_FORKS, 47763);
});
test("all compare pairs and budget scenarios resolve valid slugs", () => {
  for (const p of COMPARE_PAIRS) { assert.ok(ITEM_MAP[p.a], `Missing ${p.a}`); assert.ok(ITEM_MAP[p.b], `Missing ${p.b}`); }
  for (const sc of BUDGET_SCENARIOS) { for (const s of sc.stack) assert.ok(ITEM_MAP[s], `Missing ${s}`); }
});
test("flat, site_pack, device_rate, per_user, annual flex, OSS, free, and quote formulas calculate accurately", () => {
  assert.equal(estimateMonthlyUsd(ITEM_MAP["prtg-500"], { devices: 120, sites: 8, users: 25, cycle: 12 }), 200);
  assert.equal(estimateMonthlyUsd(ITEM_MAP["prtg-500"], { devices: 120, sites: 8, users: 25, cycle: 1 }), 240);
  assert.equal(estimateMonthlyUsd(ITEM_MAP["domotz-msp"], { devices: 120, sites: 8, users: 25, cycle: 12 }), 280);
  assert.equal(estimateMonthlyUsd(ITEM_MAP["unimus-std"], { devices: 100, sites: 4, users: 10, cycle: 12 }), 58);
  assert.equal(estimateMonthlyUsd(ITEM_MAP["twingate-teams"], { devices: 120, sites: 4, users: 10, cycle: 12 }), 50);
  assert.equal(estimateMonthlyUsd(ITEM_MAP["tailscale-personal"], { devices: 120, sites: 4, users: 10, cycle: 12 }), 0);
  assert.equal(estimateMonthlyUsd(ITEM_MAP["oss-zabbix"], { devices: 120, sites: 4, users: 10, cycle: 12 }), 0);
  assert.equal(estimateMonthlyUsd(ITEM_MAP["solarwinds-npm"], { devices: 120, sites: 4, users: 10, cycle: 12 }), null);
});
test("xlsx workbook exports valid bytes for sample and full tiers", () => {
  const sample = buildNetworkWorkbook({ pro: false, inputs: { devices: 120, sites: 8, users: 25, cycle: 12 } });
  const full = buildNetworkWorkbook({ pro: true, inputs: { devices: 120, sites: 8, users: 25, cycle: 12 } });
  assert.ok(sample.byteLength > 2000 && full.byteLength > sample.byteLength);
  assert.equal(full[0], 0x50); assert.equal(full[1], 0x4b);
});
test("health endpoint returns net-jabiru-dir metadata", async () => {
  const hj = (await (await createApiApp().request("https://netjabiru.windseed.app/api/health")).json()) as { productId: string; count: number; priced: number };
  assert.equal(hj.productId, "net-jabiru-dir"); assert.equal(hj.count, 152); assert.equal(hj.priced, 48);
});
test("guest workbook and budgets endpoints require auth", async () => {
  const app = createApiApp();
  assert.equal((await app.request("https://netjabiru.windseed.app/api/export/workbook")).status, 401);
  assert.equal((await app.request("https://netjabiru.windseed.app/api/budgets")).status, 401);
});
test("sample export returns xlsx headers", async () => {
  const r = await createApiApp().request("https://netjabiru.windseed.app/api/export/sample?devices=250&sites=10");
  assert.equal(r.status, 200); assert.ok((r.headers.get("Content-Type") || "").includes("spreadsheetml"));
});
test("submissions reject malformed payloads", async () => {
  const r = await createApiApp().request("https://netjabiru.windseed.app/api/submissions", { method: "POST", headers: { Origin: "https://netjabiru.windseed.app", Host: "netjabiru.windseed.app", "Content-Type": "application/json" }, body: JSON.stringify({ toolName: "x" }) });
  assert.equal(r.status, 400);
});
test("cross-origin writes return 403 while empty logout returns 200", async () => {
  const app = createApiApp();
  assert.equal((await app.request("https://netjabiru.windseed.app/api/events", { method: "POST", headers: { Origin: "https://evil.example.com", Host: "netjabiru.windseed.app", "Content-Type": "application/json" }, body: JSON.stringify({ event: "directory_visit" }) })).status, 403);
  assert.equal((await app.request("https://netjabiru.windseed.app/api/account/logout", { method: "POST", headers: { Origin: "https://netjabiru.windseed.app", Host: "netjabiru.windseed.app" } })).status, 200);
});
