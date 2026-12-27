import handler from "@tanstack/react-start/server-entry";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, items } from "../lib/catalog";
import { PROD_ORIGIN, VERIFIED_DATE } from "../lib/constants";
import { GUIDE_METAS } from "../lib/guides";
import { BILINGUAL_ONLY_LOCALES, LOCALE_DESCRIPTORS, SUPPORTED_LOCALES, buildLegacyLangRedirectResponse, localizePath } from "../lib/i18n-prefix-seo";
import { createApiApp, type WorkerEnv } from "./api";
import { runDiscoverySync } from "./discovery";

const api = createApiApp();

function buildSitemapXml(): string {
  const fullPaths = ["/", "/compare", "/scenarios", "/oss", "/pricing", "/submit", ...items.map((x) => `/tools/${x.slug}`), ...COMPARE_PAIRS.map((p) => `/compare/${p.slug}`)];
  const rows: string[] = [];
  for (const base of fullPaths) {
    for (const loc of SUPPORTED_LOCALES) {
      const locUrl = `${PROD_ORIGIN}${localizePath(base, loc)}`;
      const alts = SUPPORTED_LOCALES.map((alt) => `<xhtml:link rel="alternate" hreflang="${LOCALE_DESCRIPTORS[alt].hreflang}" href="${PROD_ORIGIN}${localizePath(base, alt)}"/>`).join("");
      rows.push(`<url><loc>${locUrl}</loc>${alts}<xhtml:link rel="alternate" hreflang="x-default" href="${PROD_ORIGIN}${localizePath(base, "en")}"/><lastmod>${VERIFIED_DATE}</lastmod></url>`);
    }
  }
  const guidePaths = ["/guides", ...GUIDE_METAS.map((g) => `/guides/${g.slug}`)];
  for (const base of guidePaths) {
    for (const loc of BILINGUAL_ONLY_LOCALES) {
      const locUrl = `${PROD_ORIGIN}${localizePath(base, loc)}`;
      const alts = BILINGUAL_ONLY_LOCALES.map((alt) => `<xhtml:link rel="alternate" hreflang="${LOCALE_DESCRIPTORS[alt].hreflang}" href="${PROD_ORIGIN}${localizePath(base, alt)}"/>`).join("");
      rows.push(`<url><loc>${locUrl}</loc>${alts}<xhtml:link rel="alternate" hreflang="x-default" href="${PROD_ORIGIN}${localizePath(base, "en")}"/><lastmod>${VERIFIED_DATE}</lastmod></url>`);
    }
  }
  void BUDGET_SCENARIOS;
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${rows.join("")}</urlset>`;
}

export default {
  async fetch(request: Request, env: WorkerEnv, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const p = url.pathname;
    if (p === "/favicon.ico") return new Response(null, { status: 204 });
    if (p === "/robots.txt") {
      const dev = env.SITE_STAGE === "dev" || url.host.includes("-dev.");
      return new Response(
        dev ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /account\nSitemap: ${PROD_ORIGIN}/sitemap.xml\n`,
        { headers: { "Content-Type": "text/plain; charset=utf-8" } },
      );
    }
    if (p === "/sitemap.xml") return new Response(buildSitemapXml(), { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
    if (env.INDEXNOW_KEY && p === `/${env.INDEXNOW_KEY}.txt`) return new Response(env.INDEXNOW_KEY, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
    const lr = buildLegacyLangRedirectResponse(request);
    if (lr) return lr;
    if (p.startsWith("/api/")) return api.fetch(request, env, ctx);
    if (p.startsWith("/ph/")) {
      return fetch(`https://us.i.posthog.com${p.slice(3)}${url.search}`, {
        method: request.method,
        headers: request.headers,
        body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
      }).catch(() => new Response(null, { status: 204 }));
    }
    if (p.startsWith("/media/") || p.startsWith("/assets/")) {
      if (env.ASSETS) {
        const res = await env.ASSETS.fetch(request);
        if (res.status < 400) return res;
      }
      return new Response("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex" } });
    }
    const resp = await handler.fetch(request, env as unknown as Parameters<typeof handler.fetch>[1]);
    if (env.SITE_STAGE === "dev" || url.host.includes("-dev.") || resp.status === 404) {
      const headers = new Headers(resp.headers);
      headers.set("X-Robots-Tag", "noindex, nofollow");
      return new Response(resp.body, { status: resp.status, headers });
    }
    return resp;
  },
  async scheduled(_evt: ScheduledEvent, env: WorkerEnv, ctx: ExecutionContext) {
    ctx.waitUntil(runDiscoverySync(env.DB).catch(() => 0));
  },
};
