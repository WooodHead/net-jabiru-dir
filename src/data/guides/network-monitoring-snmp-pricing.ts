import type { GuideDoc } from "../../lib/guides";

export const en: GuideDoc = {
  slug: "network-monitoring-snmp-pricing-2026",
  title: "SNMP & Network Monitoring Pricing Guide (2026)",
  summary:
    "Compare sensor tiers, per-collector pricing, and host packs across Paessler PRTG, Domotz, Checkmk, Obkio, NetBeez, and Site24x7.",
  readTime: "7 min",
  updatedAt: "2026-12-27",
  sections: [
    {
      h2: "How Network Monitoring Vendors Bill in 2026",
      body: [
        "Published network monitoring prices fall into four distinct billing models. Mixing those models inside one spreadsheet leads to large budget surprises when you add branch offices or switch ports.",
        "Before comparing monthly totals, check whether a vendor counts sensors, sites, hosts, or synthetic monitoring locations. Then check whether the published rate requires an annual commitment or carries a currency conversion from EUR to USD (catalog EUR conversions use 1.08).",
      ],
      bullets: [
        "Sensor-pack flat tiers (Paessler PRTG): all-in-one SNMP, ping, flow, and WMI monitoring bundled into fixed sensor ceilings such as 500, 1,000, 2,500, and 5,000 sensors (~10 sensors per device on average).",
        "Per-collector site pricing (Domotz): one collector monitors an entire client LAN with unlimited devices, so spend scales by location rather than device count.",
        "Host-pack annual tiers (Checkmk): commercial editions start with a 100-host annual pack (Checkmk Pro at €190/mo ~ $205 @ 1.08; Checkmk Ultimate at €275/mo ~ $297 @ 1.08), while Checkmk Community is €0/mo free edition.",
        "Monitor packs and synthetic tiers (Site24x7, Obkio, NetBeez): Site24x7 sells basic or bundled monitor counts; Obkio and NetBeez price active WAN, VoIP, and WiFi telemetry by location or starting tier.",
      ],
    },
    {
      h2: "Published Catalog Pricing at a Glance",
      body: [
        "The plans below reflect published NetJabiru catalog rates, billing cycles, and unit notes verbatim. Where a vendor omits public list prices, the catalog marks the product as Contact sales for a custom enterprise quote.",
      ],
      bullets: [
        "Paessler PRTG 500: $200/mo billed annually ($2,400/yr) — Up to 50 devices / 500 sensors. Paessler PRTG 1000: $358/mo billed annually ($4,296/yr) — Up to 100 devices / 1,000 sensors.",
        "Paessler PRTG 2500: $742/mo billed annually ($8,904/yr) — Up to 250 devices / 2,500 sensors. Paessler PRTG 5000: $1,300/mo billed annually ($15,600/yr) — Up to 500 devices / 5,000 sensors.",
        "Domotz MSP Collector: $35/site/mo (down to $17.50) billed monthly — Per site/collector (volume to $17.50), unlimited devices per client network. Domotz Residential Collector: $20/site/mo (down to $8) billed monthly — Per home/site collector.",
        "Checkmk Community: €0/mo free edition (Free self-hosted edition). Checkmk Pro: €190/mo (~$205/mo) billed annually — Base 100 hosts (€190 ~ $205 @ 1.08), €1.90/host starting pack. Checkmk Ultimate: €275/mo (~$297/mo) billed annually — Base 100 hosts (€275 ~ $297 @ 1.08), €2.75/host base.",
        "Obkio Starter: $249/mo billed monthly ($2,988/yr) — Up to 3 network locations (synthetic VoIP, WAN jitter, and packet-loss monitoring).",
        "NetBeez Starter: $420/mo starting ($5,040/yr, Annual) — Published starting SMB tier (10 included). NetBeez Pro: $800/mo starting ($9,600/yr, Annual) — Published starting Pro tier (25 included).",
        "Site24x7 Infrastructure: $10/mo ($9/mo annual, $108/yr) — Annual rate (10 basic monitors). Site24x7 All-in-One Pro: $49/mo ($42/mo annual, $504/yr) — Annual rate (40 monitors, bundled network interfaces, NetFlow, and logs).",
      ],
    },
    {
      h2: "Cost Modeling: 40, 120, and 300 Devices",
      body: [
        "Device count alone does not fix your invoice. Sensor density, switch port count, and number of physical offices change which vendor is cheapest at each stage.",
        "The three examples below use only published catalog pricing and flag every point where you cross a tier cap or need a vendor quote.",
      ],
      bullets: [
        "40 devices (1 site, ~400 sensors at 10 sensors/device): Paessler PRTG 500 fits at $200/mo billed annually ($2,400/yr). One Domotz MSP Collector is $35/mo ($420/yr) at list rate (or $105/mo, $1,260/yr, if split across 3 sites). Checkmk Pro covers up to 100 hosts at €190/mo (~$205/mo, ~$2,460/yr @ 1.08), leaving 60 hosts of headroom; Checkmk Ultimate is €275/mo (~$297/mo, ~$3,564/yr @ 1.08). Site24x7 All-in-One Pro ($42/mo annual, $504/yr) covers 40 monitors only if mapped 1:1 to devices rather than per interface. Checkmk Community stays €0/mo self-hosted.",
        "120 devices (3 to 5 sites, ~1,200 sensors): at 10 sensors/device, 120 devices pass PRTG 1000 (1,000 sensors, $358/mo), pushing you into Paessler PRTG 2500 at $742/mo billed annually ($8,904/yr) — a $384/mo ($4,608/yr) jump over PRTG 1000. Domotz MSP Collector scales strictly by site: 3 sites cost $105/mo ($1,260/yr) and 5 sites cost $175/mo ($2,100/yr) at the $35/site/mo list rate, before any volume reduction down to $17.50/site/mo. Checkmk Pro and Checkmk Ultimate both exceed their Base 100 hosts pack here, so you must request expanded host-pack pricing above 100 hosts. For synthetic WAN checks on 3 sites, Obkio Starter adds $249/mo ($2,988/yr).",
        "300 devices (6 to 10 sites, ~3,000 sensors): 300 devices at 10 sensors/device pass PRTG 2500 (2,500 sensors, $742/mo), stepping up to Paessler PRTG 5000 at $1,300/mo billed annually ($15,600/yr) — a $558/mo ($6,696/yr) step increase unless you prune sensors under 2,500. Domotz MSP Collector at list rate runs $210/mo ($2,520/yr) for 6 sites or $350/mo ($4,200/yr) for 10 sites (down to $175/mo or $2,100/yr only if qualifying for the $17.50/site/mo volume floor). Checkmk Pro/Ultimate require quotes above 100 hosts, and Site24x7 All-in-One Pro (40 monitors) requires extra monitor packs beyond published base rates. For distributed WiFi and WAN telemetry, NetBeez Starter starts at $420/mo and NetBeez Pro starts at $800/mo (Annual).",
      ],
    },
    {
      h2: "When to Evaluate Quote-Only Tools or Open-Source Baselines",
      body: [
        "Once your network reaches multi-region WAN routing, heavy flow analytics, or custom SLA reporting, many buyers also request quotes from enterprise suites or pair a commercial synthetic tool with an open-source SNMP stack.",
        "Nine commercial vendors in the catalog publish Contact sales pricing only (custom enterprise quote): SolarWinds NPM, Auvik, LogicMonitor, Datadog NDM, ManageEngine OpManager, Progress WhatsUp Gold, Nagios XI, Kentik, and Catchpoint. Budget extra lead time if you include them in procurement.",
      ],
      bullets: [
        "zabbix (AGPL-3.0, 6,729 stars / 1,306 forks) and icinga2 (GPL-3.0, 2,258 stars / 627 forks): full-featured self-hosted monitoring platforms with $0 license cost.",
        "netdata (GPL-3.0, 82,056 stars / 6,800 forks) and snmp_exporter (Apache-2.0, 2,214 stars / 756 forks): high-frequency metrics and Prometheus SNMP scraping.",
        "cacti (GPL-2.0, 1,910 stars / 462 forks), SmokePing (GPL-2.0, 2,011 stars / 217 forks), and uptime-kuma (MIT, 95,969 stars / 9,001 forks): lightweight graphing, latency tracking, and uptime checks.",
        "ntopng (GPL-3.0, 8,436 stars / 783 forks) and akvorado (AGPL-3.0, 2,462 stars / 194 forks): traffic analysis and flow collection to pair with SNMP polling.",
      ],
    },
    {
      h2: "Checklist & Scope Boundary",
      body: [
        "Before locking in an annual contract, count active SNMP interfaces (not just chassis), check whether your branch offices justify a site-based collector like Domotz instead of sensor packs, and confirm exact overage quotes whenever you sit near 100 hosts (Checkmk) or 50/100/250 devices (PRTG).",
        "Scope boundary: This guide is for software budgeting reference only. It excludes FCC/Ofcom/ITU spectrum licensing, CALEA lawful-intercept compliance, SCADA/NERC CIP certification, pentesting authorization, and network-security legal advice.",
      ],
    },
  ],
};

export const zh: GuideDoc = {
  slug: "network-monitoring-snmp-pricing-2026",
  title: "2026 年网络监控与 SNMP 软件价格指南",
  summary:
    "对比 Paessler PRTG、Domotz、Checkmk、Obkio、NetBeez 与 Site24x7 的传感器、采集器与主机计费方案。",
  readTime: "7 min",
  updatedAt: "2026-12-27",
  sections: [
    {
      h2: "2026 年网络监控软件的四类计费方式",
      body: [
        "目前公开标价的网络监控软件，主要采用四类完全不同的计费方式。如果把这几类单价直接放进同一张表里比较，新增分支办公室或交换机端口时很容易算错预算。",
        "比较月费前，先看清厂商按传感器、站点、主机还是监测位置计费。再确认标价是否要求按年预付，以及欧元折算美元是否按目录汇率计算（目录统一按 1.08 折算）。",
      ],
      bullets: [
        "传感器阶梯包（Paessler PRTG）：把 SNMP、Ping、流量和 WMI 监控打包进固定传感器上限，如 500、1,000、2,500、5,000 个传感器（平均约每台设备 10 个传感器）。",
        "按站点采集器计费（Domotz）：每台采集器可监控整个客户局域网且不限设备数，总费用随站点数量增长，不随设备数增长。",
        "主机基础包年付（Checkmk）：商业版以 100 台主机基础包起步（Checkmk Pro 为 €190/月 ~ $205/月，按 1.08 折算；Checkmk Ultimate 为 €275/月 ~ $297/月，按 1.08 折算），Checkmk Community 为 €0/月 免费版。",
        "监测项包与合成监测方案（Site24x7、Obkio、NetBeez）：Site24x7 按基础或打包监测项数计费；Obkio 和 NetBeez 围绕广域网、VoIP 和 WiFi 主动监测按站点数量或起步档位报价。",
      ],
    },
    {
      h2: "目录公开价格速览",
      body: [
        "以下价格、计费周期与单位说明均与 NetJabiru 目录保持一致。未公开价格的厂商，在目录中标记为联系销售（定制企业报价）。",
      ],
      bullets: [
        "Paessler PRTG 500：$200/mo billed annually（$2,400/年）——最多 50 台设备 / 500 个传感器。Paessler PRTG 1000：$358/mo billed annually（$4,296/年）——最多 100 台设备 / 1,000 个传感器。",
        "Paessler PRTG 2500：$742/mo billed annually（$8,904/年）——最多 250 台设备 / 2,500 个传感器。Paessler PRTG 5000：$1,300/mo billed annually（$15,600/年）——最多 500 台设备 / 5,000 个传感器。",
        "Domotz MSP Collector：$35/site/mo (down to $17.50) 按月计费——按站点/采集器计价（批量可降至 $17.50），单个客户网络不限设备数。Domotz Residential Collector：$20/site/mo (down to $8) 按月计费——按家庭/站点采集器计价。",
        "Checkmk Community：€0/mo 免费版（免费自托管版本）。Checkmk Pro：€190/mo (~$205/mo) 按年计费——100 台主机基础包（€190 ~ $205 @ 1.08），起步折合 €1.90/主机。Checkmk Ultimate：€275/mo (~$297/mo) 按年计费——100 台主机基础包（€275 ~ $297 @ 1.08），起步折合 €2.75/主机。",
        "Obkio Starter：$249/mo 按月计费（$2,988/年）——最多 3 个网络位置（合成 VoIP、广域网延迟波动与丢包监测）。",
        "NetBeez Starter：$420/mo 起步（$5,040/年，年付）——公开中小企业起步档（含 10 项）。NetBeez Pro：$800/mo 起步（$9,600/年，年付）——公开 Pro 起步档（含 25 项）。",
        "Site24x7 Infrastructure：$10/mo（年付 $9/mo，即 $108/年）——年付单价（10 个基础监测项）。Site24x7 All-in-One Pro：$49/mo（年付 $42/mo，即 $504/年）——年付单价（40 个监测项，含网络接口、NetFlow 与日志）。",
      ],
    },
    {
      h2: "预算测算：40 台、120 台与 300 台设备",
      body: [
        "只看设备总数并不能决定最终账单。每台设备的传感器数量、交换机端口数量以及实体站点数量，会直接决定哪个档位更省钱。",
        "下面三组测算只使用目录中已公开的价格；凡是超出基础包上限的部分，都会明确提示需要更高档位或向厂商询价。",
      ],
      bullets: [
        "40 台设备（单站点，按每台 10 个传感器估约 400 个传感器）：Paessler PRTG 500 刚好覆盖，费用为 $200/月（年付 $2,400/年）。1 台 Domotz MSP Collector 按原价为 $35/月（$420/年）；如果分散在 3 个站点，原价为 $105/月（$1,260/年）。Checkmk Pro 基础 100 台主机包为 €190/月（~$205/月，约 $2,460/年 @ 1.08），还留有 60 台余量；Checkmk Ultimate 为 €275/月（~$297/月，约 $3,564/年 @ 1.08）。Site24x7 All-in-One Pro（年付 $42/月，$504/年）仅在每台设备只占 1 个监测项时够用；若需按端口监控，需额外补充监测项。Checkmk Community 自托管软件授权费为 €0/月。",
        "120 台设备（3 至 5 个站点，约 1,200 个传感器）：按每台 10 个传感器算，120 台会超出 PRTG 1000（1,000 个传感器，$358/月）的上限，必须升到 Paessler PRTG 2500，费用跳升至 $742/月（年付 $8,904/年），比 PRTG 1000 多出 $384/月（$4,608/年）。Domotz MSP Collector 只看站点数：按 $35/站点/月原价计算，3 个站点为 $105/月（$1,260/年），5 个站点为 $175/月（$2,100/年），批量折扣最低可到 $17.50/站点/月。Checkmk Pro 与 Checkmk Ultimate 在此规模都会超出 100 台主机基础包，需向厂商确认更高主机档报价。若 3 个站点还需广域网合成监测，可叠加 Obkio Starter（$249/月，$2,988/年）。",
        "300 台设备（6 至 10 个站点，约 3,000 个传感器）：按每台 10 个传感器算，300 台会超出 PRTG 2500（2,500 个传感器，$742/月），需要升级至 Paessler PRTG 5000，费用为 $1,300/月（年付 $15,600/年），除非把总传感器数量压缩到 2,500 个以下。Domotz MSP Collector 按原价计算，6 个站点为 $210/月（$2,520/年），10 个站点为 $350/月（$4,200/年）；只有满足厂商批量条件降至 $17.50/站点/月时，10 个站点才是 $175/月（$2,100/年）。Checkmk Pro/Ultimate 超出 100 台主机基础包后需询价；Site24x7 All-in-One Pro（40 个监测项）也需叠加额外监测包。分布式 WiFi 与广域网监测可参考年付起步的 NetBeez Starter（$420/月起）或 NetBeez Pro（$800/月起）。",
      ],
    },
    {
      h2: "何时考虑询价型方案或开源工具",
      body: [
        "如果网络涉及多区域广域网路由、大规模流量分析或定制化 SLA 报告，很多团队会同时向企业级厂商询价，或将商业合成监测工具与开源 SNMP 工具搭配使用。",
        "目录中有 9 款商业产品仅提供联系销售定制报价：SolarWinds NPM、Auvik、LogicMonitor、Datadog NDM、ManageEngine OpManager、Progress WhatsUp Gold、Nagios XI、Kentik 与 Catchpoint。若将它们纳入采购清单，建议提前预留沟通时间。",
      ],
      bullets: [
        "zabbix（AGPL-3.0，6,729 星标 / 1,306 分支）与 icinga2（GPL-3.0，2,258 星标 / 627 分支）：功能完整的自托管监控软件，软件授权费为 $0。",
        "netdata（GPL-3.0，82,056 星标 / 6,800 分支）与 snmp_exporter（Apache-2.0，2,214 星标 / 756 分支）：高频指标采集与 Prometheus SNMP 抓取。",
        "cacti（GPL-2.0，1,910 星标 / 462 分支）、SmokePing（GPL-2.0，2,011 星标 / 217 分支）与 uptime-kuma（MIT，95,969 星标 / 9,001 分支）：轻量图表、延迟监测与在线状态检查。",
        "ntopng（GPL-3.0，8,436 星标 / 783 分支）与 akvorado（AGPL-3.0，2,462 星标 / 194 分支）：流量分析与流数据采集，可配合 SNMP 轮询一起使用。",
      ],
    },
    {
      h2: "采购前核对清单与适用范围",
      body: [
        "签署年付合同前，先统计实际需要监控的 SNMP 接口数，不要只数机箱数量。站点多但每站设备分散时，可优先评估 Domotz 这类按站计费工具；规模接近 Checkmk 100 台主机或 PRTG 50/100/250 台设备分界线时，务必提前问清升级档位报价。",
        "适用范围说明：本文仅作软件采购预算参考，不包含 FCC/Ofcom/ITU 频谱许可、CALEA 合法拦截合规、SCADA/NERC CIP 认证、渗透测试授权及网络安全法律意见。",
      ],
    },
  ],
};
