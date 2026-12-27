import { createFileRoute } from "@tanstack/react-router";
import { NetJabiruApp } from "../components/pages";
import { BRAND_NAME, PROD_ORIGIN } from "../lib/constants";
import en from "../lib/i18n/en";
import { buildNoImageSeoHead } from "../lib/seo-head";

export const Route = createFileRoute("/")({
  head: () => buildNoImageSeoHead({ origin: PROD_ORIGIN, pathname: "/", locale: "en", title: `${BRAND_NAME} — ${en.siteTagline}`, description: en.heroLead, ogType: "website" }),
  component: IndexPage,
});

function IndexPage() {
  const sp = typeof window === "undefined" ? {} : Object.fromEntries(new URLSearchParams(window.location.search));
  return <NetJabiruApp rawPathname="/" searchParams={sp} initialMessages={en} />;
}
