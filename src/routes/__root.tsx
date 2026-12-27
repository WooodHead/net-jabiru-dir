import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/fira-code/400.css";
import "@fontsource/fira-code/600.css";
import "remixicon/fonts/remixicon.css";
import "../lib/shared-kit/directory-base-ux.css";
import "../styles/app.css";

import { HeadContent, Outlet, Scripts, createRootRoute, useRouterState } from "@tanstack/react-router";
import { NotFoundView } from "../components/missing";
import { BRAND_NAME, PROD_HOST, PROD_ORIGIN } from "../lib/constants";
import { LOCALE_DESCRIPTORS, extractLocaleFromPathname } from "../lib/i18n-prefix-seo";
import { CLARITY_ID, GA4_ID } from "../lib/telemetry";

const ANALYTICS_BOOTSTRAP = `(function(){if(location.hostname!=='${PROD_HOST}'||navigator.webdriver)return;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA4_ID}';document.head.appendChild(s);window.dataLayer=window.dataLayer||[];function g(){dataLayer.push(arguments);}window.gtag=g;g('js',new Date());g('config','${GA4_ID}');(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,'clarity','script','${CLARITY_ID}');})();`;

export const Route = createRootRoute({
  notFoundComponent: NotFoundView,
  head: () => ({
    meta: [
      { charSet: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "twitter:card", content: "summary" }, { name: "theme-color", content: "#1d4ed8" }, { property: "og:site_name", content: BRAND_NAME },
    ],
    links: [{ rel: "sitemap", type: "application/xml", href: `${PROD_ORIGIN}/sitemap.xml` }],
  }),
  component: () => {
    const pathname = useRouterState({ select: (s) => s.location.pathname });
    const loc = extractLocaleFromPathname(pathname);
    return (
      <html lang={LOCALE_DESCRIPTORS[loc]?.htmlLang || "en"}>
        <head><HeadContent /><script dangerouslySetInnerHTML={{ __html: ANALYTICS_BOOTSTRAP }} /></head>
        <body><Outlet /><Scripts /></body>
      </html>
    );
  },
});
