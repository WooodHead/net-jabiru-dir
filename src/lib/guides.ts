export interface GuideSection { h2: string; body: string[]; bullets?: string[]; }
export interface GuideDoc { slug: string; title: string; summary: string; readTime: string; updatedAt: string; sections: GuideSection[]; }
export interface GuideMeta { slug: string; titleEn: string; titleZh: string; summaryEn: string; summaryZh: string; readTime: string; }

export const GUIDE_METAS: GuideMeta[] = [
  {
    slug: "network-monitoring-snmp-pricing-2026",
    titleEn: "SNMP & Network Monitoring Pricing Guide (2026)",
    titleZh: "2026 年网络监控与 SNMP 软件价格指南",
    summaryEn: "Compare sensor tiers, per-collector pricing, and host packs across Paessler PRTG, Domotz, Checkmk, Obkio, NetBeez, and Site24x7.",
    summaryZh: "对比 Paessler PRTG、Domotz、Checkmk、Obkio、NetBeez 与 Site24x7 的传感器、采集器与主机计费方案。",
    readTime: "7 min",
  },
  {
    slug: "ipam-ddi-and-ncm-backup-pricing-2026",
    titleEn: "IPAM, DNS & Network Config Backup Pricing (2026)",
    titleZh: "2026 年 IPAM、权威 DNS 与网络配置备份价格指南",
    summaryEn: "Break down Anycast DNS zones, protective DNS filtering, and NCM config backup licensing across ClouDNS, DNSimple, Unimus, and rConfig.",
    summaryZh: "拆解 ClouDNS、DNSimple、Control D、DNSFilter、Unimus 与 rConfig 的域名区与单设备备份定价。",
    readTime: "7 min",
  },
  {
    slug: "mesh-vpn-sase-and-isp-radius-pricing-2026",
    titleEn: "Mesh VPN, ZTNA & ISP/WISP RADIUS Billing (2026)",
    titleZh: "2026 年组网 VPN、零信任接入与宽带 RADIUS 计费指南",
    summaryEn: "Evaluate free seat caps, per-user zero-trust pricing, and ISP billing across Tailscale, Twingate, Firezone, NetBird, Cloudflare, Splynx, and IronWiFi.",
    summaryZh: "评估 Tailscale、Twingate、Firezone、NetBird、Cloudflare Zero Trust、Splynx 与 IronWiFi 的席位及订阅计费。",
    readTime: "7 min",
  },
  {
    slug: "open-source-network-monitoring-routing-repos-2026",
    titleEn: "23 Open-Source Network Monitoring & Routing Repos (2026)",
    titleZh: "2026 年 23 个开源网络监控、组网与路由仓库盘点",
    summaryEn: "Live audit of 23 SPDX-licensed repositories totaling 462,201 stars and 47,763 forks across Zabbix, NetBox, Netdata, Uptime Kuma, Headscale, and CoreDNS.",
    summaryZh: "汇总 Zabbix、NetBox、Netdata、Uptime Kuma、Headscale 与 CoreDNS 等 23 个仓库（合计 462,201 星标 / 47,763 分支）。",
    readTime: "8 min",
  },
];

export async function loadGuide(slug: string, lang: "en" | "zh"): Promise<GuideDoc | null> {
  if (slug === "network-monitoring-snmp-pricing-2026") { const m = await import("../data/guides/network-monitoring-snmp-pricing"); return lang === "zh" ? m.zh : m.en; }
  if (slug === "ipam-ddi-and-ncm-backup-pricing-2026") { const m = await import("../data/guides/ipam-ddi-and-ncm-backup-pricing"); return lang === "zh" ? m.zh : m.en; }
  if (slug === "mesh-vpn-sase-and-isp-radius-pricing-2026") { const m = await import("../data/guides/mesh-vpn-sase-and-isp-radius-pricing"); return lang === "zh" ? m.zh : m.en; }
  if (slug === "open-source-network-monitoring-routing-repos-2026") { const m = await import("../data/guides/open-source-network-monitoring-routing-repos"); return lang === "zh" ? m.zh : m.en; }
  return null;
}
export const loadGuideContent = loadGuide;
