import type { GuideDoc } from "../../lib/guides";

export const en: GuideDoc = {
  slug: "mesh-vpn-sase-and-isp-radius-pricing-2026",
  title: "Mesh VPN, ZTNA & ISP/WISP RADIUS Billing (2026)",
  summary:
    "Evaluate free seat caps, per-user zero-trust pricing, and ISP billing across Tailscale, Twingate, Firezone, NetBird, Cloudflare, Splynx, and IronWiFi.",
  readTime: "7 min",
  updatedAt: "2026-12-27",
  sections: [
    {
      h2: "1. Four billing models across 45 cataloged products",
      body: [
        "Our current catalog lists 23 mesh VPN, ZTNA, and SD-WAN entries (5 freemium, 10 commercial with published pricing, and 8 custom-quote enterprise platforms) alongside 22 ISP/WISP billing, cloud RADIUS, and 802.1X NAC entries (0 freemium, 4 commercial with published pricing, and 18 custom-quote platforms).",
        "Before comparing sticker rates, check which unit drives the invoice. Teams frequently misjudge year-one spend when they compare a per-user zero-trust plan against a per-connection overlay or a subscriber-capped ISP suite.",
      ],
      bullets: [
        "Free capped tiers: $0/mo up to a fixed user or device cap (3 to 50 seats depending on vendor), sometimes restricted to personal or non-commercial use.",
        "Flat commercial tiers: fixed monthly fee per network tier or subscriber bracket, such as ZeroTier Essential ($18/mo), ZeroTier Scale ($179/mo), and Splynx ISP 400 ($255/mo).",
        "Per-user / per-seat plans: linear scaling with employee headcount, sometimes with a minimum seat floor (NordLayer Lite requires 5 seats; IronWiFi Employee 802.1X requires 30 users / $195/mo).",
        "Per-connection, per-device, or per-AP metering: scales with routers, laptops, servers, or access points rather than human headcount (Netmaker Team, Portnox Cloud NAC, IronWiFi Guest WiFi).",
      ],
    },
    {
      h2: "2. Free seat caps vs flat-tier mesh VPNs",
      body: [
        "Small labs, founders, and early engineering teams can often run at $0/mo before hitting a commercial boundary. The two details to check first are whether commercial use is allowed and whether the cap counts users, devices, or both.",
        "Once a team exceeds free limits—or runs headless routers, containers, and VPC gateways without many human seats—flat tiers or per-connection pricing can beat per-user ZTNA rates.",
      ],
      bullets: [
        "Tailscale Personal: $0/mo for up to 3 users and 100 devices (free for individuals and labs).",
        "ZeroTier Personal: $0/mo for personal, non-commercial use. Commercial deployments step up to ZeroTier Essential at $18/mo or ZeroTier Scale at $179/mo for large SD-WAN and service-provider networks.",
        "NetBird Free: €0/mo for up to 5 users and 100 machines, including P2P WireGuard mesh, private DNS, and exit nodes.",
        "Twingate Starter: $0/mo for up to 5 users for peer-to-peer remote access.",
        "Cloudflare Zero Trust Free: $0/mo for up to 50 seats, including ZTNA, WARP client, and SWG gateway.",
        "Netmaker Team (per-connection alternative): $2/connection/mo for WireGuard overlays across VPCs, routers, and Kubernetes. Connecting 25 endpoints costs $50/mo; 100 endpoints costs $200/mo, regardless of how many engineers manage them.",
      ],
    },
    {
      h2: "3. Per-user ZTNA budgeting: 5 to 100 seats",
      body: [
        "Published commercial ZTNA plans cluster between $4.17/seat/mo equivalent and $10/user/mo. Annual billing drives the lowest unit cost on Firezone and Twingate, while NetBird Team and Cloudflare Zero Trust Standard are listed on monthly terms in this catalog.",
        "The budget examples below use exact catalog list rates. NetBird Team is priced in euros (€6/user/mo), shown alongside the catalog conversion at 1.08 (~$6.48/user/mo). Cloudflare Zero Trust Standard is modeled at $7/user/mo across all seats once past the 50-seat free plan; confirm with the vendor whether any free-tier deduction applies to your contract.",
      ],
      bullets: [
        "Firezone Team ($50/seat/yr, $4.17/mo eq., annual): 10 seats = $500/yr ($41.67/mo eq.); 25 seats = $1,250/yr ($104.17/mo eq.); 50 seats = $2,500/yr ($208.33/mo eq.); 100 seats = $5,000/yr ($416.67/mo eq.).",
        "Twingate Teams ($5/user/mo, annual): 10 seats = $50/mo ($600/yr); 25 seats = $125/mo ($1,500/yr); 50 seats = $250/mo ($3,000/yr); 100 seats = $500/mo ($6,000/yr).",
        "NetBird Team (€6/user/mo, ~$6.48/user/mo, monthly; includes 100 + 10 machines per user): 10 seats = €60/mo (~$64.80/mo, 200 machines); 25 seats = €150/mo (~$162.00/mo, 350 machines); 50 seats = €300/mo (~$324.00/mo, 600 machines); 100 seats = €600/mo (~$648.00/mo, 1,100 machines).",
        "Firezone Business ($80/seat/yr, $6.67/mo eq., annual): 10 seats = $800/yr ($66.67/mo eq.); 25 seats = $2,000/yr ($166.67/mo eq.); 50 seats = $4,000/yr ($333.33/mo eq.); 100 seats = $8,000/yr ($666.67/mo eq.).",
        "Cloudflare Zero Trust Standard ($7/user/mo, monthly): $0/mo up to 50 seats on Free; modeled at 100 seats on Standard = $700/mo ($8,400/yr).",
        "NordLayer Lite ($8/user/mo, annual, 5-seat minimum $40/mo): 5 seats = $40/mo ($480/yr); 10 seats = $80/mo ($960/yr); 25 seats = $200/mo ($2,400/yr); 50 seats = $400/mo ($4,800/yr); 100 seats = $800/mo ($9,600/yr).",
        "Twingate Business ($10/user/mo, annual; adds device posture checks, DNS filtering, and audit trail export): 10 seats = $100/mo ($1,200/yr); 25 seats = $250/mo ($3,000/yr); 50 seats = $500/mo ($6,000/yr); 100 seats = $1,000/mo ($12,000/yr).",
        "Custom-quote enterprise platforms (8 catalog entries, contact sales): GoodAccess, Check Point Harmony SASE, OpenVPN CloudConnexa, Zscaler Private Access, Netskope, Cato Networks, Versa Networks, and Aryaka.",
      ],
    },
    {
      h2: "4. ISP/WISP subscriber billing, cloud RADIUS, and 802.1X NAC",
      body: [
        "Most ISP/WISP billing and enterprise access-control platforms do not publish public rate cards—18 of the 22 entries in this catalog category require a sales quote. Those 18 quote-only entries are Sonar Software, VISP.net, Azotel SIMPLer, Ubiquiti UISP, Powercode, Preseem, Saisei, Cambium cnMaestro, Tarana Cloud, Mimosa Cloud, Baicells CloudCore, Foxpass, JumpCloud RADIUS, Genians NAC, MikroTik, DMA Softlab RADIUS Manager, MikroWizard, and Platypus ISP Billing.",
        "Four vendors publish transparent starting rates that serve as reliable budgeting baselines when comparing managed cloud services against self-hosted FreeRADIUS.",
      ],
      bullets: [
        "Splynx ISP 400: $255/mo flat ($220 + $35 maintenance) covering up to 400 active subscribers with billing, RADIUS, ticketing, and TR-069. At full capacity that works out to about $0.64/subscriber/mo.",
        "IronWiFi Guest WiFi: $13/AP/mo with a 5-AP minimum ($65/mo floor) for cloud RADIUS, Passpoint, and branded captive portal. A 20-AP venue budgets $260/mo.",
        "IronWiFi Employee 802.1X: $6.50/user/mo with a $195/mo minimum (30 users) for certificate-based 802.1X Wi-Fi authentication. A 100-user office budgets $650/mo.",
        "Portnox Cloud NAC: starting at $1/device/mo for cloud-native 802.1X RADIUS and device posture checks. Budgeting 100 devices starts at $100/mo; 400 devices starts at $400/mo.",
        "Self-hosted alternatives in our OSS catalog: FreeRADIUS/freeradius-server (GPL-2.0) handles multi-protocol RADIUS policy without per-subscriber license fees, and juanfont/headscale (BSD-3-Clause) provides a self-hosted Tailscale control server when teams have Linux operations capacity.",
      ],
    },
    {
      h2: "5. Practical budgeting scenarios and scope boundary",
      body: [
        "Picking the lowest invoice requires matching your growth pattern to the billing floor. Here are three common scenarios calculated directly from catalog list prices:",
        "Scope note: This guide is a software budgeting reference only. It excludes FCC/Ofcom/ITU spectrum licensing, CALEA lawful-intercept compliance, SCADA/NERC CIP certification, pentesting authorization, and network-security legal advice.",
      ],
      bullets: [
        "5-person commercial startup: Free options include NetBird Free (€0/mo, 5 users / 100 machines), Twingate Starter ($0/mo, 5 users), and Cloudflare Zero Trust Free ($0/mo, 50 seats). Tailscale Personal stops at 3 users; ZeroTier Personal excludes commercial use, so ZeroTier Essential starts at $18/mo. For paid ZTNA with SSO/audit features, Firezone Team is $250/yr ($20.83/mo eq.) and NordLayer Lite hits its 5-seat floor at $40/mo ($480/yr).",
        "25-seat engineering team with 100 server nodes: Cloudflare Zero Trust Free remains $0/mo under its 50-seat cap. Among paid ZTNA tiers, Firezone Team is $1,250/yr ($104.17/mo eq.), Twingate Teams is $125/mo ($1,500/yr), and NetBird Team is €150/mo (~$162.00/mo) with 350 included machines. If most endpoints are headless VPC routers rather than human users, Netmaker Team prices 100 active connections at $200/mo.",
        "350-subscriber WISP or 40-seat office Wi-Fi: A 350-subscriber WISP fits inside Splynx ISP 400 at $255/mo (~$0.73/active subscriber/mo). For a 40-employee office adding 802.1X Wi-Fi, IronWiFi Employee 802.1X bills 40 × $6.50 = $260/mo, while Portnox Cloud NAC starts at $1/device/mo (e.g., $80/mo starting for 80 laptops and phones, plus any enterprise feature add-ons).",
      ],
    },
  ],
};

export const zh: GuideDoc = {
  slug: "mesh-vpn-sase-and-isp-radius-pricing-2026",
  title: "2026 年组网 VPN、零信任接入与宽带 RADIUS 计费指南",
  summary:
    "评估 Tailscale、Twingate、Firezone、NetBird、Cloudflare Zero Trust、Splynx 与 IronWiFi 的席位及订阅计费。",
  readTime: "7 min",
  updatedAt: "2026-12-27",
  sections: [
    {
      h2: "1. 45 款目录产品的四类计费方式",
      body: [
        "本目录目前收录 23 款组网 VPN、零信任接入与 SD-WAN 产品（其中免费增值 5 款、公开标价商业版 10 款、需联系销售询价的企业产品 8 款），以及 22 款宽带 ISP/WISP 计费、云 RADIUS 与 802.1X 准入控制产品（免费增值 0 款、公开标价商业版 4 款、询价产品 18 款）。",
        "比较月费前，先看账单按什么单位计算。把按人头收费的零信任套餐、按连接数计费的虚拟组网工具、以及按用户数封顶的宽带运营系统混在一起比较，很容易算错第一年总支出。",
      ],
      bullets: [
        "免费限额档：按固定用户数或设备数免收月费（不同厂商上限在 3 到 50 席位之间），部分版本仅限个人或非商业场景使用。",
        "固定商业档：按网络规模或订户数量分档收取固定月费，例如 ZeroTier Essential（$18/月）、ZeroTier Scale（$179/月）以及 Splynx ISP 400（$255/月）。",
        "按用户 / 席位计费：随员工人数线性增长，部分产品设有最低购买人数（NordLayer Lite 最低 5 席位；IronWiFi Employee 802.1X 最低 30 用户 / $195/月）。",
        "按连接、设备或无线 AP 计费：随路由器、服务器、办公终端或接入点数量增加而计费，与员工人数无关（Netmaker Team、Portnox Cloud NAC、IronWiFi Guest WiFi）。",
      ],
    },
    {
      h2: "2. 免费席位上限与固定月费组网方案",
      body: [
        "小型实验环境、个人开发者与刚起步的小团队，往往可以先用 $0/月 的免费档完成日常互联。挑选时先确认两件事：是否允许商业使用，以及限额计算的是用户数、设备数，还是两者同时限制。",
        "一旦团队超出免费人数，或者网络里主要是无人值守的路由器、容器与云主机，固定商业档或按连接数计费通常比按人头收费更划算。",
      ],
      bullets: [
        "Tailscale Personal：$0/月，最多 3 个用户与 100 台设备（面向个人与实验环境免费）。",
        "ZeroTier Personal：$0/月，仅限个人及非商业使用。商用需升级至 ZeroTier Essential（$18/月）或面向大型 SD-WAN 与运营商网络的 ZeroTier Scale（$179/月）。",
        "NetBird Free：€0/月，最多 5 个用户与 100 台机器，支持点对点 WireGuard 组网、私有 DNS 与出口节点。",
        "Twingate Starter：$0/月，最多 5 个用户，提供点对点远程接入。",
        "Cloudflare Zero Trust Free：$0/月，最多 50 个席位，包含零信任接入、WARP 客户端与 SWG 网关。",
        "Netmaker Team（按连接计费参考）：$2/连接/月，用于连接 VPC、路由器与 Kubernetes 的 WireGuard 覆盖网络。接入 25 个终端为 $50/月；接入 100 个终端为 $200/月，不限运维人员数量。",
      ],
    },
    {
      h2: "3. 按用户计费的零信任接入：5 到 100 席位测算",
      body: [
        "已公开标价的商业零信任套餐集中在折合 $4.17/席位/月 到 $10/用户/月 之间。Firezone 与 Twingate 按年付费可拿到较低单价，本目录中的 NetBird Team 与 Cloudflare Zero Trust Standard 按月度方式列示。",
        "以下预算均按目录公开标价直接计算。NetBird Team 原价为欧元（€6/用户/月），括号内按目录汇率 1.08 折算为约 $6.48/用户/月。Cloudflare Zero Trust Standard 在超过 50 席位后，按全部席位 × $7/用户/月 进行保守测算，实际采购时需向厂商确认合同是否保留前 50 席位减免。",
      ],
      bullets: [
        "Firezone Team（$50/席位/年，折合 $4.17/月，年付）：10 席位 = $500/年（折合 $41.67/月）；25 席位 = $1,250/年（折合 $104.17/月）；50 席位 = $2,500/年（折合 $208.33/月）；100 席位 = $5,000/年（折合 $416.67/月）。",
        "Twingate Teams（$5/用户/月，年付）：10 席位 = $50/月（$600/年）；25 席位 = $125/月（$1,500/年）；50 席位 = $250/月（$3,000/年）；100 席位 = $500/月（$6,000/年）。",
        "NetBird Team（€6/用户/月，约 $6.48/用户/月，月付；含 100 + 每用户 10 台机器额度）：10 席位 = €60/月（约 $64.80/月，含 200 台机器）；25 席位 = €150/月（约 $162.00/月，含 350 台机器）；50 席位 = €300/月（约 $324.00/月，含 600 台机器）；100 席位 = €600/月（约 $648.00/月，含 1,100 台机器）。",
        "Firezone Business（$80/席位/年，折合 $6.67/月，年付）：10 席位 = $800/年（折合 $66.67/月）；25 席位 = $2,000/年（折合 $166.67/月）；50 席位 = $4,000/年（折合 $333.33/月）；100 席位 = $8,000/年（折合 $666.67/月）。",
        "Cloudflare Zero Trust Standard（$7/用户/月，月付）：50 席位以内使用免费档为 $0/月；按 100 席位全量计费测算为 $700/月（$8,400/年）。",
        "NordLayer Lite（$8/用户/月，年付，最低 5 席位 / $40/月起）：5 席位 = $40/月（$480/年）；10 席位 = $80/月（$960/年）；25 席位 = $200/月（$2,400/年）；50 席位 = $400/月（$4,800/年）；100 席位 = $800/月（$9,600/年）。",
        "Twingate Business（$10/用户/月，年付；含设备状态检查、DNS 过滤与审计日志导出）：10 席位 = $100/月（$1,200/年）；25 席位 = $250/月（$3,000/年）；50 席位 = $500/月（$6,000/年）；100 席位 = $1,000/月（$12,000/年）。",
        "需联系销售询价的企业级平台（目录共 8 款）：GoodAccess、Check Point Harmony SASE、OpenVPN CloudConnexa、Zscaler Private Access、Netskope、Cato Networks、Versa Networks 与 Aryaka。",
      ],
    },
    {
      h2: "4. 宽带 ISP/WISP 计费、云 RADIUS 与 802.1X 准入",
      body: [
        "宽带运营与企业网络准入市场大多采用定制报价。本目录 22 款相关产品中，有 18 款需要联系销售询价：Sonar Software、VISP.net、Azotel SIMPLer、Ubiquiti UISP、Powercode、Preseem、Saisei、Cambium cnMaestro、Tarana Cloud、Mimosa Cloud、Baicells CloudCore、Foxpass、JumpCloud RADIUS、Genians NAC、MikroTik、DMA Softlab RADIUS Manager、MikroWizard 与 Platypus ISP Billing。",
        "其余 4 款公开了起步定价，可作为对比托管云服务与自建 FreeRADIUS 成本的参考基准。",
      ],
      bullets: [
        "Splynx ISP 400：固定 $255/月（$220 授权费 + $35 维护费），包含最多 400 个活跃订户的计费、RADIUS、工单与 TR-069 管理。满额时折合每订户约 $0.64/月。",
        "IronWiFi Guest WiFi：$13/AP/月，最低 5 个 AP（保底月费 $65/月），提供云 RADIUS、Passpoint 与自定义认证页面。20 个 AP 的场地预算为 $260/月。",
        "IronWiFi Employee 802.1X：$6.50/用户/月，最低消费 $195/月（包含 30 用户），用于基于证书的 802.1X Wi-Fi 认证。100 人办公场地预算为 $650/月。",
        "Portnox Cloud NAC：$1/设备/月起，提供云端 802.1X RADIUS 与终端状态核查。按起步价估算，100 台设备为 $100/月，400 台设备为 $400/月。",
        "开源自托管参考：具备 Linux 运维能力的团队，可评估 FreeRADIUS/freeradius-server（GPL-2.0，无订户授权费）替代商业云 RADIUS，或使用 juanfont/headscale（BSD-3-Clause）自建 Tailscale 控制服务。",
      ],
    },
    {
      h2: "5. 常见预算示例与适用范围说明",
      body: [
        "压低账单的关键在于让计费单位和业务增长方式匹配。以下三组示例均按目录公开价格直接算出：",
        "适用范围说明：本指南仅作软件采购预算参考，不涵盖 FCC/Ofcom/ITU 频谱许可、CALEA 合法监听合规、SCADA/NERC CIP 认证、渗透测试授权以及网络安全法律意见。",
      ],
      bullets: [
        "5 人商业初创团队：免费档可选 NetBird Free（€0/月，5 用户 / 100 台机器）、Twingate Starter（$0/月，5 用户）或 Cloudflare Zero Trust Free（$0/月，50 席位）。Tailscale Personal 上限仅 3 用户，ZeroTier Personal 不允许商用（商用起步 ZeroTier Essential 为 $18/月）。若需付费单点登录与审计功能，Firezone Team 为 $250/年（折合 $20.83/月），NordLayer Lite 按 5 席位最低门槛为 $40/月（$480/年）。",
        "25 人研发团队（含 100 台服务器节点）：Cloudflare Zero Trust Free 在 50 席位以内仍为 $0/月。付费零信任方案中，Firezone Team 为 $1,250/年（折合 $104.17/月），Twingate Teams 为 $125/月（$1,500/年），NetBird Team 为 €150/月（约 $162.00/月，含 350 台机器）。若绝大部分节点是云端路由器而非员工电脑，Netmaker Team 按 100 个活跃连接计费为 $200/月。",
        "350 订户无线宽带运营商或 40 人办公室 Wi-Fi：350 个订户可直接选 Splynx ISP 400（$255/月，折合每订户约 $0.73/月）。40 人办公室部署员工 802.1X Wi-Fi 时，IronWiFi Employee 802.1X 为 40 × $6.50 = $260/月；Portnox Cloud NAC 按 $1/设备/月起算（如 80 台办公电脑与手机起步 $80/月，企业扩展功能另计）。",
      ],
    },
  ],
};
