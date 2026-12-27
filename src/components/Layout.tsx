import type { ReactNode } from "react";
import { BRAND_MONOGRAM, BRAND_NAME, VERIFIED_DATE } from "../lib/constants";
import { LOCALE_DESCRIPTORS, SUPPORTED_LOCALES, localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import type { Messages } from "../lib/i18n/en";

export function Layout({ locale, basePath, messages: m, children }: { locale: SiteLocale; basePath: string; messages: Messages; children: ReactNode }) {
  const isZh = locale === "zh" || locale === "zh-tw";
  const navItems = [
    { href: "/", label: m.navDir }, { href: "/compare", label: m.navCompare }, { href: "/scenarios", label: m.navScenarios },
    { href: "/guides", label: m.navGuides }, { href: "/oss", label: m.navOss }, { href: "/pricing", label: m.navPricing }, { href: "/submit", label: m.navSubmit },
  ];
  return (
    <div className="nj-shell">
      <header className="nj-topbar">
        <div className="nj-container nj-topbar-inner">
          <a href={localizePath("/", locale)} className="nj-brand">
            <span className="nj-badge" aria-hidden="true">{BRAND_MONOGRAM}</span>
            <span className="nj-brand-name">{BRAND_NAME}</span>
          </a>
          <nav className="nj-nav" aria-label="Main navigation">
            {navItems.map((it) => {
              const active = it.href === "/" ? basePath === "/" : basePath.startsWith(it.href);
              return <a key={it.href} href={localizePath(it.href, locale)} className={`nj-nav-link${active ? " is-active" : ""}`}>{it.label}</a>;
            })}
          </nav>
          <div className="nj-topbar-actions">
            <select aria-label="Language" className="nj-locale-select" value={locale} onChange={(e) => { window.location.href = localizePath(basePath || "/", e.target.value as SiteLocale); }}>
              {SUPPORTED_LOCALES.map((loc) => <option key={loc} value={loc}>{LOCALE_DESCRIPTORS[loc].nativeLabel}</option>)}
            </select>
            <a href={localizePath("/account", locale)} className="nj-acct-btn">{m.navAccount}</a>
          </div>
        </div>
      </header>
      <main className="nj-main">{children}</main>
      <footer className="nj-footer">
        <div className="nj-container nj-footer-grid">
          <div>
            <div className="nj-brand" style={{ marginBottom: 10 }}>
              <span className="nj-badge" aria-hidden="true">{BRAND_MONOGRAM}</span>
              <span className="nj-brand-name">{BRAND_NAME}</span>
            </div>
            <p className="nj-footer-desc">{m.footerAbout}</p>
            <p className="nj-footer-meta">{m.verifiedLabel}: {VERIFIED_DATE}</p>
          </div>
          <div>
            <h2>{m.footerLinks}</h2>
            <ul>
              {navItems.map((it) => <li key={it.href}><a href={localizePath(it.href, locale)}>{it.label}</a></li>)}
              <li><a href={localizePath("/account", locale)}>{m.navAccount}</a></li>
            </ul>
          </div>
          <div className="nj-footer-note">
            <h2>{m.footerNote}</h2>
            <p>
              {isZh
                ? "NetJabiru 汇总公开的网络监控、IPAM/DNS、配置备份、组网 VPN 及宽带 RADIUS 计费软件报价与开源元数据，仅供采购预算参考。不涵盖电信与无线电频谱许可（FCC / Ofcom / ITU）、合法拦截合规签核（CALEA）、工控关键设施认证（SCADA / NERC CIP）、渗透测试授权或网络安全法律意见。请以各厂商官网现行价格为准。"
                : "NetJabiru compiles published network monitoring, IPAM/DNS, NCM backup, mesh VPN, and ISP/WISP RADIUS billing rates plus open-source metadata strictly for software budgeting reference. It excludes telecom and spectrum licensing (FCC / Ofcom / ITU), lawful-intercept compliance (CALEA), SCADA or NERC CIP sign-off, penetration-testing authorization, and network-security legal advice. Verify current tiers directly with each vendor."}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
