import type { GuideDoc } from "../../lib/guides";

export const en: GuideDoc = {
  slug: "open-source-network-monitoring-routing-repos-2026",
  title: "23 Open-Source Network Monitoring & Routing Repos (2026)",
  summary:
    "Live audit of 23 SPDX-licensed repositories totaling 462,201 stars and 47,763 forks across Zabbix, NetBox, Netdata, Uptime Kuma, Headscale, and CoreDNS.",
  readTime: "8 min",
  updatedAt: "2026-12-27",
  sections: [
    {
      h2: "1. Snapshot overview: 462,201 stars across 23 repos",
      body: [
        "Every open-source entry in our catalog carries a verified SPDX license, GitHub star and fork count, primary language, and last push date as recorded on 2026-12-27. Together, the 23 repositories total 462,201 stars and 47,763 forks.",
        "Attention concentrates heavily at the top: the top 3 repositories account for 244,228 stars (52.8% of the total), and the top 5 account for 331,230 stars (71.7%). Most projects are actively maintained—21 of 23 were pushed between 2026-12-16 and 2026-12-27, while two mature tools show longer release intervals (oetiker/SmokePing pushed 2026-08-10 and pfsense/pfsense pushed 2026-03-31).",
      ],
      bullets: [
        "License mix (23 repos): Apache-2.0 (6), GPL-2.0 (5), GPL-3.0 (4), AGPL-3.0 (3), MIT (3), BSD-3-Clause (1), and BSD-2-Clause (1).",
        "Permissive vs copyleft: 11 repositories use permissive licenses (Apache-2.0, MIT, BSD-2-Clause, BSD-3-Clause); 12 use copyleft licenses (GPL-2.0, GPL-3.0, AGPL-3.0).",
        "Primary languages (23 repos): Go (8), Python (3), PHP (3), C++ (2), JavaScript (1), TypeScript (1), Lua (1), Go Template (1), Ruby (1), C (1), and Perl (1).",
      ],
    },
    {
      h2: "2. Monitoring, uptime, SNMP, and latency tools (7 repos)",
      body: [
        "These seven repositories cover lightweight uptime status pages, per-second host metrics, SNMP polling, latency graphing, and large-scale alerting. Use primary language and license type to judge deployment fit alongside team skills.",
      ],
      bullets: [
        "louislam/uptime-kuma — MIT · 95,969 stars · 9,001 forks · JavaScript · pushed 2026-12-27. Self-hosted uptime and status monitoring tool.",
        "netdata/netdata — GPL-3.0 · 82,056 stars · 6,800 forks · Go · pushed 2026-12-27. Real-time metrics, logs, traces, flows, and infrastructure observability.",
        "zabbix/zabbix — AGPL-3.0 · 6,729 stars · 1,306 forks · Go Template · pushed 2026-12-26. Real-time monitoring across networks, servers, VMs, apps, and cloud.",
        "Icinga/icinga2 — GPL-3.0 · 2,258 stars · 627 forks · C++ · pushed 2026-12-22. Monitoring engine with configuration language and REST API.",
        "prometheus/snmp_exporter — Apache-2.0 · 2,214 stars · 756 forks · Go · pushed 2026-12-16. SNMP metrics exporter for Prometheus.",
        "oetiker/SmokePing — GPL-2.0 · 2,011 stars · 217 forks · Perl · pushed 2026-08-10. Active latency and packet-loss monitoring system.",
        "Cacti/cacti — GPL-2.0 · 1,910 stars · 462 forks · PHP · pushed 2026-12-27. RRD-based SNMP network graphing platform.",
      ],
    },
    {
      h2: "3. IPAM, config backup, and flow/DDoS analytics (6 repos)",
      body: [
        "When commercial IPAM, NCM backup, or NetFlow platforms quote annual device packs, these six repositories provide self-hosted alternatives for inventory records, automated configuration backups, traffic flow enrichment, and fast DDoS detection.",
      ],
      bullets: [
        "netbox-community/netbox — Apache-2.0 · 22,218 stars · 3,221 forks · Python · pushed 2026-12-24. IPAM, DCIM, and network inventory automation database.",
        "ntop/ntopng — GPL-3.0 · 8,436 stars · 783 forks · Lua · pushed 2026-12-24. Web-based network traffic and security monitoring.",
        "pavel-odintsov/fastnetmon — GPL-2.0 · 3,745 stars · 590 forks · C++ · pushed 2026-12-23. High-speed DDoS detector supporting sFlow, NetFlow, IPFIX, and SPAN.",
        "ytti/oxidized — Apache-2.0 · 3,725 stars · 1,080 forks · Ruby · pushed 2026-12-18. Network device configuration backup tool replacing RANCID.",
        "akvorado/akvorado — AGPL-3.0 · 2,462 stars · 194 forks · Go · pushed 2026-12-27. Flow collector, enricher, and visualizer.",
        "nautobot/nautobot — Apache-2.0 · 1,670 stars · 440 forks · Python · pushed 2026-12-27. Network inventory record and automation platform.",
      ],
    },
    {
      h2: "4. Mesh VPN, proxy, firewall, routing, DNS, and RADIUS (10 repos)",
      body: [
        "Go leads this group with five of the ten repositories, reflecting the shift toward single-binary proxies, DNS servers, intrusion protection, and WireGuard controllers. Three additional repositories handle edge firewalls and routing images, alongside FreeRADIUS in C and wg-easy in TypeScript.",
      ],
      bullets: [
        "traefik/traefik — MIT · 66,203 stars · 6,439 forks · Go · pushed 2026-12-24. Cloud-native application proxy.",
        "juanfont/headscale — BSD-3-Clause · 47,413 stars · 2,699 forks · Go · pushed 2026-12-27. Open-source, self-hosted Tailscale control server.",
        "AdguardTeam/AdGuardHome — GPL-3.0 · 39,589 stars · 2,691 forks · Go · pushed 2026-12-25. Network-wide DNS server blocking ads and trackers.",
        "wg-easy/wg-easy — AGPL-3.0 · 27,853 stars · 2,659 forks · TypeScript · pushed 2026-12-23. WireGuard VPN packaged with a web admin UI.",
        "crowdsecurity/crowdsec — MIT · 16,367 stars · 825 forks · Go · pushed 2026-12-25. IDS/IPS, WAF, and bot detection with shared IP blocklists.",
        "coredns/coredns — Apache-2.0 · 14,543 stars · 2,619 forks · Go · pushed 2026-12-23. Plugin-based DNS server.",
        "pfsense/pfsense — Apache-2.0 · 5,829 stars · 1,601 forks · PHP · pushed 2026-03-31. Open-source firewall and router codebase.",
        "opnsense/core — BSD-2-Clause · 4,943 stars · 1,059 forks · PHP · pushed 2026-12-26. OPNsense GUI, API, and system backend.",
        "FreeRADIUS/freeradius-server — GPL-2.0 · 2,717 stars · 1,217 forks · C · pushed 2026-12-26. Multi-protocol RADIUS policy server.",
        "vyos/vyos-build — GPL-2.0 · 1,341 stars · 477 forks · Python · pushed 2026-12-23. Build scripts for VyOS routing images.",
      ],
    },
    {
      h2: "5. Licensing checks, self-hosting trade-offs, and scope boundary",
      body: [
        "Open-source licensing eliminates vendor seat fees, not operational cost. Budget server hosting, backups, upgrades, and on-call hours before replacing a low-cost SaaS plan. In addition, review copyleft terms closely if your company modifies code and offers it to external customers over a network—specifically the three AGPL-3.0 repositories (zabbix/zabbix, wg-easy/wg-easy, and akvorado/akvorado).",
        "Scope note: This guide is a software budgeting reference only. It excludes FCC/Ofcom/ITU spectrum licensing, CALEA lawful-intercept compliance, SCADA/NERC CIP certification, pentesting authorization, and network-security legal advice.",
      ],
      bullets: [
        "Mesh VPN trade-off: Compare juanfont/headscale (BSD-3-Clause, $0 software license) against Cloudflare Zero Trust Free ($0/mo up to 50 seats), Tailscale Personal ($0/mo, 3 users / 100 devices), or Firezone Team ($50/seat/yr) when you do not want to manage a public control server.",
        "Config backup trade-off: Compare ytti/oxidized (Apache-2.0, Ruby) against Unimus Free ($0/mo up to 10 devices), Unimus Standard ($6.90/yr/device), or rConfig Core ($0/mo, unlimited devices) when you prefer vendor-supported device drivers and diff UIs.",
        "Monitoring trade-off: Compare zabbix/zabbix (AGPL-3.0) or netdata/netdata (GPL-3.0) against Site24x7 Infrastructure ($9/mo annual, 10 monitors), Checkmk Pro (€190/mo, ~$205/mo base 100 hosts), or Paessler PRTG 500 ($200/mo billed annually).",
        "RADIUS trade-off: Compare FreeRADIUS/freeradius-server (GPL-2.0) against IronWiFi Employee 802.1X ($195/mo min for 30 users), Portnox Cloud NAC ($1/device/mo starting), or Splynx ISP 400 ($255/mo up to 400 subscribers).",
      ],
    },
  ],
};

export const zh: GuideDoc = {
  slug: "open-source-network-monitoring-routing-repos-2026",
  title: "2026 年 23 个开源网络监控、组网与路由仓库盘点",
  summary:
    "汇总 Zabbix、NetBox、Netdata、Uptime Kuma、Headscale 与 CoreDNS 等 23 个仓库（合计 462,201 星标 / 47,763 分支）。",
  readTime: "8 min",
  updatedAt: "2026-12-27",
  sections: [
    {
      h2: "1. 数据概览：23 个仓库合计 462,201 星标",
      body: [
        "本目录收录的 23 个开源网络仓库均附带核实后的 SPDX 许可证、GitHub 星标数、分支数、主要开发语言与最近推送日期（数据截至 2026-12-27），合计 462,201 星标与 47,763 分支。",
        "头部集中度较高：前 3 个仓库占 244,228 星标（52.8%），前 5 个仓库占 331,230 星标（71.7%）。维护活跃度方面，21 个仓库在 2026-12-16 至 2026-12-27 之间有新推送；另有两个成熟项目推送间隔较长（oetiker/SmokePing 为 2026-08-10，pfsense/pfsense 为 2026-03-31）。",
      ],
      bullets: [
        "许可证分布（23 个）：Apache-2.0（6 个）、GPL-2.0（5 个）、GPL-3.0（4 个）、AGPL-3.0（3 个）、MIT（3 个）、BSD-3-Clause（1 个）、BSD-2-Clause（1 个）。",
        "宽松许可与强著佐权许可对比：11 个采用宽松许可（Apache-2.0、MIT、BSD-2-Clause、BSD-3-Clause）；12 个采用著佐权许可（GPL-2.0、GPL-3.0、AGPL-3.0）。",
        "主要开发语言（23 个）：Go（8 个）、Python（3 个）、PHP（3 个）、C++（2 个）、JavaScript（1 个）、TypeScript（1 个）、Lua（1 个）、Go Template（1 个）、Ruby（1 个）、C（1 个）、Perl（1 个）。",
      ],
    },
    {
      h2: "2. 监控、可用性、SNMP 与延迟工具（7 个仓库）",
      body: [
        "这 7 个仓库涵盖轻量可用性状态页、秒级主机指标、SNMP 轮询、延迟图表与大规模告警。选型时可结合团队熟悉的编程语言与许可证要求进行筛选。",
      ],
      bullets: [
        "louislam/uptime-kuma — MIT · 95,969 星标 · 9,001 分支 · JavaScript · 最近推送 2026-12-27。自托管服务可用性与状态页监控工具。",
        "netdata/netdata — GPL-3.0 · 82,056 星标 · 6,800 分支 · Go · 最近推送 2026-12-27。实时指标、日志、调用追踪、流量与基础设施监控。",
        "zabbix/zabbix — AGPL-3.0 · 6,729 星标 · 1,306 分支 · Go Template · 最近推送 2026-12-26。面向网络、服务器、虚拟机、应用与云资源的实时监控。",
        "Icinga/icinga2 — GPL-3.0 · 2,258 星标 · 627 分支 · C++ · 最近推送 2026-12-22。带配置语言与 REST API 的核心监控平台。",
        "prometheus/snmp_exporter — Apache-2.0 · 2,214 星标 · 756 分支 · Go · 最近推送 2026-12-16。适用于 Prometheus 的 SNMP 指标导出工具。",
        "oetiker/SmokePing — GPL-2.0 · 2,011 星标 · 217 分支 · Perl · 最近推送 2026-08-10。主动式延迟与丢包监控工具。",
        "Cacti/cacti — GPL-2.0 · 1,910 星标 · 462 分支 · PHP · 最近推送 2026-12-27。基于 SNMP 的老牌网络流量图表系统。",
      ],
    },
    {
      h2: "3. IPAM、配置备份与流量 / DDoS 分析（6 个仓库）",
      body: [
        "当商业 IPAM、配置备份或 NetFlow 分析平台按年度设备包报价偏高时，以下 6 个仓库可提供自建替代方案，覆盖资源记录管理、自动备份、流量汇总分析与快速 DDoS 检测。",
      ],
      bullets: [
        "netbox-community/netbox — Apache-2.0 · 22,218 星标 · 3,221 分支 · Python · 最近推送 2026-12-24。IPAM、机房资产与网络自动化数据管理平台。",
        "ntop/ntopng — GPL-3.0 · 8,436 星标 · 783 分支 · Lua · 最近推送 2026-12-24。基于网页的网络流量与安全监控工具。",
        "pavel-odintsov/fastnetmon — GPL-2.0 · 3,745 星标 · 590 分支 · C++ · 最近推送 2026-12-23。支持 sFlow、NetFlow、IPFIX 与 SPAN 的高速 DDoS 检测工具。",
        "ytti/oxidized — Apache-2.0 · 3,725 星标 · 1,080 分支 · Ruby · 最近推送 2026-12-18。替代 RANCID 的网络设备配置备份工具。",
        "akvorado/akvorado — AGPL-3.0 · 2,462 星标 · 194 分支 · Go · 最近推送 2026-12-27。流量采集、字段补全与可视化工具。",
        "nautobot/nautobot — Apache-2.0 · 1,670 星标 · 440 分支 · Python · 最近推送 2026-12-27。网络资源记录与自动化平台。",
      ],
    },
    {
      h2: "4. 组网 VPN、代理、防火墙、路由、DNS 与 RADIUS（10 个仓库）",
      body: [
        "本组有 5 个仓库使用 Go 开发，主要集中在反向代理、DNS 服务、入侵防护与 WireGuard 控制服务；另有 3 个防火墙与路由镜像仓库，以及 C 语言开发的 FreeRADIUS 与 TypeScript 开发的 wg-easy。",
      ],
      bullets: [
        "traefik/traefik — MIT · 66,203 星标 · 6,439 分支 · Go · 最近推送 2026-12-24。云原生应用反向代理。",
        "juanfont/headscale — BSD-3-Clause · 47,413 星标 · 2,699 分支 · Go · 最近推送 2026-12-27。开源、可自托管的 Tailscale 控制服务。",
        "AdguardTeam/AdGuardHome — GPL-3.0 · 39,589 星标 · 2,691 分支 · Go · 最近推送 2026-12-25。全网广告与追踪拦截 DNS 服务器。",
        "wg-easy/wg-easy — AGPL-3.0 · 27,853 星标 · 2,659 分支 · TypeScript · 最近推送 2026-12-23。内置网页管理界面的 WireGuard VPN 工具。",
        "crowdsecurity/crowdsec — MIT · 16,367 星标 · 825 分支 · Go · 最近推送 2026-12-25。IDS/IPS、WAF 与机器人检测工具，附带共享恶意 IP 封禁列表。",
        "coredns/coredns — Apache-2.0 · 14,543 星标 · 2,619 分支 · Go · 最近推送 2026-12-23。支持插件扩展的 DNS 服务器。",
        "pfsense/pfsense — Apache-2.0 · 5,829 星标 · 1,601 分支 · PHP · 最近推送 2026-03-31。开源防火墙与路由器主仓库。",
        "opnsense/core — BSD-2-Clause · 4,943 星标 · 1,059 分支 · PHP · 最近推送 2026-12-26。OPNsense 网页界面、API 与系统后台代码。",
        "FreeRADIUS/freeradius-server — GPL-2.0 · 2,717 星标 · 1,217 分支 · C · 最近推送 2026-12-26。多协议 RADIUS 策略认证服务器。",
        "vyos/vyos-build — GPL-2.0 · 1,341 星标 · 477 分支 · Python · 最近推送 2026-12-23。VyOS 路由系统镜像构建脚本。",
      ],
    },
    {
      h2: "5. 许可证核查、自托管取舍与适用范围说明",
      body: [
        "开源软件省下了厂商席位费，但并没有省掉服务器托管、备份、升级与值班运维工时。若企业打算修改代码并通过网络对外提供服务，需重点核查 3 个 AGPL-3.0 仓库（zabbix/zabbix、wg-easy/wg-easy 与 akvorado/akvorado）的开源义务。",
        "适用范围说明：本指南仅作软件采购预算参考，不涵盖 FCC/Ofcom/ITU 频谱许可、CALEA 合法监听合规、SCADA/NERC CIP 认证、渗透测试授权以及网络安全法律意见。",
      ],
      bullets: [
        "组网 VPN 对比：不愿自己维护公网控制服务器时，可将 juanfont/headscale（BSD-3-Clause，$0 授权费）与 Cloudflare Zero Trust Free（50 席位内 $0/月）、Tailscale Personal（3 用户 / 100 台设备 $0/月）或 Firezone Team（$50/席位/年）做总成本对比。",
        "配置备份对比：需要厂商维护的设备驱动和对比界面时，可将 ytti/oxidized（Apache-2.0，Ruby）与 Unimus Free（10 台设备内 $0/月）、Unimus Standard（$6.90/年/设备）或 rConfig Core（不限设备数 $0/月）对比。",
        "监控平台对比：可将 zabbix/zabbix（AGPL-3.0）或 netdata/netdata（GPL-3.0）与 Site24x7 Infrastructure（年付 $9/月，10 个基础监控项）、Checkmk Pro（€190/月，约 $205/月，含 100 台主机）或 Paessler PRTG 500（年付折合 $200/月）对比。",
        "RADIUS 认证对比：可将 FreeRADIUS/freeradius-server（GPL-2.0）与 IronWiFi Employee 802.1X（最低 $195/月，30 用户）、Portnox Cloud NAC（$1/设备/月起）或 Splynx ISP 400（$255/月，最多 400 订户）对比。",
      ],
    },
  ],
};
