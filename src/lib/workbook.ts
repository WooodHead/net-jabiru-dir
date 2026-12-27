import { BUDGET_SCENARIOS, CATEGORIES, ITEM_MAP, clampInputs, estimateMonthlyUsd, items, type CatalogItem, type NetworkInputs } from "./catalog";
import { BRAND_NAME, PROD_ORIGIN, VERIFIED_DATE } from "./constants";
import { buildXlsxBytes, type Cell } from "./xlsx";

function excelFormulaFor(it: CatalogItem): string | null {
  const mult = /annual/i.test(it.billingBasis) && !/one-time/i.test(it.billingBasis) ? "IF(Inputs!$B$5=1,1.2,1)" : "1";
  if (it.formula === "quote") return null;
  if (it.formula === "oss" || it.formula === "free") return "0";
  if (it.formula === "flat") return `ROUND(${it.base}*${mult},2)`;
  if (it.formula === "device_rate") return `ROUND(MAX(${it.base},${it.rate}*Inputs!$B$2)*${mult},2)`;
  if (it.formula === "site_pack") return `ROUND(${it.base}*Inputs!$B$3*${mult},2)`;
  if (it.formula === "per_user") return `ROUND(MAX(${it.base},${it.rate}*Inputs!$B$4)*${mult},2)`;
  return null;
}

export function buildNetworkWorkbook({ pro, inputs }: { pro: boolean; inputs: Partial<NetworkInputs> }): Uint8Array {
  const s = clampInputs(inputs);
  const rowsList = pro ? items : items.slice(0, 12);
  const inputRows: Cell[][] = [
    [{ v: "Parameter", s: 1 }, { v: "Value", s: 1 }, { v: "Notes", s: 1 }],
    [{ v: "Managed devices", s: 0 }, { v: s.devices, s: 0 }, { v: "Routers, switches, firewalls, or endpoints monitored", s: 0 }],
    [{ v: "Sites / collectors", s: 0 }, { v: s.sites, s: 0 }, { v: "Branch offices, POPs, or client sites", s: 0 }],
    [{ v: "VPN / admin seats", s: 0 }, { v: s.users, s: 0 }, { v: "Zero-trust VPN users, admins, or 802.1X seats", s: 0 }],
    [{ v: "Billing cycle (12=annual, 1=mo)", s: 0 }, { v: s.cycle, s: 0 }, { v: "Set 12 for annual billing, 1 for +20% monthly-flex on annual plans", s: 0 }],
    [{ v: "Directory", s: 0 }, { v: BRAND_NAME, s: 0 }, { v: `${PROD_ORIGIN} (verified ${VERIFIED_DATE})`, s: 0 }],
  ];
  const lastRow = rowsList.length + 1;
  const modelRows: Cell[][] = [
    [{ v: "Pricing Tier", s: 1 }, { v: "Count", s: 1 }, { v: "Share", s: 1 }, { v: "Billing Pattern", s: 1 }],
    ...["commercial", "freemium", "oss", "quote"].map((m, idx) => {
      const r = idx + 2;
      const cnt = rowsList.filter((x) => x.tier === m).length;
      return [
        { v: m, s: 0 },
        { f: `COUNTIF('All Tools'!$D$2:$D$${lastRow},"${m}")`, v: cnt, s: 0 },
        { f: `IF($B$6=0,0,ROUND(B${r}/$B$6,4))`, v: rowsList.length ? Math.round((cnt / rowsList.length) * 10000) / 10000 : 0, s: 0 },
        { v: m === "commercial" ? "Published 2026 rate (USD/EUR)" : m === "freemium" ? "$0 free starter tier" : m === "oss" ? "Active SPDX GitHub repo" : "Custom enterprise quote", s: 0 },
      ];
    }),
    [{ v: "Total", s: 2 }, { f: "SUM(B2:B5)", v: rowsList.length, s: 2 }, { f: "SUM(C2:C5)", v: 1, s: 2 }, { v: pro ? "Full 152-tool directory" : "12-row free sample", s: 2 }],
  ];
  const toolRows: Cell[][] = [
    [{ v: "Slug", s: 1 }, { v: "Tool / Plan", s: 1 }, { v: "Category", s: 1 }, { v: "Tier", s: 1 }, { v: "Billing Basis", s: 1 }, { v: "Published Rate", s: 1 }, { v: "Formula", s: 1 }, { v: "Base / Unit USD", s: 1 }, { v: "Est. $/mo", s: 1 }, { v: "Annual $/yr", s: 1 }, { v: "$ / Device", s: 1 }, { v: "$ / Seat", s: 1 }, { v: "GitHub Stars", s: 1 }, { v: "Notes / License", s: 1 }, { v: "Pricing URL", s: 1 }],
    ...rowsList.map((it, idx) => {
      const r = idx + 2; const fx = excelFormulaFor(it); const val = estimateMonthlyUsd(it, s);
      return [
        { v: it.slug, s: 0 }, { v: it.name, s: 0 }, { v: it.category, s: 0 }, { v: it.tier, s: 0 },
        { v: it.billingBasis, s: 0 }, { v: it.pricingLabel, s: 0 }, { v: it.formula, s: 0 }, { v: it.base || it.rate, s: 3 },
        fx !== null && val !== null ? { f: fx, v: val, s: 3 } : { v: "Quote", s: 0 },
        fx !== null && val !== null ? { f: `ROUND(I${r}*12,2)`, v: Math.round(val * 12 * 100) / 100, s: 3 } : { v: "Quote", s: 0 },
        fx !== null && val !== null ? { f: `IF(Inputs!$B$2=0,0,ROUND(I${r}/Inputs!$B$2,2))`, v: Math.round((val / Math.max(1, s.devices)) * 100) / 100, s: 3 } : { v: "Quote", s: 0 },
        fx !== null && val !== null ? { f: `IF(Inputs!$B$4=0,0,ROUND(I${r}/Inputs!$B$4,2))`, v: Math.round((val / Math.max(1, s.users)) * 100) / 100, s: 3 } : { v: "Quote", s: 0 },
        { v: it.stars ?? "", s: 0 }, { v: it.unitNote, s: 0 }, { v: it.pricingUrl, s: 0 },
      ];
    }),
  ];
  const catRows: Cell[][] = [
    [{ v: "Category", s: 1 }, { v: "Count", s: 1 }, { v: "Priced", s: 1 }, { v: "Open Source", s: 1 }],
    ...CATEGORIES.map((cat) => {
      const sub = rowsList.filter((x) => x.category === cat);
      return [{ v: cat, s: 0 }, { v: sub.length, s: 0 }, { v: sub.filter((x) => x.tier === "commercial" || x.tier === "freemium").length, s: 0 }, { v: sub.filter((x) => x.tier === "oss").length, s: 0 }];
    }),
  ];
  const scenRows: Cell[][] = [
    [{ v: "Scenario", s: 1 }, { v: "Devices", s: 1 }, { v: "Sites", s: 1 }, { v: "Seats", s: 1 }, { v: "Stack", s: 1 }, { v: "Est. $/mo", s: 1 }, { v: "Est. $/yr", s: 1 }],
    ...(pro ? BUDGET_SCENARIOS : BUDGET_SCENARIOS.slice(0, 6)).map((sc, idx) => {
      const r = idx + 2;
      const tot = sc.stack.reduce((acc, slug) => acc + (estimateMonthlyUsd(ITEM_MAP[slug], sc) ?? 0), 0);
      return [{ v: sc.titleEn, s: 0 }, { v: sc.devices, s: 0 }, { v: sc.sites, s: 0 }, { v: sc.users, s: 0 }, { v: sc.stack.join(" + "), s: 0 }, { v: Math.round(tot * 100) / 100, s: 3 }, { f: `ROUND(F${r}*12,2)`, v: Math.round(tot * 12 * 100) / 100, s: 3 }];
    }),
  ];
  return buildXlsxBytes([
    { name: "Inputs", widths: [34, 16, 58], rows: inputRows },
    { name: "Summary", widths: [18, 12, 12, 34], rows: modelRows },
    { name: "All Tools", widths: [26, 28, 26, 14, 22, 26, 16, 15, 14, 14, 14, 14, 14, 30, 44], rows: toolRows },
    { name: "Categories", widths: [30, 12, 12, 14], rows: catRows },
    { name: "Scenarios", widths: [28, 12, 12, 10, 52, 14, 14], rows: scenRows },
  ]);
}
