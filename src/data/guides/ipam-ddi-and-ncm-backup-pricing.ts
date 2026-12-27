import type { GuideDoc } from "../../lib/guides";

export const en: GuideDoc = {
  slug: "ipam-ddi-and-ncm-backup-pricing-2026",
  title: "IPAM, DNS & Network Config Backup Pricing (2026)",
  summary:
    "Break down Anycast DNS zones, protective DNS filtering, and NCM config backup licensing across ClouDNS, DNSimple, Control D, DNSFilter, Unimus, and rConfig.",
  readTime: "7 min",
  updatedAt: "2026-12-27",
  sections: [
    {
      h2: "Three Separate Budgets Under One Category",
      body: [
        "Teams often lump IPAM, authoritative DNS, protective DNS filtering, and network config backup (NCM) into a single quote request. In the published catalog, each layer bills on a different unit: zones and query volume, endpoints or employees, and network devices.",
        "Splitting the stack lets small and mid-sized teams pair low-cost Anycast DNS and predictable per-device backup with open-source IPAM instead of buying a full custom-quoted DDI suite before they need it.",
      ],
      bullets: [
        "Authoritative Anycast DNS (ClouDNS, DNSimple): billed by flat zone bundles or base fee plus $0.50 per hosted zone.",
        "Protective DNS filtering (NextDNS Business, Control D SMB, DNSFilter Pro): billed per employee flat tier, per endpoint/month, or per user/month with an annual floor (EUR conversions use 1.08).",
        "Network configuration backup / NCM (Unimus, rConfig): billed per device annually or via flat annual tiers capped by device count, plus free tiers for small labs or essential backups.",
      ],
    },
    {
      h2: "Published Catalog Pricing at a Glance",
      body: [
        "Every plan below reproduces verbatim pricing labels, billing terms, and unit notes from the NetJabiru catalog.",
      ],
      bullets: [
        "ClouDNS Premium S: $2.95/mo (Monthly) — 5 DNS zones / 5M queries (200 records). ClouDNS Premium M: $4.95/mo (Monthly) — 50 DNS zones / 150M queries (2,000 records, 2 failover checks). ClouDNS Premium L: $14.95/mo (Monthly) — 400 DNS zones / 500M queries.",
        "DNSimple Solo Pro: $19/mo + $0.50/zone (Monthly) — 1 user base (+$0.50/hosted zone), 500 records/zone & 250K queries/zone included. DNSimple Teams: $29/mo + $0.50/zone (Monthly) — Multi-user base (+$0.50/zone) with RBAC, audit trail & API automation.",
        "NextDNS Business: €19.90/mo (~$21.50/mo, Monthly) — €19.90/mo ~ $21.50 @ 1.08, encrypted DNS resolver & filtering for up to 50 employees.",
        "Control D SMB: $2/endpoint/mo (Monthly) — Per endpoint / month (programmable DNS filtering, DoH/DoT routing & traffic analytics).",
        "DNSFilter Pro: $2.25/user/mo ($675/yr min, Annual) — $675/yr ($56.25/mo) minimum floor (25 users included).",
        "Unimus Free: $0/mo (10 devices free). Unimus Standard: $6.90/yr/device (~$0.58/mo, Annual) — Per device/mo eq. ($6.90/yr), up to 1,000 devices. Unimus Advanced: $9.70/yr/device (~$0.81/mo, Annual) — Per device/mo eq. ($9.70/yr), adds compliance policies & advanced config automation. Unimus Unlimited: $9,900/yr ($825/mo eq., Annual) — Annual unlimited devices license.",
        "rConfig Core: $0/mo no device limit (Free Core edition). rConfig Pro Starter: $2,999/yr ($250/mo eq., Annual) — Annual license up to 300 devices. rConfig Pro Standard: $4,499/yr ($375/mo eq., Annual) — Annual license up to 1,000 devices.",
      ],
    },
    {
      h2: "Cost Modeling: 40, 120, and 300 Devices",
      body: [
        "For NCM backup, Unimus scales linearly per device up to 1,000 devices, while rConfig Pro uses flat annual ceilings. Notice how close Unimus Advanced and rConfig Pro Starter sit at exactly 300 devices — and how sharply they separate at 301.",
        "For protective DNS filtering below, we assume 1 endpoint/user per modeled device count (40, 120, and 300). Authoritative DNS cost depends on zone count rather than devices, so we list 5, 25, and 50 hosted zones separately.",
      ],
      bullets: [
        "NCM backup — 40 devices: Unimus Free covers only 10 devices, so you move to Unimus Standard at $276/yr ($23.00/mo eq.; catalog rounded eq. ~$0.58/mo) or Unimus Advanced at $388/yr (~$32.33/mo eq.; catalog ~$0.81/mo). rConfig Core is $0/mo (no device limit). rConfig Pro Starter costs the flat $2,999/yr ($250/mo eq.), or $74.98/device/yr.",
        "NCM backup — 120 devices: Unimus Standard runs $828/yr ($69.00/mo eq.); Unimus Advanced runs $1,164/yr ($97.00/mo eq.). rConfig Pro Starter stays $2,999/yr ($250/mo eq.), or $24.99/device/yr.",
        "NCM backup — 300 devices: Unimus Standard is $2,070/yr ($172.50/mo eq.); Unimus Advanced is $2,910/yr ($242.50/mo eq.). rConfig Pro Starter is $2,999/yr ($250/mo eq.), or $10.00/device/yr — just $89/yr above Unimus Advanced. Past 300 devices, rConfig Pro requires rConfig Pro Standard at $4,499/yr ($375/mo eq., up to 1,000 devices), while Unimus Standard stays under $6,900/yr all the way to 1,000 devices (making Unimus Unlimited at $9,900/yr relevant above 1,000 devices).",
        "Protective DNS — 40 / 120 / 300 endpoints or users: NextDNS Business covers 40 employees at €19.90/mo (~$21.50/mo @ 1.08, ~$258/yr) because its flat tier includes up to 50 employees; 120 and 300 employees exceed that tier and require a vendor quote. Control D SMB totals $80/mo ($960/yr) for 40 endpoints, $240/mo ($2,880/yr) for 120, and $600/mo ($7,200/yr) for 300. DNSFilter Pro (above its $675/yr, $56.25/mo floor) totals $90/mo ($1,080/yr) for 40 users, $270/mo ($3,240/yr) for 120, and $675/mo ($8,100/yr) for 300.",
        "Authoritative DNS (5 / 25 / 50 zones): ClouDNS Premium S covers 5 zones for $2.95/mo ($35.40/yr); ClouDNS Premium M covers up to 50 zones for $4.95/mo ($59.40/yr); ClouDNS Premium L jumps to 400 zones for $14.95/mo ($179.40/yr). DNSimple Solo Pro ($19 + $0.50/zone) costs $21.50/mo ($258/yr) for 5 zones, $31.50/mo ($378/yr) for 25, and $44.00/mo ($528/yr) for 50. DNSimple Teams ($29 + $0.50/zone) costs $31.50/mo ($378/yr) for 5 zones, $41.50/mo ($498/yr) for 25, and $54.00/mo ($648/yr) for 50.",
      ],
    },
    {
      h2: "Combined Annual Stack Benchmarks",
      body: [
        "Putting all three layers into one annual budget makes it easier to compare lean stacks against RBAC-heavy commercial bundles. Every figure below sums exact catalog rates with 50 hosted DNS zones.",
      ],
      bullets: [
        "40 devices + 40 employees + 50 zones — Value stack (ClouDNS Premium M + NextDNS Business + Unimus Standard): $59.40 + $258.00 + $276.00 = $593.40/yr ($49.45/mo eq.). Swapping NextDNS for Control D SMB brings the total to $1,295.40/yr.",
        "120 devices + 120 endpoints + 50 zones — Control D stack (ClouDNS Premium M + Control D SMB + Unimus Standard): $59.40 + $2,880.00 + $828.00 = $3,767.40/yr ($313.95/mo eq.). Higher-governance bundle (DNSimple Teams + DNSFilter Pro + Unimus Advanced): $648.00 + $3,240.00 + $1,164.00 = $5,052.00/yr ($421.00/mo eq.).",
        "300 devices + 300 endpoints + 50 zones — Control D stack (ClouDNS Premium M + Control D SMB + Unimus Standard): $59.40 + $7,200.00 + $2,070.00 = $9,329.40/yr ($777.45/mo eq.). Higher-governance bundle (DNSimple Teams + DNSFilter Pro + rConfig Pro Starter): $648.00 + $8,100.00 + $2,999.00 = $11,747.00/yr ($978.92/mo eq.).",
      ],
    },
    {
      h2: "Enterprise Quote Suites, Open-Source Alternatives & Scope Boundary",
      body: [
        "No enterprise IPAM/DDI vendor in this catalog publishes flat public pricing. Twelve IPAM/DNS products are Contact sales (custom enterprise quote): Infoblox BloxOne DDI, BlueCat Integrity, EfficientIP SOLIDserver, Men&Mice Micetro, Constellix, DNS Made Easy, Oracle Dyn DNS, Vercara UltraDNS, bunny.net DNS, Rage4 DNS, easyDNS, and Gcore Managed DNS. Thirteen NCM and firewall-policy tools are also Contact sales: Kiwi CatTools, Tufin Orchestration, AlgoSec, FireMon, Forward Networks, Intentionet, Itential, Gluware, UVexplorer, Graphical Networks netTerrain, ScienceLogic Restorepoint, BackBox, and NetLineDancer.",
        "Before requesting enterprise DDI quotes, many teams self-host open-source tools listed in the catalog: netbox (Apache-2.0, 22,218 stars / 3,221 forks) and nautobot (Apache-2.0, 1,670 stars / 440 forks) for IPAM and network source of truth; coredns (Apache-2.0, 14,543 stars / 2,619 forks) and AdGuardHome (GPL-3.0, 39,589 stars / 2,691 forks) for DNS; and oxidized (Apache-2.0, 3,725 stars / 1,080 forks) for automated configuration backup.",
        "Scope boundary: This guide is for software budgeting reference only. It excludes FCC/Ofcom/ITU spectrum licensing, CALEA lawful-intercept compliance, SCADA/NERC CIP certification, pentesting authorization, and network-security legal advice.",
      ],
    },
  ],
};

export const zh: GuideDoc = {
  slug: "ipam-ddi-and-ncm-backup-pricing-2026",
  title: "2026 年 IPAM、权威 DNS 与网络配置备份价格指南",
  summary:
    "拆解 ClouDNS、DNSimple、Control D、DNSFilter、Unimus 与 rConfig 的域名区与单设备备份定价。",
  readTime: "7 min",
  updatedAt: "2026-12-27",
  sections: [
    {
      h2: "同一分类下的三笔独立预算",
      body: [
        "不少团队会把 IPAM、权威 DNS、防护型 DNS 过滤以及网络配置备份（NCM）合并成一次采购询价。但在公开目录里，这三层各自按不同单位计费：域名区与查询量、终端或员工数、以及网络设备台数。",
        "拆开采购后，中小团队可以把低成本 Anycast DNS、按设备计价的配置备份与开源 IPAM 组合起来，避免在规模尚小时就购买昂贵的定制报价 DDI 套件。",
      ],
      bullets: [
        "权威 Anycast DNS（ClouDNS、DNSimple）：按域名区固定档位打包，或按基础月费加每个托管域名区 $0.50 计费。",
        "防护型 DNS 过滤（NextDNS Business、Control D SMB、DNSFilter Pro）：按 50 名员工定额包、按终端月付或按用户年付（带最低消费）计价（欧元统一按 1.08 折算美元）。",
        "网络配置备份 / NCM（Unimus、rConfig）：按单台设备年付或按设备上限打包年付，同时也提供面向小规模或基础备份的免费版。",
      ],
    },
    {
      h2: "目录公开价格速览",
      body: [
        "以下方案的价格文字、计费周期与单位说明均与 NetJabiru 目录保持一致。",
      ],
      bullets: [
        "ClouDNS Premium S：$2.95/mo（月付）——5 个 DNS 域名区 / 5M 次查询（200 条记录）。ClouDNS Premium M：$4.95/mo（月付）——50 个域名区 / 150M 次查询（2,000 条记录，含 2 个故障切换检查）。ClouDNS Premium L：$14.95/mo（月付）——400 个域名区 / 500M 次查询。",
        "DNSimple Solo Pro：$19/mo + $0.50/zone（月付）——单用户基础价（另加 $0.50/托管域名区），每区含 500 条记录与 250K 次查询。DNSimple Teams：$29/mo + $0.50/zone（月付）——多用户基础价（另加 $0.50/域名区），含权限控制、审计记录与 API 自动化。",
        "NextDNS Business：€19.90/mo (~$21.50/mo，月付)——按 1.08 折算为 €19.90/mo ~ $21.50，面向最多 50 名员工的加密 DNS 解析与过滤。",
        "Control D SMB：$2/endpoint/mo（月付）——按终端/月计费（可编程 DNS 过滤、DoH/DoT 路由与流量统计）。",
        "DNSFilter Pro：$2.25/user/mo ($675/yr min，年付)——年付最低 $675/年（$56.25/月，含 25 个用户）。",
        "Unimus Free：$0/mo（免费 10 台设备）。Unimus Standard：$6.90/yr/device (~$0.58/mo，年付)——折合单设备月费（$6.90/年），最高支持 1,000 台设备。Unimus Advanced：$9.70/yr/device (~$0.81/mo，年付)——折合单设备月费（$9.70/年），增加合规策略与进阶配置自动化。Unimus Unlimited：$9,900/yr ($825/mo eq.，年付)——年度不限设备授权。",
        "rConfig Core：$0/mo 不限设备数（免费 Core 版）。rConfig Pro Starter：$2,999/yr ($250/mo eq.，年付)——年度授权最高 300 台设备。rConfig Pro Standard：$4,499/yr ($375/mo eq.，年付)——年度授权最高 1,000 台设备。",
      ],
    },
    {
      h2: "预算测算：40 台、120 台与 300 台设备",
      body: [
        "在配置备份领域，Unimus 在 1,000 台以内按设备线性计费，而 rConfig Pro 采用固定上限年付。值得注意的是，刚好 300 台设备时 Unimus Advanced 与 rConfig Pro Starter 总价非常接近；一旦超过 300 台，两者差距会瞬间拉开。",
        "防护型 DNS 过滤按 1 台设备对应 1 名用户或终端测算（40、120、300）。权威 DNS 费用取决于托管域名区数量，因此单独按 5、25、50 个域名区列出。",
      ],
      bullets: [
        "配置备份——40 台设备：Unimus Free 仅含 10 台，因此需选购 Unimus Standard（$276/年，折合 $23.00/月；目录取整约 ~$0.58/月）或 Unimus Advanced（$388/年，折合 ~$32.33/月；目录约 ~$0.81/月）。rConfig Core 为 $0/月（不限设备数）。rConfig Pro Starter 为固定 $2,999/年（折合 $250/月），摊到每台约 $74.98/设备/年。",
        "配置备份——120 台设备：Unimus Standard 为 $828/年（$69.00/月）；Unimus Advanced 为 $1,164/年（$97.00/月）。rConfig Pro Starter 仍为 $2,999/年（$250/月），摊到每台降至 $24.99/设备/年。",
        "配置备份——300 台设备：Unimus Standard 为 $2,070/年（$172.50/月）；Unimus Advanced 为 $2,910/年（$242.50/月）。rConfig Pro Starter 为 $2,999/年（$250/月），摊到每台 $10.00/设备/年，仅比 Unimus Advanced 贵 $89/年。若超过 300 台，rConfig Pro 需升级到 rConfig Pro Standard（$4,499/年，$375/月，最高 1,000 台）；而 Unimus Standard 在 1,000 台时也低于 $6,900/年，因此 Unimus Unlimited（$9,900/年）主要适合超过 1,000 台设备的网络。",
        "防护型 DNS——40 / 120 / 300 终端或用户：NextDNS Business 固定价 €19.90/月（按 1.08 约 ~$21.50/月，~$258/年）最多覆盖 50 名员工，适合 40 人团队；120 人与 300 人已超出该定额档，需另行询价。Control D SMB 在 40、120、300 终端下分别为 $80/月（$960/年）、$240/月（$2,880/年）与 $600/月（$7,200/年）。DNSFilter Pro（高于最低 $675/年即 $56.25/月门槛）在 40、120、300 用户下分别为 $90/月（$1,080/年）、$270/月（$3,240/年）与 $675/月（$8,100/年）。",
        "权威 DNS（5 / 25 / 50 个域名区）：ClouDNS Premium S 覆盖 5 个区，为 $2.95/月（$35.40/年）；ClouDNS Premium M 覆盖 50 个区，为 $4.95/月（$59.40/年）；ClouDNS Premium L 覆盖 400 个区，为 $14.95/月（$179.40/年）。DNSimple Solo Pro（$19 + $0.50/区）在 5、25、50 个区下分别为 $21.50/月（$258/年）、$31.50/月（$378/年）与 $44.00/月（$528/年）。DNSimple Teams（$29 + $0.50/区）在 5、25、50 个区下分别为 $31.50/月（$378/年）、$41.50/月（$498/年）与 $54.00/月（$648/年）。",
      ],
    },
    {
      h2: "三层组合年度预算参考",
      body: [
        "把权威 DNS、防护型 DNS 与配置备份相加，能直观对比精简组合与带多用户权限控制的商业组合。以下全部按 50 个托管域名区和目录精确价格计算。",
      ],
      bullets: [
        "40 台设备 + 40 名员工 + 50 个域名区——精简组合（ClouDNS Premium M + NextDNS Business + Unimus Standard）：$59.40 + $258.00 + $276.00 = $593.40/年（折合 $49.45/月）。若把 NextDNS 换成 Control D SMB，总计为 $1,295.40/年。",
        "120 台设备 + 120 终端 + 50 个域名区——Control D 组合（ClouDNS Premium M + Control D SMB + Unimus Standard）：$59.40 + $2,880.00 + $828.00 = $3,767.40/年（折合 $313.95/月）。进阶管理组合（DNSimple Teams + DNSFilter Pro + Unimus Advanced）：$648.00 + $3,240.00 + $1,164.00 = $5,052.00/年（折合 $421.00/月）。",
        "300 台设备 + 300 终端 + 50 个域名区——Control D 组合（ClouDNS Premium M + Control D SMB + Unimus Standard）：$59.40 + $7,200.00 + $2,070.00 = $9,329.40/年（折合 $777.45/月）。进阶管理组合（DNSimple Teams + DNSFilter Pro + rConfig Pro Starter）：$648.00 + $8,100.00 + $2,999.00 = $11,747.00/年（折合 $978.92/月）。",
      ],
    },
    {
      h2: "企业询价套件、开源方案与适用范围",
      body: [
        "本目录中的企业级 IPAM/DDI 厂商均未公布统一标价。以下 12 款 IPAM/DNS 产品为联系销售定制报价：Infoblox BloxOne DDI、BlueCat Integrity、EfficientIP SOLIDserver、Men&Mice Micetro、Constellix、DNS Made Easy、Oracle Dyn DNS、Vercara UltraDNS、bunny.net DNS、Rage4 DNS、easyDNS 与 Gcore Managed DNS。另有 13 款配置备份与防火墙策略工具同样需联系销售报价：Kiwi CatTools、Tufin Orchestration、AlgoSec、FireMon、Forward Networks、Intentionet、Itential、Gluware、UVexplorer、Graphical Networks netTerrain、ScienceLogic Restorepoint、BackBox 与 NetLineDancer。",
        "在发起企业 DDI 询价前，很多团队会先自托管目录收录的开源工具：netbox（Apache-2.0，22,218 星标 / 3,221 分支）与 nautobot（Apache-2.0，1,670 星标 / 440 分支）用于 IPAM 与网络记录；coredns（Apache-2.0，14,543 星标 / 2,619 分支）与 AdGuardHome（GPL-3.0，39,589 星标 / 2,691 分支）用于 DNS；oxidized（Apache-2.0，3,725 星标 / 1,080 分支）用于自动备份设备配置。",
        "适用范围说明：本文仅作软件采购预算参考，不包含 FCC/Ofcom/ITU 频谱许可、CALEA 合法拦截合规、SCADA/NERC CIP 认证、渗透测试授权及网络安全法律意见。",
      ],
    },
  ],
};
