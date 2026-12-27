import { createFileRoute, notFound } from "@tanstack/react-router";
import { NetJabiruApp } from "../components/pages";
import { COMPARE_PAIRS, getItem } from "../lib/catalog";
import { BRAND_NAME, PROD_ORIGIN } from "../lib/constants";
import { GUIDE_METAS, loadGuideContent } from "../lib/guides";
import { loadMessages } from "../lib/i18n";
import { BILINGUAL_ONLY_LOCALES, extractLocaleFromPathname, stripLocalePrefix } from "../lib/i18n-prefix-seo";
import { buildNoImageSeoHead } from "../lib/seo-head";

export const Route = createFileRoute("/$")({
  loader: async ({ params }) => {
    const raw = `/${params._splat || ""}`;
    const norm = raw.length > 1 && raw.endsWith("/") ? raw.slice(0, -1) : raw;
    const locale = extractLocaleFromPathname(norm);
    const bare = stripLocalePrefix(norm) || "/";
    const zh = locale === "zh" || locale === "zh-tw";
    const messages = await loadMessages(locale);
    if (bare === "/") return { norm, bare, locale, title: `${BRAND_NAME} — ${messages.siteTagline}`, desc: messages.heroLead, messages, guide: null, ogType: "website" as const, noindex: false, enabledLocales: undefined };
    if (bare === "/compare") return { norm, bare, locale, title: `${messages.compareTitle} | ${BRAND_NAME}`, desc: messages.compareLead, messages, guide: null, ogType: "website" as const, noindex: false, enabledLocales: undefined };
    if (bare.startsWith("/compare/")) {
      const pair = COMPARE_PAIRS.find((p) => p.slug === bare.slice("/compare/".length));
      if (!pair) throw notFound();
      return { norm, bare, locale, title: `${getItem(pair.a)?.name || pair.a} vs ${getItem(pair.b)?.name || pair.b} | ${BRAND_NAME}`, desc: zh ? pair.noteZh : pair.noteEn, messages, guide: null, ogType: "website" as const, noindex: false, enabledLocales: undefined };
    }
    if (bare === "/scenarios") return { norm, bare, locale, title: `${messages.scenariosTitle} | ${BRAND_NAME}`, desc: messages.scenariosLead, messages, guide: null, ogType: "website" as const, noindex: false, enabledLocales: undefined };
    if (bare === "/guides") return { norm, bare, locale, title: `${messages.guidesTitle} | ${BRAND_NAME}`, desc: messages.guidesLead, messages, guide: null, ogType: "website" as const, noindex: false, enabledLocales: BILINGUAL_ONLY_LOCALES };
    if (bare.startsWith("/guides/")) {
      const slug = bare.slice("/guides/".length);
      if (!GUIDE_METAS.find((g) => g.slug === slug)) throw notFound();
      const guide = await loadGuideContent(slug, zh ? "zh" : "en");
      if (!guide) throw notFound();
      return { norm, bare, locale, title: `${guide.title} | ${BRAND_NAME}`, desc: guide.summary, messages, guide, ogType: "article" as const, noindex: false, enabledLocales: BILINGUAL_ONLY_LOCALES };
    }
    if (bare.startsWith("/tools/")) {
      const it = getItem(bare.slice("/tools/".length));
      if (!it) throw notFound();
      return { norm, bare, locale, title: `${it.name} | ${BRAND_NAME}`, desc: it.summary, messages, guide: null, ogType: "website" as const, noindex: false, enabledLocales: undefined };
    }
    if (bare === "/pricing") return { norm, bare, locale, title: `${messages.pricingTitle} | ${BRAND_NAME}`, desc: messages.pricingLead, messages, guide: null, ogType: "website" as const, noindex: false, enabledLocales: undefined };
    if (bare === "/submit") return { norm, bare, locale, title: `${messages.submitTitle} | ${BRAND_NAME}`, desc: messages.submitLead, messages, guide: null, ogType: "website" as const, noindex: false, enabledLocales: undefined };
    if (bare === "/account") return { norm, bare, locale, title: `${messages.accountTitle} | ${BRAND_NAME}`, desc: messages.accountLead, messages, guide: null, ogType: "website" as const, noindex: true, enabledLocales: undefined };
    if (bare === "/oss") return { norm, bare, locale, title: `${messages.ossTitle} | ${BRAND_NAME}`, desc: messages.ossLead, messages, guide: null, ogType: "website" as const, noindex: false, enabledLocales: undefined };
    throw notFound();
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const seo = buildNoImageSeoHead({ origin: PROD_ORIGIN, pathname: loaderData.bare, locale: loaderData.locale, title: loaderData.title, description: loaderData.desc, ogType: loaderData.ogType, enabledLocales: loaderData.enabledLocales });
    if (loaderData.noindex) seo.meta.push({ name: "robots", content: "noindex,nofollow" });
    return seo;
  },
  component: CatchAllPage,
});

function CatchAllPage() {
  const data = Route.useLoaderData();
  const sp = typeof window === "undefined" ? {} : Object.fromEntries(new URLSearchParams(window.location.search));
  return <NetJabiruApp rawPathname={data.norm} searchParams={sp} initialMessages={data.messages} initialGuide={data.guide} />;
}
