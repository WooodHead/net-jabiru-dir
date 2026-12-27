const BASE = "https://netjabiru.windseed.app";
const mode = process.argv[2] || "verify";
let pass = 0; let fail = 0;
async function check(name, fn) { try { await fn(); console.log(`[PASS] ${name}`); pass++; } catch (e) { console.error(`[FAIL] ${name}: ${e.message}`); fail++; } }
async function runVerify() {
  const pages = [
    "/", "/zh", "/ja", "/de", "/es", "/zh-tw", "/ko", "/fr",
    "/compare", "/compare/prtg-500-vs-domotz-msp", "/compare/twingate-teams-vs-firezone-team",
    "/scenarios", "/tools/domotz-msp", "/tools/splynx-400", "/tools/oss-zabbix",
    "/guides", "/guides/network-monitoring-snmp-pricing-2026", "/zh/guides/open-source-network-monitoring-routing-repos-2026",
    "/oss", "/pricing", "/submit", "/account",
  ];
  for (const p of pages) {
    await check(`page ${p}`, async () => { const r = await fetch(`${BASE}${p}`); if (r.status !== 200) throw new Error(`HTTP ${r.status}`); if (!(await r.text()).includes("NetJabiru")) throw new Error("Missing brand"); });
  }
  await check("health", async () => { const d = await fetch(`${BASE}/api/health`).then((r) => r.json()); if (d.productId !== "net-jabiru-dir" || d.count !== 152) throw new Error(JSON.stringify(d)); });
  await check("catalog", async () => { const d = await fetch(`${BASE}/api/catalog`).then((r) => r.json()); if (d.count !== 152) throw new Error(`count=${d.count}`); });
  await check("sample-xlsx", async () => { const r = await fetch(`${BASE}/api/export/sample`); if (r.status !== 200 || (await r.arrayBuffer()).byteLength < 2000) throw new Error(`HTTP ${r.status}`); });
  await check("workbook-auth-gate", async () => { const r = await fetch(`${BASE}/api/export/workbook`); if (r.status !== 401) throw new Error(`HTTP ${r.status}`); });
  await check("404-route", async () => { const r = await fetch(`${BASE}/this-route-does-not-exist-404-check`); if (r.status !== 404) throw new Error(`HTTP ${r.status}`); });
  await check("favicon-204", async () => { const r = await fetch(`${BASE}/favicon.ico`); if (r.status !== 204) throw new Error(`HTTP ${r.status}`); });
  await check("robots-txt", async () => { const t = await fetch(`${BASE}/robots.txt`).then((r) => r.text()); if (!t.includes("sitemap.xml")) throw new Error("Missing sitemap ref"); });
  await check("sitemap-xml", async () => { const n = ((await fetch(`${BASE}/sitemap.xml`).then((r) => r.text())).match(/<loc>/g) || []).length; if (n !== 3050) throw new Error(`loc=${n}`); });
  await check("discovered", async () => { const d = await fetch(`${BASE}/api/discovered`).then((r) => r.json()); if (!d.ok || !Array.isArray(d.items) || d.items.length < 1) throw new Error("Empty discovered"); });
}
async function runIntegration() {
  await check("legacy-lang-301", async () => { const r = await fetch(`${BASE}/?lang=zh`, { redirect: "manual" }); if (r.status !== 301) throw new Error(`HTTP ${r.status}`); });
  await check("checkout-guest-401", async () => { const r = await fetch(`${BASE}/api/account/checkout`, { method: "POST", headers: { "Content-Type": "application/json", Origin: BASE }, body: JSON.stringify({ plan: "pro", productId: "net-jabiru-dir" }) }); if (r.status !== 401) throw new Error(`HTTP ${r.status}`); });
  await check("budgets-guest-401", async () => { const r = await fetch(`${BASE}/api/budgets`); if (r.status !== 401) throw new Error(`HTTP ${r.status}`); });
  await check("cross-origin-403", async () => { const r = await fetch(`${BASE}/api/events`, { method: "POST", headers: { "Content-Type": "application/json", Origin: "https://evil.example.com" }, body: JSON.stringify({ event: "directory_visit" }) }); if (r.status !== 403) throw new Error(`HTTP ${r.status}`); });
  await check("bad-submission-400", async () => { const r = await fetch(`${BASE}/api/submissions`, { method: "POST", headers: { "Content-Type": "application/json", Origin: BASE }, body: JSON.stringify({ toolName: "x" }) }); if (r.status !== 400) throw new Error(`HTTP ${r.status}`); });
}
if (mode === "integration") await runIntegration(); else await runVerify();
console.log(`SUMMARY pass=${pass} fail=${fail}`);
if (fail > 0) process.exit(1);
