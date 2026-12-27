import { useEffect, useMemo, useState } from "react";
import {
  BUDGET_SCENARIOS, CATEGORIES, COMPARE_PAIRS, ITEM_MAP, TOTAL_OSS_FORKS, TOTAL_OSS_STARS,
  clampInputs, estimateAnnualUsd, estimateMonthlyUsd, getItem, getLogo, getPreview,
  items, ossItems, pricedItems,
  type CatalogItem, type NetworkInputs, type TierKind,
} from "../lib/catalog";
import { BRAND_NAME, FEATURED_PRICE_USD, PRO_PRICE_USD, PROD_ORIGIN, PRODUCT_ID, VERIFIED_DATE } from "../lib/constants";
import { GUIDE_METAS, type GuideDoc } from "../lib/guides";
import type { Messages } from "../lib/i18n/en";
import { extractLocaleFromPathname, localizePath, stripLocalePrefix, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel, tierLabel } from "../lib/labels";
import { createWindseedAccountHook } from "../lib/shared-kit/directory-account-client";
import { trackEvent } from "../lib/telemetry";
import { Layout } from "./Layout";
import { NotFoundView } from "./missing";

const useWindseedAccount = createWindseedAccountHook(PRODUCT_ID, PROD_ORIGIN);
export interface AppProps { rawPathname: string; searchParams: Record<string, string>; initialMessages: Messages; initialGuide?: GuideDoc | null; }
interface DiscoveredRow { repo_full_name: string; name: string; html_url: string; description: string; stars: number; forks: number; license: string; language: string; pushed_at: string; }

const DEFAULT_INPUTS: NetworkInputs = { devices: 120, sites: 8, users: 25, cycle: 12 };
const BASELINE_STACK = ["domotz-msp", "unimus-std", "twingate-teams"];
const QUICK_PRESETS: Array<{ id: string; en: string; zh: string; inputs: NetworkInputs }> = [
  { id: "lab", en: "Lab (20 dev / 1 site)", zh: "实验（20 台 / 1 站）", inputs: { devices: 20, sites: 1, users: 3, cycle: 12 } },
  { id: "smb", en: "SMB (120 dev / 8 sites)", zh: "中型（120 台 / 8 站）", inputs: { devices: 120, sites: 8, users: 25, cycle: 12 } },
  { id: "msp", en: "MSP (300 dev / 15 sites)", zh: "代维（300 台 / 15 站）", inputs: { devices: 300, sites: 15, users: 40, cycle: 12 } },
  { id: "ent", en: "Scale (800 dev / 30 sites)", zh: "规模（800 台 / 30 站）", inputs: { devices: 800, sites: 30, users: 100, cycle: 12 } },
];

function fmtUsd(val: number | null): string {
  if (val === null) return "Quote";
  if (val === 0) return "$0";
  return `$${val.toLocaleString("en-US", { minimumFractionDigits: val % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })}`;
}
function tierPillClass(t: TierKind): string {
  return t === "commercial" ? "nj-pill nj-pill-commercial" : t === "freemium" ? "nj-pill nj-pill-freemium" : t === "oss" ? "nj-pill nj-pill-oss" : "nj-pill nj-pill-quote";
}
function LogoImg({ it, large }: { it: CatalogItem; large?: boolean }) {
  const cls = large ? "nj-logo nj-logo-lg" : "nj-logo";
  const src = getLogo(it.slug);
  if (src) return <img src={src} alt="" className={cls} loading={large ? "eager" : "lazy"} width={large ? 48 : 30} height={large ? 48 : 30} />;
  return (
    <span className={cls} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: large ? 15 : 11, color: "var(--nj-primary)" }} aria-hidden="true">
      {it.name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase() || "NJ"}
    </span>
  );
}

export function NetJabiruApp({ rawPathname, searchParams, initialMessages: m, initialGuide }: AppProps) {
  const locale: SiteLocale = extractLocaleFromPathname(rawPathname);
  const basePath = stripLocalePrefix(rawPathname) || "/";
  const isZh = locale === "zh" || locale === "zh-tw";
  const { account, startGoogleSignIn, signOut, startCheckout: beginCheckout, refresh } = useWindseedAccount();
  const [inputs, setInputs] = useState<NetworkInputs>(() => clampInputs({
    devices: searchParams.devices ? Number(searchParams.devices) : DEFAULT_INPUTS.devices,
    sites: searchParams.sites ? Number(searchParams.sites) : DEFAULT_INPUTS.sites,
    users: searchParams.users ? Number(searchParams.users) : DEFAULT_INPUTS.users,
    cycle: searchParams.cycle ? (Number(searchParams.cycle) === 1 ? 1 : 12) : DEFAULT_INPUTS.cycle,
  }));
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [tier, setTier] = useState<"all" | TierKind>("all");
  const [sortBy, setSortBy] = useState<"default" | "low" | "stars">("default");
  const [viewMode, setViewMode] = useState<"table" | "cards" | "rows">("table");
  const [discovered, setDiscovered] = useState<DiscoveredRow[]>([]);
  const [budgets, setBudgets] = useState<Array<{ id: number; label: string; devices: number; sites: number; users: number; cycle: number; created_at: string }>>([]);
  const [mySubs, setMySubs] = useState<Array<{ id: number; product_name: string; category: string; plan_tier: string; status: string; created_at: string }>>([]);
  const [presetName, setPresetName] = useState("");
  const [acctMsg, setAcctMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [subForm, setSubForm] = useState({ toolName: "", website: "", category: CATEGORIES[0], pricingModel: "Commercial", startingPrice: "", email: "", summary: "" });
  const [subStatus, setSubStatus] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const sampleHref = `/api/export/sample?devices=${inputs.devices}&sites=${inputs.sites}&users=${inputs.users}&cycle=${inputs.cycle}`;
  const fullHref = `/api/export/workbook?devices=${inputs.devices}&sites=${inputs.sites}&users=${inputs.users}&cycle=${inputs.cycle}`;

  useEffect(() => {
    trackEvent("directory_visit", basePath, locale);
    if (basePath === "/oss") {
      fetch("/api/discovered").then((r) => r.json()).then((d: unknown) => {
        const j = d as { items?: DiscoveredRow[] };
        if (Array.isArray(j.items)) setDiscovered(j.items);
      }).catch(() => {});
    }
  }, [basePath, locale]);

  useEffect(() => {
    if (!account.loggedIn) return;
    fetch("/api/budgets").then((r) => (r.ok ? r.json() : null)).then((d: unknown) => {
      const j = d as { items?: typeof budgets } | null;
      if (j && Array.isArray(j.items)) setBudgets(j.items);
    }).catch(() => {});
    fetch("/api/submissions/mine").then((r) => (r.ok ? r.json() : null)).then((d: unknown) => {
      const j = d as { items?: typeof mySubs } | null;
      if (j && Array.isArray(j.items)) setMySubs(j.items);
    }).catch(() => {});
  }, [account.loggedIn]);

  const catCounts = useMemo(() => {
    const out: Record<string, number> = { all: items.length };
    for (const it of items) out[it.category] = (out[it.category] || 0) + 1;
    return out;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((it) => {
      if (cat !== "all" && it.category !== cat) return false;
      if (tier !== "all" && it.tier !== tier) return false;
      if (q && !`${it.name} ${it.summary} ${it.pricingLabel} ${it.category} ${it.repo || ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (sortBy === "low") return [...list].sort((a, b) => {
      const va = estimateMonthlyUsd(a, inputs); const vb = estimateMonthlyUsd(b, inputs);
      if (va === null && vb === null) return 0; if (va === null) return 1; if (vb === null) return -1; return va - vb;
    });
    if (sortBy === "stars") return [...list].sort((a, b) => (b.stars || 0) - (a.stars || 0));
    return list;
  }, [query, cat, tier, sortBy, inputs]);

  const stackTotal = useMemo(() => BASELINE_STACK.reduce((acc, s) => acc + (estimateMonthlyUsd(ITEM_MAP[s], inputs) ?? 0), 0), [inputs]);
  const startCheckout = async (plan: "pro" | "featured") => {
    if (!account.loggedIn) { startGoogleSignIn(`${PROD_ORIGIN}/pricing`); return; }
    await beginCheckout(plan);
  };
  const saveBudget = async () => {
    if (!presetName.trim()) return;
    setAcctMsg(null);
    const r = await fetch("/api/budgets", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ label: presetName.trim(), ...inputs }),
    });
    if (r.ok) {
      setPresetName("");
      setAcctMsg({ kind: "ok", text: isZh ? "已保存网络规模配置。" : "Saved topology setup." });
      trackEvent("budget_saved", basePath, locale);
      fetch("/api/budgets").then((x) => (x.ok ? x.json() : null)).then((d: unknown) => {
        const j = d as { items?: typeof budgets } | null;
        if (j && Array.isArray(j.items)) setBudgets(j.items);
      }).catch(() => {});
    } else {
      setAcctMsg({ kind: "err", text: isZh ? "保存失败，请确认已登录。" : "Could not save setup." });
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true); setSubStatus(null);
    const r = await fetch("/api/submissions", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        toolName: subForm.toolName, websiteUrl: subForm.website, category: subForm.category,
        pricingModel: subForm.pricingModel, startingPrice: subForm.startingPrice,
        email: subForm.email, summary: subForm.summary,
      }),
    });
    setSubmitting(false);
    if (r.ok) {
      setSubStatus({ kind: "ok", text: m.submitSuccess });
      setSubForm({ toolName: "", website: "", category: CATEGORIES[0], pricingModel: "Commercial", startingPrice: "", email: "", summary: "" });
      trackEvent("submission_created", basePath, locale);
    } else {
      setSubStatus({ kind: "err", text: isZh ? "请检查网址（须为 HTTPS）与必填说明。" : "Please verify fields and ensure an HTTPS website URL." });
    }
  };

  const renderHome = () => (
    <>
      <section className="nj-hero">
        <div className="nj-container nj-hero-grid">
          <div>
            <h1>{m.heroTitle}</h1>
            <p className="nj-hero-lead">{m.heroLead}</p>
            <div className="nj-kpis">
              <div className="nj-kpi-chip"><span className="nj-kpi-chip-val">{items.length}</span><span className="nj-kpi-chip-lbl">{m.kpiVendors}</span></div>
              <div className="nj-kpi-chip"><span className="nj-kpi-chip-val">{pricedItems.length}</span><span className="nj-kpi-chip-lbl">{m.kpiPriced}</span></div>
              <div className="nj-kpi-chip"><span className="nj-kpi-chip-val">{ossItems.length}</span><span className="nj-kpi-chip-lbl">{m.kpiOss}</span></div>
              <div className="nj-kpi-chip"><span className="nj-kpi-chip-val">{CATEGORIES.length}</span><span className="nj-kpi-chip-lbl">{m.kpiCategories}</span></div>
            </div>
          </div>

          <div className="nj-calc-box" aria-label={m.calcTitle}>
            <div className="nj-calc-head">
              <h2>{m.calcTitle}</h2>
              <p>{m.calcSub}</p>
            </div>
            <div className="nj-calc-fields">
              <label className="nj-calc-field">{m.labelDevices}
                <input type="number" min={1} max={50000} className="nj-input nj-mono" value={inputs.devices} onChange={(e) => setInputs((p) => clampInputs({ ...p, devices: Number(e.target.value) }))} />
              </label>
              <label className="nj-calc-field">{m.labelSites}
                <input type="number" min={1} max={2000} className="nj-input nj-mono" value={inputs.sites} onChange={(e) => setInputs((p) => clampInputs({ ...p, sites: Number(e.target.value) }))} />
              </label>
              <label className="nj-calc-field">{m.labelUsers}
                <input type="number" min={1} max={10000} className="nj-input nj-mono" value={inputs.users} onChange={(e) => setInputs((p) => clampInputs({ ...p, users: Number(e.target.value) }))} />
              </label>
              <label className="nj-calc-field">{m.labelCycle}
                <select className="nj-select" value={inputs.cycle} onChange={(e) => setInputs((p) => clampInputs({ ...p, cycle: Number(e.target.value) === 1 ? 1 : 12 }))}>
                  <option value={12}>{m.cycleAnnual}</option>
                  <option value={1}>{m.cycleMonthly}</option>
                </select>
              </label>
            </div>
            <div className="nj-calc-foot">
              <div>
                <div className="nj-small nj-muted">{m.estBoxTitle}</div>
                <div className="nj-calc-total">{fmtUsd(Math.round(stackTotal * 100) / 100)}/mo</div>
              </div>
              <div className="nj-badges">
                <a href={sampleHref} className="nj-btn nj-btn-sm" onClick={() => trackEvent("sample_download", basePath, locale)}>{m.sampleBtn}</a>
                <a href={localizePath("/pricing", locale)} className="nj-btn nj-btn-accent nj-btn-sm">{m.estWorkbookBtn}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="nj-section">
        <div className="nj-container nj-workspace">
          <aside className="nj-rail" aria-label={m.colCategory}>
            <div className="nj-rail-group">
              <h2 className="nj-rail-title">{m.colCategory}</h2>
              <button type="button" className={`nj-rail-btn${cat === "all" ? " is-active" : ""}`} onClick={() => setCat("all")}>
                <span>{m.allCategories}</span><span className="nj-rail-count">{catCounts.all}</span>
              </button>
              {CATEGORIES.map((c) => (
                <button key={c} type="button" className={`nj-rail-btn${cat === c ? " is-active" : ""}`} onClick={() => { setCat(c); trackEvent("filter_use", basePath, locale); }}>
                  <span>{categoryLabel(c, isZh)}</span><span className="nj-rail-count">{catCounts[c] || 0}</span>
                </button>
              ))}
            </div>
            <div className="nj-rail-group">
              <h2 className="nj-rail-title">{m.colModel}</h2>
              {([["all", m.tierAll], ["commercial", m.tierCommercial], ["freemium", m.tierFreemium], ["oss", m.tierOss], ["quote", m.tierQuote]] as const).map(([id, lbl]) => (
                <button key={id} type="button" className={`nj-rail-btn${tier === id ? " is-active" : ""}`} onClick={() => setTier(id)}>
                  <span>{lbl}</span>
                  <span className="nj-rail-count">{id === "all" ? items.length : items.filter((x) => x.tier === id).length}</span>
                </button>
              ))}
            </div>
          </aside>

          <div className="nj-main-col">
            <div className="nj-toolbar">
              <div className="nj-search-wrap">
                <i className="ri-search-line nj-search-icon" aria-hidden="true" />
                <input type="search" className="nj-input nj-search-input" placeholder={m.searchPlaceholder} value={query} onChange={(e) => setQuery(e.target.value)} aria-label={m.searchPlaceholder} />
              </div>
              <div className="nj-toolbar-right">
                <select className="nj-select" style={{ width: "auto", minWidth: 142 }} value={sortBy} onChange={(e) => setSortBy(e.target.value as "default" | "low" | "stars")} aria-label={m.sortLabel}>
                  <option value="default">{m.sortDefault}</option>
                  <option value="low">{m.sortLowPrice}</option>
                  <option value="stars">{m.sortStars}</option>
                </select>
                <div className="nj-view-toggle" role="group" aria-label="View mode">
                  <button type="button" className={`nj-view-btn${viewMode === "table" ? " is-active" : ""}`} onClick={() => setViewMode("table")}>{m.viewTable}</button>
                  <button type="button" className={`nj-view-btn${viewMode === "cards" ? " is-active" : ""}`} onClick={() => setViewMode("cards")}>{m.viewCards}</button>
                  <button type="button" className={`nj-view-btn${viewMode === "rows" ? " is-active" : ""}`} onClick={() => setViewMode("rows")}>{m.viewRows}</button>
                </div>
              </div>
            </div>

            <div className="nj-toolbar">
              <div className="nj-preset-bar">
                {QUICK_PRESETS.map((p) => (
                  <button key={p.id} type="button" className="nj-preset-btn" onClick={() => { setInputs(p.inputs); trackEvent("preset_click", p.id, locale); }}>
                    {isZh ? p.zh : p.en}
                  </button>
                ))}
              </div>
              <span className="nj-small nj-muted nj-mono">{filtered.length} {m.resultCountSuffix}</span>
            </div>

            {filtered.length === 0 ? (
              <div className="nj-empty">
                <p className="nj-muted" style={{ marginBottom: 14 }}>{m.emptyResults}</p>
                <button type="button" className="nj-btn nj-btn-primary" onClick={() => { setQuery(""); setCat("all"); setTier("all"); }}>{m.resetFilters}</button>
              </div>
            ) : viewMode === "table" ? (
              <div className="nj-table-wrap">
                <table className="nj-table">
                  <thead>
                    <tr><th>{m.colVendor}</th><th>{m.colCategory}</th><th>{m.colModel}</th><th className="nj-num">{m.colMonthly}</th><th className="nj-num">{m.colAnnual}</th><th>{m.colAction}</th></tr>
                  </thead>
                  <tbody>
                    {filtered.map((it) => {
                      const mo = estimateMonthlyUsd(it, inputs);
                      const yr = estimateAnnualUsd(it, inputs);
                      return (
                        <tr key={it.slug}>
                          <td><div className="nj-row-ident"><LogoImg it={it} /><div style={{ minWidth: 0 }}><a href={localizePath(`/tools/${it.slug}`, locale)} className="nj-item-name">{it.name}</a><div className="nj-row-desc">{it.summary}</div></div></div></td>
                          <td className="nj-small nj-muted" style={{ whiteSpace: "nowrap" }}>{categoryLabel(it.category, isZh)}</td>
                          <td><span className={tierPillClass(it.tier)}>{tierLabel(it.tier, m)}</span></td>
                          <td className="nj-num nj-mono" style={{ whiteSpace: "nowrap" }}>{mo === null ? "Quote" : fmtUsd(mo)}</td>
                          <td className="nj-num nj-mono" style={{ whiteSpace: "nowrap" }}>{yr === null ? "Quote" : fmtUsd(yr)}</td>
                          <td><a href={localizePath(`/tools/${it.slug}`, locale)} className="nj-btn nj-btn-sm">{m.btnDetails}</a></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : viewMode === "cards" ? (
              <div className="nj-card-grid">
                {filtered.map((it) => {
                  const mo = estimateMonthlyUsd(it, inputs);
                  return (
                    <article key={it.slug} className="nj-rate-card">
                      <div className="nj-row-ident" style={{ justifyContent: "space-between" }}>
                        <div className="nj-row-ident">
                          <LogoImg it={it} />
                          <div style={{ minWidth: 0 }}>
                            <a href={localizePath(`/tools/${it.slug}`, locale)} className="nj-item-name">{it.name}</a>
                            <div className="nj-small nj-muted">{categoryLabel(it.category, isZh)}</div>
                          </div>
                        </div>
                        <span className={tierPillClass(it.tier)}>{tierLabel(it.tier, m)}</span>
                      </div>
                      <p className="nj-small nj-muted" style={{ margin: 0 }}>{it.summary}</p>
                      <div className="nj-card-foot">
                        <span className="nj-card-price">{mo === null ? it.pricingLabel : `${fmtUsd(mo)}/mo`}</span>
                        <a href={localizePath(`/tools/${it.slug}`, locale)} className="nj-btn nj-btn-sm">{m.btnDetails}</a>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="nj-row-list">
                {filtered.map((it) => {
                  const mo = estimateMonthlyUsd(it, inputs);
                  return (
                    <div key={it.slug} className="nj-spec-row">
                      <div className="nj-row-ident">
                        <LogoImg it={it} />
                        <div style={{ minWidth: 0 }}>
                          <a href={localizePath(`/tools/${it.slug}`, locale)} className="nj-item-name">{it.name}</a>
                          <div className="nj-row-desc">{it.summary}</div>
                        </div>
                      </div>
                      <span className="nj-small nj-muted nj-row-cat">{categoryLabel(it.category, isZh)}</span>
                      <span className={`${tierPillClass(it.tier)} nj-row-tier`} style={{ justifySelf: "start" }}>{tierLabel(it.tier, m)}</span>
                      <div className="nj-mono" style={{ textAlign: "right", fontWeight: 600 }}>{mo === null ? it.pricingLabel : `${fmtUsd(mo)}/mo`}</div>
                      <a href={localizePath(`/tools/${it.slug}`, locale)} className="nj-btn nj-btn-sm">{m.btnDetails}</a>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );

  const renderToolDetail = (slug: string) => {
    const it = getItem(slug);
    if (!it) return <NotFoundView />;
    const mo = estimateMonthlyUsd(it, inputs);
    const yr = estimateAnnualUsd(it, inputs);
    const preview = getPreview(it.slug);
    const relatedPairs = COMPARE_PAIRS.filter((p) => p.a === it.slug || p.b === it.slug);
    return (
      <section className="nj-section">
        <div className="nj-container">
          <p style={{ margin: "0 0 14px" }}><a href={localizePath("/", locale)} className="nj-btn nj-btn-sm">← {m.backToDir}</a></p>
          <div className="nj-detail-hero">
            <div className="nj-panel" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="nj-row-ident">
                <LogoImg it={it} large />
                <div style={{ minWidth: 0 }}>
                  <h1 style={{ fontSize: 28 }}>{it.name}</h1>
                  <div className="nj-badges" style={{ marginTop: 6 }}>
                    <span className={tierPillClass(it.tier)}>{tierLabel(it.tier, m)}</span>
                    <span className="nj-pill nj-pill-quote">{categoryLabel(it.category, isZh)}</span>
                    {it.stale ? <span className="nj-pill nj-pill-warn">{m.staleWarning}</span> : null}
                  </div>
                </div>
              </div>
              <p style={{ margin: 0, lineHeight: 1.6 }}>{it.summary}</p>
              <div className="nj-grid-2">
                <div className="nj-kpi-box"><div className="nj-kpi-val">{mo === null ? it.pricingLabel : `${fmtUsd(mo)}/mo`}</div><div className="nj-kpi-lbl">{m.colMonthly}</div></div>
                <div className="nj-kpi-box"><div className="nj-kpi-val">{yr === null ? "Quote" : `${fmtUsd(yr)}/yr`}</div><div className="nj-kpi-lbl">{m.colAnnual}</div></div>
              </div>
              <div className="nj-list-stack">
                <div className="nj-list-item"><span className="nj-muted">{m.formulaBasis}</span><span className="nj-mono">{it.billingBasis}</span></div>
                <div className="nj-list-item"><span className="nj-muted">Unit</span><span className="nj-mono">{it.unitNote}</span></div>
                {it.tier === "oss" ? (
                  <>
                    <div className="nj-list-item"><span className="nj-muted">License</span><span className="nj-mono">{it.license}</span></div>
                    <div className="nj-list-item"><span className="nj-muted">Stars / Forks</span><span className="nj-mono">{(it.stars || 0).toLocaleString()} / {(it.forks || 0).toLocaleString()}</span></div>
                    <div className="nj-list-item"><span className="nj-muted">Last push</span><span className="nj-mono">{it.pushedAt}</span></div>
                  </>
                ) : null}
              </div>
              <div className="nj-badges">
                <a href={it.pricingUrl} target="_blank" rel="noopener noreferrer nofollow" className="nj-btn nj-btn-primary">{m.btnPricingPage}</a>
                <a href={it.website} target="_blank" rel="noopener noreferrer nofollow" className="nj-btn">{m.btnVisit}</a>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {preview ? (
                <div className="nj-panel">
                  <h2 style={{ fontSize: 17, marginBottom: 10 }}>{m.btnPricingPage}</h2>
                  <figure style={{ margin: 0 }}><img src={preview} alt={`${it.name} pricing page`} className="nj-preview-img" /></figure>
                </div>
              ) : null}
              {relatedPairs.length > 0 ? (
                <div className="nj-panel">
                  <h2 style={{ fontSize: 17, marginBottom: 10 }}>{m.btnCompare}</h2>
                  <div className="nj-list-stack">
                    {relatedPairs.map((p) => (
                      <a key={p.slug} href={localizePath(`/compare/${p.slug}`, locale)} className="nj-list-item">
                        <span>{ITEM_MAP[p.a]?.name} vs {ITEM_MAP[p.b]?.name}</span><span className="nj-small nj-muted">→</span>
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    );
  };

  const renderCompareHub = () => (
    <section className="nj-section"><div className="nj-container">
      <div className="nj-page-head"><h1>{m.compareTitle}</h1><p>{m.compareLead}</p></div>
      <div className="nj-grid-2">
        {COMPARE_PAIRS.map((p) => {
          const a = ITEM_MAP[p.a]; const b = ITEM_MAP[p.b];
          return (
            <a key={p.slug} href={localizePath(`/compare/${p.slug}`, locale)} className="nj-panel" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <h2 style={{ fontSize: 17 }}>{a?.name} vs {b?.name}</h2>
              <p className="nj-small nj-muted" style={{ margin: 0 }}>{isZh ? p.noteZh : p.noteEn}</p>
              <div className="nj-mono nj-small">{fmtUsd(estimateMonthlyUsd(a, inputs))} vs {fmtUsd(estimateMonthlyUsd(b, inputs))} / mo</div>
            </a>
          );
        })}
      </div>
    </div></section>
  );

  const renderCompareDetail = (slug: string) => {
    const pair = COMPARE_PAIRS.find((p) => p.slug === slug);
    if (!pair) return <NotFoundView />;
    const a = ITEM_MAP[pair.a]; const b = ITEM_MAP[pair.b];
    if (!a || !b) return <NotFoundView />;
    return (
      <section className="nj-section"><div className="nj-container">
        <p style={{ margin: "0 0 14px" }}><a href={localizePath("/compare", locale)} className="nj-btn nj-btn-sm">← {m.navCompare}</a></p>
        <div className="nj-page-head"><h1>{a.name} vs {b.name}</h1><p>{isZh ? pair.noteZh : pair.noteEn}</p></div>
        <div className="nj-grid-2">
          {[a, b].map((it) => {
            const mo = estimateMonthlyUsd(it, inputs); const yr = estimateAnnualUsd(it, inputs);
            return (
              <div key={it.slug} className="nj-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div className="nj-row-ident"><LogoImg it={it} large /><div style={{ minWidth: 0 }}><h2 style={{ fontSize: 20 }}>{it.name}</h2><span className={tierPillClass(it.tier)}>{tierLabel(it.tier, m)}</span></div></div>
                <p className="nj-small nj-muted" style={{ margin: 0 }}>{it.summary}</p>
                <div className="nj-list-stack">
                  <div className="nj-list-item"><span className="nj-muted">{m.colMonthly}</span><span className="nj-mono">{mo === null ? it.pricingLabel : fmtUsd(mo)}</span></div>
                  <div className="nj-list-item"><span className="nj-muted">{m.colAnnual}</span><span className="nj-mono">{yr === null ? "Quote" : fmtUsd(yr)}</span></div>
                  <div className="nj-list-item"><span className="nj-muted">{m.formulaBasis}</span><span className="nj-mono">{it.billingBasis}</span></div>
                  <div className="nj-list-item"><span className="nj-muted">Unit</span><span className="nj-mono">{it.unitNote}</span></div>
                </div>
                <div className="nj-badges">
                  <a href={localizePath(`/tools/${it.slug}`, locale)} className="nj-btn nj-btn-sm">{m.btnDetails}</a>
                  <a href={it.pricingUrl} target="_blank" rel="noopener noreferrer nofollow" className="nj-btn nj-btn-primary nj-btn-sm">{m.btnPricingPage}</a>
                </div>
              </div>
            );
          })}
        </div>
      </div></section>
    );
  };

  const renderScenarios = () => (
    <section className="nj-section"><div className="nj-container">
      <div className="nj-page-head"><h1>{m.scenariosTitle}</h1><p>{m.scenariosLead}</p></div>
      <div className="nj-grid-3">
        {BUDGET_SCENARIOS.map((sc) => {
          const total = sc.stack.reduce((acc, s) => acc + (estimateMonthlyUsd(ITEM_MAP[s], sc) ?? 0), 0);
          return (
            <div key={sc.id} className="nj-panel" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <h2 style={{ fontSize: 17 }}>{isZh ? sc.titleZh : sc.titleEn}</h2>
              <div className="nj-small nj-muted nj-mono">{sc.devices} dev · {sc.sites} sites · {sc.users} seats</div>
              <div className="nj-mono" style={{ fontSize: 22, fontWeight: 600, color: "var(--nj-primary)" }}>{fmtUsd(Math.round(total * 100) / 100)}/mo</div>
              <div className="nj-list-stack">
                {sc.stack.map((s) => (
                  <a key={s} href={localizePath(`/tools/${s}`, locale)} className="nj-list-item nj-small">
                    <span>{ITEM_MAP[s]?.name || s}</span><span className="nj-mono">{fmtUsd(estimateMonthlyUsd(ITEM_MAP[s], sc))}</span>
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div></section>
  );

  const renderGuidesHub = () => (
    <section className="nj-section"><div className="nj-container">
      <div className="nj-page-head"><h1>{m.guidesTitle}</h1><p>{m.guidesLead}</p></div>
      <div className="nj-grid-2">
        {GUIDE_METAS.map((g) => (
          <a key={g.slug} href={localizePath(`/guides/${g.slug}`, locale)} className="nj-panel" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <h2 style={{ fontSize: 19 }}>{isZh ? g.titleZh : g.titleEn}</h2>
            <p className="nj-muted" style={{ margin: 0 }}>{isZh ? g.summaryZh : g.summaryEn}</p>
            <span className="nj-small nj-mono nj-muted">{g.readTime} · {VERIFIED_DATE}</span>
          </a>
        ))}
      </div>
    </div></section>
  );

  const renderGuideDetail = () => {
    if (!initialGuide) return <NotFoundView />;
    return (
      <section className="nj-section"><div className="nj-container">
        <p style={{ margin: "0 0 14px" }}><a href={localizePath("/guides", locale)} className="nj-btn nj-btn-sm">← {m.navGuides}</a></p>
        <article className="nj-panel"><div className="nj-guide-body">
          <h1 style={{ fontSize: "clamp(24px, 2.8vw, 34px)" }}>{initialGuide.title}</h1>
          <p className="nj-small nj-muted nj-mono">{initialGuide.readTime} · {m.verifiedLabel}: {initialGuide.updatedAt}</p>
          <p className="nj-muted">{initialGuide.summary}</p>
          {initialGuide.sections.map((sec) => (
            <section key={sec.h2} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <h2>{sec.h2}</h2>
              {sec.body.map((para, i) => <p key={i}>{para}</p>)}
              {sec.bullets && sec.bullets.length > 0 ? <ul>{sec.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul> : null}
            </section>
          ))}
        </div></article>
      </div></section>
    );
  };

  const renderOss = () => (
    <section className="nj-section"><div className="nj-container">
      <div className="nj-page-head"><h1>{m.ossTitle}</h1><p>{m.ossLead} ({TOTAL_OSS_STARS.toLocaleString()} stars · {TOTAL_OSS_FORKS.toLocaleString()} forks)</p></div>
      <div className="nj-table-wrap" style={{ marginBottom: 24 }}>
        <table className="nj-table">
          <thead><tr><th>Repository</th><th>License</th><th>Language</th><th className="nj-num">Stars</th><th className="nj-num">Forks</th><th>Last push</th></tr></thead>
          <tbody>
            {ossItems.map((it) => (
              <tr key={it.slug}>
                <td><a href={localizePath(`/tools/${it.slug}`, locale)} className="nj-item-name">{it.repo}</a><div className="nj-row-desc">{it.summary}</div></td>
                <td><span className="nj-pill nj-pill-oss">{it.license}</span></td>
                <td className="nj-small nj-muted">{it.language}</td>
                <td className="nj-num nj-mono">{(it.stars || 0).toLocaleString()}</td>
                <td className="nj-num nj-mono">{(it.forks || 0).toLocaleString()}</td>
                <td className="nj-mono nj-small">{it.pushedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {discovered.length > 0 ? (
        <div className="nj-panel"><h2 style={{ fontSize: 19, marginBottom: 12 }}>{m.discoveredTitle}</h2>
          <div className="nj-grid-3">{discovered.map((d) => (
            <a key={d.repo_full_name} href={d.html_url} target="_blank" rel="noopener noreferrer nofollow" className="nj-kpi-box" style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <strong style={{ fontSize: 13.5 }}>{d.repo_full_name}</strong>
              <span className="nj-small nj-muted">{d.description.slice(0, 90)}</span>
              <span className="nj-small nj-mono">{d.stars.toLocaleString()} ★ · {d.license}</span>
            </a>
          ))}</div>
        </div>
      ) : null}
    </div></section>
  );

  const renderPricing = () => (
    <section className="nj-section"><div className="nj-container">
      <div className="nj-page-head"><h1>{m.pricingTitle}</h1><p>{m.pricingLead}</p></div>
      <div className="nj-grid-3">
        <div className="nj-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 style={{ fontSize: 20 }}>{m.freePlanTitle}</h2><div className="nj-mono" style={{ fontSize: 30, fontWeight: 600 }}>$0</div>
          <p className="nj-muted" style={{ margin: 0 }}>{m.freePlanDesc}</p><a href={sampleHref} className="nj-btn" style={{ marginTop: "auto" }}>{m.sampleBtn}</a>
        </div>
        <div className="nj-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 style={{ fontSize: 20 }}>{m.proPlanTitle}</h2><div className="nj-mono" style={{ fontSize: 30, fontWeight: 600, color: "var(--nj-primary)" }}>${PRO_PRICE_USD}</div>
          <p className="nj-muted" style={{ margin: 0 }}>{m.proPlanDesc}</p>
          {account.active ? <a href={fullHref} className="nj-btn nj-btn-primary" style={{ marginTop: "auto" }}>{m.btnDownloadPro}</a> : <button type="button" className="nj-btn nj-btn-primary" style={{ marginTop: "auto" }} onClick={() => startCheckout("pro")}>{m.btnBuyPro}</button>}
        </div>
        <div className="nj-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 style={{ fontSize: 20 }}>{m.reviewPlanTitle}</h2><div className="nj-mono" style={{ fontSize: 30, fontWeight: 600 }}>${FEATURED_PRICE_USD}</div>
          <p className="nj-muted" style={{ margin: 0 }}>{m.reviewPlanDesc}</p><button type="button" className="nj-btn nj-btn-accent" style={{ marginTop: "auto" }} onClick={() => startCheckout("featured")}>{m.btnBuyReview}</button>
        </div>
      </div>
    </div></section>
  );

  const renderSubmit = () => (
    <section className="nj-section"><div className="nj-container">
      <div className="nj-page-head"><h1>{m.submitTitle}</h1><p>{m.submitLead}</p></div>
      <div className="nj-panel" style={{ maxWidth: 740 }}>
        <form onSubmit={handleSubmit} className="nj-form-grid">
          <div className="nj-field"><label>{m.formToolName}</label><input required className="nj-input" value={subForm.toolName} onChange={(e) => setSubForm({ ...subForm, toolName: e.target.value })} /></div>
          <div className="nj-field"><label>{m.formWebsite}</label><input required type="url" placeholder="https://" className="nj-input" value={subForm.website} onChange={(e) => setSubForm({ ...subForm, website: e.target.value })} /></div>
          <div className="nj-field"><label>{m.formCategory}</label><select className="nj-select" value={subForm.category} onChange={(e) => setSubForm({ ...subForm, category: e.target.value })}>{CATEGORIES.map((c) => <option key={c} value={c}>{categoryLabel(c, isZh)}</option>)}</select></div>
          <div className="nj-field"><label>{m.formPricingModel}</label><select className="nj-select" value={subForm.pricingModel} onChange={(e) => setSubForm({ ...subForm, pricingModel: e.target.value })}><option>Commercial</option><option>Freemium</option><option>Open source</option><option>Custom quote</option></select></div>
          <div className="nj-field"><label>{m.formStartingPrice}</label><input className="nj-input" placeholder="$199/mo" value={subForm.startingPrice} onChange={(e) => setSubForm({ ...subForm, startingPrice: e.target.value })} /></div>
          <div className="nj-field"><label>{m.formEmail}</label><input required type="email" className="nj-input" value={subForm.email} onChange={(e) => setSubForm({ ...subForm, email: e.target.value })} /></div>
          <div className="nj-field nj-form-full"><label>{m.formSummary}</label><textarea required minLength={10} className="nj-textarea" value={subForm.summary} onChange={(e) => setSubForm({ ...subForm, summary: e.target.value })} /></div>
          {subStatus ? <div className={`nj-form-full ${subStatus.kind === "ok" ? "nj-alert-ok" : "nj-alert-err"}`}>{subStatus.text}</div> : null}
          <div className="nj-form-full"><button type="submit" disabled={submitting} className="nj-btn nj-btn-primary">{m.submitBtn}</button></div>
        </form>
      </div>
    </div></section>
  );

  const renderAccount = () => (
    <section className="nj-section"><div className="nj-container">
      <div className="nj-page-head"><h1>{m.accountTitle}</h1><p>{m.accountLead}</p></div>
      <div className="nj-panel" style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 760 }}>
        {!account.loggedIn ? (
          <div><button type="button" className="nj-btn nj-btn-primary" onClick={() => startGoogleSignIn(`${PROD_ORIGIN}/account`)}>{m.btnSignIn}</button></div>
        ) : (
          <>
            <div className="nj-list-item">
              <div><strong>{account.email || BRAND_NAME}</strong><div className="nj-small nj-muted">{account.active ? m.entitlementActive : m.entitlementInactive}</div></div>
              <div className="nj-badges"><button type="button" className="nj-btn nj-btn-sm" onClick={() => refresh()}>Refresh</button><button type="button" className="nj-btn nj-btn-sm" onClick={() => signOut()}>{m.btnSignOut}</button></div>
            </div>
            {account.active ? <div><a href={fullHref} className="nj-btn nj-btn-primary">{m.btnDownloadPro}</a></div> : <div><button type="button" className="nj-btn nj-btn-accent" onClick={() => startCheckout("pro")}>{m.btnBuyPro}</button></div>}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input className="nj-input" style={{ maxWidth: 280 }} placeholder={m.saveBudgetPlaceholder} value={presetName} onChange={(e) => setPresetName(e.target.value)} />
              <button type="button" className="nj-btn nj-btn-primary" onClick={saveBudget}>{m.btnSaveBudget}</button>
            </div>
            {acctMsg ? <div className={acctMsg.kind === "ok" ? "nj-alert-ok" : "nj-alert-err"}>{acctMsg.text}</div> : null}
            <div><h2 style={{ fontSize: 17, marginBottom: 8 }}>{m.savedBudgetsTitle}</h2>
              {budgets.length === 0 ? <p className="nj-small nj-muted">—</p> : <div className="nj-list-stack">{budgets.map((b) => <div key={b.id} className="nj-list-item"><span>{b.label}</span><span className="nj-mono nj-small">{b.devices} dev · {b.sites} sites · {b.users} seats</span></div>)}</div>}
            </div>
            <div><h2 style={{ fontSize: 17, marginBottom: 8 }}>{m.submissionsTitle}</h2>
              {mySubs.length === 0 ? <p className="nj-small nj-muted">—</p> : <div className="nj-list-stack">{mySubs.map((s) => <div key={s.id} className="nj-list-item"><span>{s.product_name}</span><span className="nj-pill nj-pill-quote">{s.status}</span></div>)}</div>}
            </div>
          </>
        )}
      </div>
    </div></section>
  );

  let body = renderHome();
  if (basePath.startsWith("/tools/")) body = renderToolDetail(basePath.slice("/tools/".length));
  else if (basePath === "/compare") body = renderCompareHub();
  else if (basePath.startsWith("/compare/")) body = renderCompareDetail(basePath.slice("/compare/".length));
  else if (basePath === "/scenarios") body = renderScenarios();
  else if (basePath === "/guides") body = renderGuidesHub();
  else if (basePath.startsWith("/guides/")) body = renderGuideDetail();
  else if (basePath === "/oss") body = renderOss();
  else if (basePath === "/pricing") body = renderPricing();
  else if (basePath === "/submit") body = renderSubmit();
  else if (basePath === "/account") body = renderAccount();

  return <Layout locale={locale} basePath={basePath} messages={m}>{body}</Layout>;
}
