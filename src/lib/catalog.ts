import rawData from "../data/catalog-min.json";
import mediaData from "../data/media-manifest.json";

export type TierKind = "commercial" | "freemium" | "oss" | "quote";
export type FormulaKind = "flat" | "device_rate" | "site_pack" | "per_user" | "free" | "oss" | "quote";

export interface CatalogItem {
  slug: string; name: string; category: string; tier: TierKind; website: string; pricingUrl: string;
  pricingLabel: string; summary: string; formula: FormulaKind; base: number; rate: number; included: number;
  unitNote: string; billingBasis: string; stars?: number; forks?: number; license?: string; language?: string;
  repo?: string; pushedAt?: string; stale?: boolean;
}
export interface NetworkInputs { devices: number; sites: number; users: number; cycle: 1 | 12; }
export interface ComparePair { slug: string; a: string; b: string; noteEn: string; noteZh: string; }
export interface BudgetScenario { id: string; titleEn: string; titleZh: string; devices: number; sites: number; users: number; cycle: 1 | 12; stack: string[]; }
interface CompactRow {
  s: string; n: string; c: string; t: TierKind; w: string; p: string; pl: string; d: string;
  f: FormulaKind; b: number; r: number; inc: number; u: string; bb: string;
  st?: number; fk?: number; li?: string; lg?: string; rp?: string; pa?: string; sl?: boolean;
}

const manifest = mediaData as { logos: Record<string, string>; previews: Record<string, string> };
export const items: CatalogItem[] = (rawData as CompactRow[]).map((x) => ({
  slug: x.s, name: x.n, category: x.c, tier: x.t, website: x.w, pricingUrl: x.p, pricingLabel: x.pl,
  summary: x.d, formula: x.f, base: x.b, rate: x.r, included: x.inc, unitNote: x.u, billingBasis: x.bb,
  stars: x.st, forks: x.fk, license: x.li, language: x.lg, repo: x.rp, pushedAt: x.pa, stale: x.sl,
}));
export const ITEM_MAP: Record<string, CatalogItem> = Object.fromEntries(items.map((x) => [x.slug, x]));
export const getItem = (slug: string): CatalogItem | undefined => ITEM_MAP[slug];
export const getLogo = (slug: string): string | undefined => manifest.logos[slug];
export const getPreview = (slug: string): string | undefined => manifest.previews[slug];
export const commercialItems = items.filter((x) => x.tier === "commercial");
export const freemiumItems = items.filter((x) => x.tier === "freemium");
export const pricedItems = items.filter((x) => x.tier === "commercial" || x.tier === "freemium");
export const ossItems = items.filter((x) => x.tier === "oss");
export const quoteItems = items.filter((x) => x.tier === "quote");
export const TOTAL_OSS_STARS = ossItems.reduce((acc, x) => acc + (x.stars || 0), 0);
export const TOTAL_OSS_FORKS = ossItems.reduce((acc, x) => acc + (x.forks || 0), 0);

export const CATEGORIES = [...new Set(items.map((x) => x.category))];
export const CATEGORY_MAP: Record<string, { labelEn: string; labelZh: string }> = {
  "network-monitoring-snmp": { labelEn: "SNMP & Monitor", labelZh: "网络监控" },
  "ipam-ddi-dns-dhcp": { labelEn: "IPAM & DNS", labelZh: "IPAM 与解析" },
  "ncm-config-topology": { labelEn: "Config Backup", labelZh: "配置备份" },
  "mesh-vpn-sase-sdwan": { labelEn: "Mesh VPN", labelZh: "组网与接入" },
  "isp-wisp-billing-radius": { labelEn: "ISP & RADIUS", labelZh: "宽带与认证" },
  "syslog-netflow-packet": { labelEn: "Flow & Syslog", labelZh: "流量与日志" },
  "oss-network-tools": { labelEn: "Open Source", labelZh: "开源工具" },
};

export function clampInputs(raw: Partial<NetworkInputs>): NetworkInputs {
  const num = (v: unknown, def: number, min: number, max: number) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : def;
  };
  return {
    devices: num(raw.devices, 120, 1, 50000),
    sites: num(raw.sites, 8, 1, 2000),
    users: num(raw.users, 25, 1, 10000),
    cycle: Number(raw.cycle) === 1 ? 1 : 12,
  };
}

export function estimateMonthlyUsd(it: CatalogItem | undefined, raw: Partial<NetworkInputs>): number | null {
  if (!it) return null;
  const s = clampInputs(raw);
  const flex = /annual/i.test(it.billingBasis) && !/one-time/i.test(it.billingBasis) && s.cycle === 1 ? 1.2 : 1;
  if (it.formula === "quote") return null;
  if (it.formula === "free" || it.formula === "oss") return 0;
  if (it.formula === "flat") return Math.round(it.base * flex * 100) / 100;
  if (it.formula === "device_rate") return Math.round(Math.max(it.base, it.rate * s.devices) * flex * 100) / 100;
  if (it.formula === "site_pack") return Math.round(it.base * s.sites * flex * 100) / 100;
  if (it.formula === "per_user") return Math.round(Math.max(it.base, it.rate * s.users) * flex * 100) / 100;
  return null;
}

export function estimateAnnualUsd(it: CatalogItem | undefined, raw: Partial<NetworkInputs>): number | null {
  const m = estimateMonthlyUsd(it, raw);
  return m === null ? null : Math.round(m * 12 * 100) / 100;
}

export const COMPARE_PAIRS: ComparePair[] = [
  { slug: "prtg-500-vs-prtg-1000", a: "prtg-500", b: "prtg-1000", noteEn: "$200/mo 50-device vs $358/mo 100-device SNMP monitor", noteZh: "对比 PRTG 50 台与 100 台设备监控年付折算月费" },
  { slug: "prtg-1000-vs-prtg-2500", a: "prtg-1000", b: "prtg-2500", noteEn: "$358/mo PRTG 1000 vs $742/mo PRTG 2500 sensor cap", noteZh: "对比 PRTG 1000 与 2500 传感器配额月费" },
  { slug: "prtg-2500-vs-prtg-5000", a: "prtg-2500", b: "prtg-5000", noteEn: "$742/mo vs $1,300/mo enterprise SNMP monitoring", noteZh: "对比 PRTG 2500 与 5000 档位月费" },
  { slug: "prtg-500-vs-domotz-msp", a: "prtg-500", b: "domotz-msp", noteEn: "Sensor-pack PRTG vs per-site Domotz collector", noteZh: "对比按传感器打包与按站点采集器计费" },
  { slug: "prtg-500-vs-checkmk-pro", a: "prtg-500", b: "checkmk-pro", noteEn: "$200/mo PRTG 500 vs €190/mo (~$205) Checkmk Pro", noteZh: "对比 PRTG 500 与 Checkmk Pro 基础 100 主机费用" },
  { slug: "checkmk-pro-vs-checkmk-ult", a: "checkmk-pro", b: "checkmk-ult", noteEn: "€190/mo Pro vs €275/mo Ultimate hybrid observability", noteZh: "对比 Checkmk Pro 与 Ultimate 混合监控报价" },
  { slug: "obkio-starter-vs-netbeez-starter", a: "obkio-starter", b: "netbeez-starter", noteEn: "$249/mo Obkio vs $420/mo NetBeez synthetic WAN tests", noteZh: "对比两款合成广域网与语音质量监测月费" },
  { slug: "netbeez-starter-vs-netbeez-pro", a: "netbeez-starter", b: "netbeez-pro", noteEn: "$420/mo SMB vs $800/mo multi-branch NetBeez agents", noteZh: "对比 NetBeez 入门档与专业档月费" },
  { slug: "site24x7-net-basic-vs-site24x7-net-pro", a: "site24x7-net-basic", b: "site24x7-net-pro", noteEn: "$9/mo basic vs $42/mo All-in-One Pro annual rate", noteZh: "对比 Site24x7 基础监控与综合网络监控年付价" },
  { slug: "domotz-msp-vs-obkio-starter", a: "domotz-msp", b: "obkio-starter", noteEn: "Per-site collector monitoring vs 3-site WAN synth pack", noteZh: "对比按站点采集与固定 3 站点广域网监测" },
  { slug: "cloudns-prem-s-vs-cloudns-prem-m", a: "cloudns-prem-s", b: "cloudns-prem-m", noteEn: "$2.95/mo 5 zones vs $4.95/mo 50 zones Anycast DNS", noteZh: "对比 ClouDNS 5 域名与 50 域名套餐" },
  { slug: "cloudns-prem-m-vs-cloudns-prem-l", a: "cloudns-prem-m", b: "cloudns-prem-l", noteEn: "$4.95/mo 50 zones vs $14.95/mo 400 zones DNS", noteZh: "对比 ClouDNS 50 域名与 400 域名套餐" },
  { slug: "dnsimple-solo-pro-vs-dnsimple-teams", a: "dnsimple-solo-pro", b: "dnsimple-teams", noteEn: "$19/mo solo DNS API vs $29/mo team RBAC base", noteZh: "对比 DNSimple 单人与团队版基础月费" },
  { slug: "nextdns-business-vs-controld-org", a: "nextdns-business", b: "controld-org", noteEn: "€19.90/mo flat 50-user vs $2/endpoint Control D DNS", noteZh: "对比定额 50 人与按终端计费的企业加密 DNS" },
  { slug: "controld-org-vs-dnsfilter-pro", a: "controld-org", b: "dnsfilter-pro", noteEn: "$2/endpoint Control D vs $2.25/user DNSFilter Pro", noteZh: "对比 Control D 与 DNSFilter 威胁防护解析费用" },
  { slug: "cloudns-prem-l-vs-dnsimple-teams", a: "cloudns-prem-l", b: "dnsimple-teams", noteEn: "$14.95/mo 400-zone pack vs $29/mo + $0.50/zone API", noteZh: "对比 ClouDNS 高配打包与 DNSimple 自动化接口" },
  { slug: "unimus-std-vs-unimus-adv", a: "unimus-std", b: "unimus-adv", noteEn: "$6.90/yr vs $9.70/yr per-device config backup", noteZh: "对比 Unimus 标准版与进阶合规版单台年费" },
  { slug: "unimus-std-vs-rconfig-starter", a: "unimus-std", b: "rconfig-starter", noteEn: "Per-device Unimus vs $2,999/yr 300-device rConfig", noteZh: "对比按台计费 Unimus 与 300 台定额 rConfig" },
  { slug: "unimus-adv-vs-rconfig-std", a: "unimus-adv", b: "rconfig-std", noteEn: "Per-device Advanced vs $4,499/yr 1,000-device rConfig", noteZh: "对比 Unimus 进阶版与千台定额 rConfig" },
  { slug: "unimus-unlim-std-vs-rconfig-std", a: "unimus-unlim-std", b: "rconfig-std", noteEn: "$9,900/yr unlimited vs $4,499/yr 1,000-device cap", noteZh: "对比不限设备数与千台上限的年度配置备份费用" },
  { slug: "unimus-free-vs-rconfig-core", a: "unimus-free", b: "rconfig-core", noteEn: "10-device Unimus Free vs unlimited rConfig Core", noteZh: "对比两款免费网络配置备份入门档" },
  { slug: "zerotier-essential-vs-zerotier-scale", a: "zerotier-essential", b: "zerotier-scale", noteEn: "$18/mo SMB vs $179/mo large SD-WAN license", noteZh: "对比 ZeroTier 商业入门与规模档月费" },
  { slug: "twingate-teams-vs-twingate-biz", a: "twingate-teams", b: "twingate-biz", noteEn: "$5/user Teams vs $10/user Business zero-trust access", noteZh: "对比 Twingate 团队版与商业版每席位月费" },
  { slug: "firezone-team-vs-firezone-biz", a: "firezone-team", b: "firezone-biz", noteEn: "$50/seat/yr Team vs $80/seat/yr Business WireGuard", noteZh: "对比 Firezone 团队版与商业版席位年费" },
  { slug: "twingate-teams-vs-firezone-team", a: "twingate-teams", b: "firezone-team", noteEn: "$5/user Twingate vs $4.17/seat Firezone annual eq.", noteZh: "对比 Twingate 与 Firezone 零信任接入单席位成本" },
  { slug: "netbird-team-vs-cloudflare-zt-std", a: "netbird-team", b: "cloudflare-zt-std", noteEn: "€6/user NetBird vs $7/user Cloudflare Zero Trust", noteZh: "对比 NetBird 团队版与 Cloudflare 零信任单价" },
  { slug: "cloudflare-zt-std-vs-nordlayer-lite", a: "cloudflare-zt-std", b: "nordlayer-lite", noteEn: "$7/user Cloudflare ZT vs $8/user NordLayer (5 min)", noteZh: "对比 Cloudflare 与 NordLayer 商业远程接入费用" },
  { slug: "netmaker-team-vs-zerotier-essential", a: "netmaker-team", b: "zerotier-essential", noteEn: "$2/connection WireGuard vs $18/mo flat ZeroTier", noteZh: "对比按连接计费 WireGuard 与定额虚拟局域网" },
  { slug: "splynx-400-vs-ironwifi-guest", a: "splynx-400", b: "ironwifi-guest", noteEn: "$255/mo 400-sub ISP suite vs $65/mo guest WiFi RADIUS", noteZh: "对比 Splynx 宽带计费套件与 IronWiFi 访客认证" },
  { slug: "ironwifi-guest-vs-ironwifi-emp", a: "ironwifi-guest", b: "ironwifi-emp", noteEn: "$13/AP guest portal vs $6.50/user 802.1X RADIUS", noteZh: "对比 IronWiFi 按 AP 与按员工席位认证费用" },
  { slug: "portnox-core-vs-ironwifi-emp", a: "portnox-core", b: "ironwifi-emp", noteEn: "$1/device cloud NAC vs $6.50/user 802.1X WiFi", noteZh: "对比按终端设备与按用户计费的云端 RADIUS 认证" },
  { slug: "oss-zabbix-vs-oss-uptime-kuma", a: "oss-zabbix", b: "oss-uptime-kuma", noteEn: "Enterprise SNMP Zabbix vs lightweight Uptime Kuma", noteZh: "对比 Zabbix 与 Uptime Kuma 开源监控适用场景" },
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  { id: "zero-cost-homelab", titleEn: "Zero-Cost Network Lab", titleZh: "零预算开源运维起步", devices: 20, sites: 1, users: 3, cycle: 12, stack: ["oss-zabbix", "oss-netbox", "oss-oxidized", "tailscale-personal"] },
  { id: "solo-netadmin", titleEn: "Solo Network Admin", titleZh: "单人网管基础组合", devices: 40, sites: 2, users: 5, cycle: 12, stack: ["site24x7-net-basic", "cloudns-prem-m", "unimus-std", "twingate-starter"] },
  { id: "small-msp-3sites", titleEn: "Small MSP (3 Sites)", titleZh: "3 站点小型代维", devices: 90, sites: 3, users: 10, cycle: 12, stack: ["domotz-msp", "unimus-std", "cloudns-prem-m", "firezone-team"] },
  { id: "smb-office-120", titleEn: "SMB Office (120 Devices)", titleZh: "中型办公网（120 台）", devices: 120, sites: 4, users: 25, cycle: 12, stack: ["prtg-500", "dnsimple-teams", "unimus-std", "twingate-teams"] },
  { id: "multi-branch-8", titleEn: "Multi-Branch (8 Sites)", titleZh: "8 分支连锁网络", devices: 180, sites: 8, users: 40, cycle: 12, stack: ["domotz-msp", "unimus-adv", "controld-org", "netbird-team"] },
  { id: "wisp-starter-400", titleEn: "WISP Starter (400 Subs)", titleZh: "400 户小型宽带运营", devices: 150, sites: 5, users: 12, cycle: 12, stack: ["splynx-400", "unimus-std", "cloudns-prem-l", "oss-freeradius-server"] },
  { id: "campus-wifi-radius", titleEn: "Campus 802.1X WiFi", titleZh: "园区 802.1X 认证", devices: 200, sites: 4, users: 50, cycle: 12, stack: ["portnox-core", "ironwifi-emp", "checkmk-pro"] },
  { id: "dns-first-saas", titleEn: "DNS & Filtering Stack", titleZh: "多域名解析与防护", devices: 100, sites: 3, users: 30, cycle: 12, stack: ["cloudns-prem-l", "dnsimple-teams", "dnsfilter-pro"] },
  { id: "lean-ztna-25", titleEn: "Lean Zero-Trust (25 Seats)", titleZh: "25 席位零信任组网", devices: 60, sites: 2, users: 25, cycle: 12, stack: ["cloudflare-zt-free", "firezone-team", "oss-headscale"] },
  { id: "eu-checkmk-team", titleEn: "EU Checkmk Stack", titleZh: "欧洲 Checkmk 监控", devices: 150, sites: 6, users: 20, cycle: 12, stack: ["checkmk-pro", "nextdns-business", "netbird-team"] },
  { id: "config-compliance", titleEn: "Config Audit Team", titleZh: "网络配置合规备份", devices: 300, sites: 8, users: 15, cycle: 12, stack: ["rconfig-starter", "unimus-adv", "site24x7-net-pro"] },
  { id: "voip-wan-quality", titleEn: "VoIP & WAN Quality", titleZh: "语音与广域网监测", devices: 120, sites: 6, users: 30, cycle: 12, stack: ["obkio-starter", "prtg-500", "twingate-teams"] },
  { id: "regional-msp-15", titleEn: "Regional MSP (15 Sites)", titleZh: "15 站点区域代维", devices: 400, sites: 15, users: 20, cycle: 12, stack: ["domotz-msp", "rconfig-std", "dnsfilter-pro", "nordlayer-lite"] },
  { id: "hybrid-cloud-mesh", titleEn: "Hybrid Cloud Mesh", titleZh: "混合云组网互联", devices: 200, sites: 6, users: 60, cycle: 12, stack: ["netmaker-team", "zerotier-scale", "cloudflare-zt-std"] },
  { id: "oss-routing-core", titleEn: "Open-Source Routing Core", titleZh: "开源路由与流量采集", devices: 250, sites: 4, users: 10, cycle: 12, stack: ["oss-vyos-build", "oss-core", "oss-ntopng", "oss-akvorado"] },
  { id: "isp-growth-1000", titleEn: "Growing ISP (2× Packs)", titleZh: "成长型宽带运营商", devices: 600, sites: 12, users: 30, cycle: 12, stack: ["splynx-400", "prtg-1000", "rconfig-std", "oss-smokeping"] },
  { id: "mid-enterprise-250", titleEn: "Mid Enterprise (250 Dev)", titleZh: "中型企业（250 台）", devices: 250, sites: 10, users: 80, cycle: 12, stack: ["prtg-2500", "unimus-adv", "cloudflare-zt-std", "dnsfilter-pro"] },
  { id: "synthetic-branch-pro", titleEn: "Branch Synthetic Suite", titleZh: "多分支合成监测", devices: 300, sites: 20, users: 40, cycle: 12, stack: ["netbeez-starter", "checkmk-ult", "firezone-biz"] },
  { id: "global-netops-500", titleEn: "Global NetOps (500 Dev)", titleZh: "全球运维（500 台）", devices: 500, sites: 25, users: 120, cycle: 12, stack: ["prtg-5000", "unimus-unlim-std", "netbeez-pro", "twingate-biz"] },
  { id: "flex-monthly-120", titleEn: "Monthly-Flex Ops (120)", titleZh: "按月灵活计费测试", devices: 120, sites: 4, users: 25, cycle: 1, stack: ["prtg-500", "unimus-std", "twingate-teams", "dnsfilter-pro"] },
  { id: "hotel-guest-wifi", titleEn: "Hospitality Guest WiFi", titleZh: "门店访客认证网络", devices: 100, sites: 5, users: 15, cycle: 12, stack: ["ironwifi-guest", "domotz-msp", "nextdns-business"] },
  { id: "sdwan-retail-20", titleEn: "Retail SD-WAN (20 Sites)", titleZh: "连锁门店 SD-WAN", devices: 220, sites: 20, users: 50, cycle: 12, stack: ["zerotier-scale", "domotz-msp", "controld-org"] },
  { id: "flow-telemetry-oss", titleEn: "Flow & Telemetry OSS", titleZh: "开源流量分析栈", devices: 400, sites: 8, users: 15, cycle: 12, stack: ["oss-netdata", "oss-ntopng", "oss-fastnetmon", "oss-snmp-exporter"] },
  { id: "full-zero-trust-100", titleEn: "Zero-Trust Access (100)", titleZh: "百人零信任接入", devices: 180, sites: 6, users: 100, cycle: 12, stack: ["cloudflare-zt-std", "firezone-biz", "portnox-core", "dnsimple-teams"] },
];
