import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { z } from "zod";
import { CATEGORIES, clampInputs, items, pricedItems } from "../lib/catalog";
import { BRAND_NAME, FEATURED_PRICE_USD, PRO_PRICE_USD, PROD_HOST, PROD_ORIGIN, PRODUCT_ID, SESSION_COOKIE, VERIFIED_DATE } from "../lib/constants";
import { fetchWindseedUpstream, loadDirectoryAccountOverview, readCookieValue, registerDirectoryAccountRoutes } from "../lib/shared-kit/directory-account-routes";
import { isHumanAnalyticsRequest } from "../lib/shared-kit/worker-platform-proxy";
import { buildNetworkWorkbook } from "../lib/workbook";
import { listDiscoveredTools } from "./discovery";

export { SESSION_COOKIE };
export interface WorkerEnv {
  ASSETS?: Fetcher; DB: D1Database; WINDSEED_AUTH?: Fetcher; WINDSEED_ACCOUNT_ORIGIN?: string; SITE_STAGE?: string; INDEXNOW_KEY?: string;
}

const allowedEvents = new Set(["directory_visit","preset_click","filter_use","compare_open","sample_download","pro_checkout_click","vendor_submit","guide_open","budget_changed","budget_saved","submission_created","pro_download"]);

export function createApiApp() {
  const app = new Hono<{ Bindings: WorkerEnv }>();
  app.use("/api/*", async (c, next) => {
    const m = c.req.method.toUpperCase();
    if (["POST","PUT","PATCH","DELETE"].includes(m)) {
      const origin = c.req.header("origin") || "";
      const host = c.req.header("host") || "";
      if (origin) {
        try {
          const oh = new URL(origin).host;
          if (oh !== host && !oh.endsWith(".windseed.app") && oh !== "windseed.app" && !oh.startsWith("127.0.0.1") && !oh.startsWith("localhost")) {
            return c.json({ ok: false, error: "Invalid origin" }, 403);
          }
        } catch { return c.json({ ok: false, error: "Invalid origin" }, 403); }
      }
      const cl = Number(c.req.header("content-length") || "0");
      const ct = c.req.header("content-type") || "";
      if (!c.req.path.endsWith("/logout") && !c.req.path.endsWith("/signout") && cl > 0 && !ct.includes("application/json") && !ct.includes("text/plain")) {
        return c.json({ ok: false, error: "Unsupported content type" }, 415);
      }
    }
    await next();
  });
  app.use("/api/*", bodyLimit({ maxSize: 128 * 1024 }));
  registerDirectoryAccountRoutes(app, {
    productId: PRODUCT_ID, brandName: BRAND_NAME, sessionCookieName: SESSION_COOKIE,
    defaultWindseedOrigin: "https://windseed.app", proPriceUsd: PRO_PRICE_USD, featuredPriceUsd: FEATURED_PRICE_USD,
  });
  app.get("/api/health", (c) => c.json({ ok: true, productId: PRODUCT_ID, count: items.length, priced: pricedItems.length, verified: VERIFIED_DATE, host: PROD_HOST }));
  app.get("/api/catalog", (c) => c.json({ ok: true, count: items.length, categories: CATEGORIES, items, verifiedAt: VERIFIED_DATE }));
  app.get("/api/discovered", async (c) => {
    try { return c.json({ ok: true, items: await listDiscoveredTools(c.env.DB, 18) }); }
    catch { return c.json({ ok: true, items: [] }); }
  });
  const rq = (c: { req: { query: (k: string) => string | undefined } }) =>
    clampInputs({
      devices: c.req.query("devices") ? Number(c.req.query("devices")) : undefined,
      sites: c.req.query("sites") ? Number(c.req.query("sites")) : undefined,
      users: c.req.query("users") ? Number(c.req.query("users")) : undefined,
      cycle: c.req.query("cycle") ? (Number(c.req.query("cycle")) === 1 ? 1 : 12) : undefined,
    });
  app.get("/api/export/sample", (c) =>
    new Response(buildNetworkWorkbook({ pro: false, inputs: rq(c) }) as unknown as BodyInit, {
      status: 200,
      headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Content-Disposition": 'attachment; filename="netjabiru-sample-12.xlsx"', "Cache-Control": "no-store" },
    }),
  );
  app.get("/api/export/workbook", async (c) => {
    const token = readCookieValue(c.req.raw, SESSION_COOKIE);
    if (!token) return c.json({ ok: false, error: "Sign in required" }, 401);
    const ov = await loadDirectoryAccountOverview(c.env, token, PRODUCT_ID);
    if (!ov.loggedIn) return c.json({ ok: false, error: "Sign in required" }, 401);
    if (!ov.active) return c.json({ ok: false, error: "Pro workbook required" }, 403);
    return new Response(buildNetworkWorkbook({ pro: true, inputs: rq(c) }) as unknown as BodyInit, {
      status: 200,
      headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Content-Disposition": 'attachment; filename="netjabiru-full-152.xlsx"', "Cache-Control": "no-store" },
    });
  });
  app.post("/api/events", async (c) => {
    if (!isHumanAnalyticsRequest(c.req.raw, PROD_HOST)) return c.json({ ok: true, skipped: true });
    const parsed = z.object({ event: z.string().max(40), slug: z.string().max(120).optional(), route: z.string().max(120).optional(), detail: z.string().max(240).optional(), meta: z.record(z.string(), z.unknown()).optional() }).safeParse(await c.req.json().catch(() => null));
    if (!parsed.success || !allowedEvents.has(parsed.data.event)) return c.json({ ok: false, error: "Invalid event" }, 400);
    const slugVal = parsed.data.slug || parsed.data.route || "/";
    const detailVal = parsed.data.detail || JSON.stringify(parsed.data.meta || {});
    await c.env.DB.prepare("INSERT INTO nj_events (event_type, item_slug, detail, created_at) VALUES (?1,?2,?3,?4)")
      .bind(parsed.data.event, slugVal, detailVal.slice(0, 240), new Date().toISOString()).run().catch(() => {});
    return c.json({ ok: true });
  });
  app.get("/api/budgets", async (c) => {
    const token = readCookieValue(c.req.raw, SESSION_COOKIE);
    if (!token) return c.json({ ok: false, error: "Sign in required" }, 401);
    const ov = await loadDirectoryAccountOverview(c.env, token, PRODUCT_ID);
    if (!ov.loggedIn || !ov.accountId) return c.json({ ok: false, error: "Sign in required" }, 401);
    const r = await c.env.DB.prepare("SELECT id, label, devices, sites, users, cycle, created_at FROM nj_budgets WHERE user_id = ?1 ORDER BY created_at DESC LIMIT 20").bind(ov.accountId).all();
    return c.json({ ok: true, items: r.results || [] });
  });
  app.post("/api/budgets", async (c) => {
    const token = readCookieValue(c.req.raw, SESSION_COOKIE);
    if (!token) return c.json({ ok: false, error: "Sign in required" }, 401);
    const ov = await loadDirectoryAccountOverview(c.env, token, PRODUCT_ID);
    if (!ov.loggedIn || !ov.accountId) return c.json({ ok: false, error: "Sign in required" }, 401);
    const parsed = z.object({ label: z.string().min(2).max(80), devices: z.number(), sites: z.number(), users: z.number(), cycle: z.number() }).safeParse(await c.req.json().catch(() => null));
    if (!parsed.success) return c.json({ ok: false, error: "Invalid setup" }, 400);
    const s = clampInputs({ ...parsed.data, cycle: parsed.data.cycle === 1 ? 1 : 12 });
    await c.env.DB.prepare("INSERT INTO nj_budgets (user_id, label, devices, sites, users, cycle, created_at) VALUES (?1,?2,?3,?4,?5,?6,?7)")
      .bind(ov.accountId, parsed.data.label.trim(), s.devices, s.sites, s.users, s.cycle, new Date().toISOString()).run();
    return c.json({ ok: true }, 201);
  });
  app.get("/api/submissions/mine", async (c) => {
    const token = readCookieValue(c.req.raw, SESSION_COOKIE);
    if (!token) return c.json({ ok: false, error: "Sign in required" }, 401);
    const ov = await loadDirectoryAccountOverview(c.env, token, PRODUCT_ID);
    if (!ov.loggedIn || !ov.accountId) return c.json({ ok: false, error: "Sign in required" }, 401);
    const r = await c.env.DB.prepare("SELECT id, product_name, website_url, category, plan_tier, status, created_at FROM nj_submissions WHERE user_id = ?1 ORDER BY created_at DESC LIMIT 20").bind(ov.accountId).all();
    return c.json({ ok: true, items: r.results || [] });
  });
  app.post("/api/submissions", async (c) => {
    const parsed = z.object({
      toolName: z.string().min(2).max(80),
      websiteUrl: z.string().url().refine((u) => u.startsWith("https://")),
      category: z.string().min(2).max(40),
      pricingModel: z.string().min(2).max(30),
      startingPrice: z.string().max(40).optional(),
      email: z.string().email().max(120),
      summary: z.string().min(10).max(400),
    }).safeParse(await c.req.json().catch(() => null));
    if (!parsed.success) return c.json({ ok: false, error: "Invalid submission fields" }, 400);
    const token = readCookieValue(c.req.raw, SESSION_COOKIE);
    const ov = token ? await loadDirectoryAccountOverview(c.env, token, PRODUCT_ID) : null;
    await c.env.DB.prepare("INSERT INTO nj_submissions (user_id, product_name, website_url, pricing_url, category, notes, plan_tier, status, created_at) VALUES (?1,?2,?3,?4,?5,?6,'standard','pending',?7)")
      .bind(ov?.accountId || "guest", parsed.data.toolName.trim(), parsed.data.websiteUrl, parsed.data.websiteUrl, parsed.data.category, JSON.stringify({ model: parsed.data.pricingModel, price: parsed.data.startingPrice || "", email: parsed.data.email, summary: parsed.data.summary }), new Date().toISOString()).run();
    return c.json({ ok: true }, 201);
  });
  app.post("/api/feedback", async (c) => {
    const body = await c.req.json().catch(() => ({}));
    return fetchWindseedUpstream(c.env, "/api/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, productId: PRODUCT_ID, origin: PROD_ORIGIN }) });
  });
  return app;
}
