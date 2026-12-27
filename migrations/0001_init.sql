CREATE TABLE IF NOT EXISTS nj_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_type TEXT NOT NULL,
  item_slug TEXT NOT NULL,
  detail TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_nj_events_type_time ON nj_events (event_type, created_at DESC);

CREATE TABLE IF NOT EXISTS nj_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  website_url TEXT NOT NULL,
  pricing_url TEXT NOT NULL,
  category TEXT NOT NULL,
  notes TEXT NOT NULL,
  plan_tier TEXT NOT NULL DEFAULT 'standard',
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_nj_submissions_user_time ON nj_submissions (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_nj_submissions_status_time ON nj_submissions (status, created_at DESC);

CREATE TABLE IF NOT EXISTS discovered_network_tools (
  repo_full_name TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  html_url TEXT NOT NULL,
  description TEXT NOT NULL,
  stars INTEGER NOT NULL DEFAULT 0,
  forks INTEGER NOT NULL DEFAULT 0,
  license TEXT NOT NULL,
  language TEXT NOT NULL,
  pushed_at TEXT NOT NULL,
  discovered_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_nj_discovered_stars ON discovered_network_tools (stars DESC, pushed_at DESC);

CREATE TABLE IF NOT EXISTS nj_budgets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  devices INTEGER NOT NULL DEFAULT 120,
  sites INTEGER NOT NULL DEFAULT 8,
  users INTEGER NOT NULL DEFAULT 25,
  cycle INTEGER NOT NULL DEFAULT 12,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_nj_budgets_user_time ON nj_budgets (user_id, created_at DESC);
INSERT OR REPLACE INTO discovered_network_tools (repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at) VALUES ('zabbix/zabbix', 'zabbix', 'https://github.com/zabbix/zabbix', 'Real-time monitoring of IT components and services, such as networks, servers, VMs, applications and the cloud.', 6729, 1306, 'AGPL-3.0', 'Go Template', '2026-12-26', '2026-12-27T14:00:00Z');
INSERT OR REPLACE INTO discovered_network_tools (repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at) VALUES ('netbox-community/netbox', 'netbox', 'https://github.com/netbox-community/netbox', 'The premier source of truth powering network automation. Open source under Apache 2. Try NetBox Cloud free: https://netboxlabs.com/products/free-netbox-cloud/', 22218, 3221, 'Apache-2.0', 'Python', '2026-12-24', '2026-12-27T14:00:00Z');
INSERT OR REPLACE INTO discovered_network_tools (repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at) VALUES ('netdata/netdata', 'netdata', 'https://github.com/netdata/netdata', 'Full-stack observability · Metrics · Logs · Traces · Flows · Topology · Infrastructure · APM · NPM · DBM · RUM · Synthetics · Cloud · AI SRE · OpenTelemetry · S', 82056, 6800, 'GPL-3.0', 'Go', '2026-12-27', '2026-12-27T14:00:00Z');
INSERT OR REPLACE INTO discovered_network_tools (repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at) VALUES ('coredns/coredns', 'coredns', 'https://github.com/coredns/coredns', 'CoreDNS is a DNS server that chains plugins', 14543, 2619, 'Apache-2.0', 'Go', '2026-12-23', '2026-12-27T14:00:00Z');
INSERT OR REPLACE INTO discovered_network_tools (repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at) VALUES ('FreeRADIUS/freeradius-server', 'freeradius-server', 'https://github.com/FreeRADIUS/freeradius-server', 'FreeRADIUS - A multi-protocol policy server.', 2717, 1217, 'GPL-2.0', 'C', '2026-12-26', '2026-12-27T14:00:00Z');
INSERT OR REPLACE INTO discovered_network_tools (repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at) VALUES ('juanfont/headscale', 'headscale', 'https://github.com/juanfont/headscale', 'An open source, self-hosted implementation of the Tailscale control server', 47413, 2699, 'BSD-3-Clause', 'Go', '2026-12-27', '2026-12-27T14:00:00Z');
INSERT OR REPLACE INTO discovered_network_tools (repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at) VALUES ('opnsense/core', 'core', 'https://github.com/opnsense/core', 'OPNsense GUI, API and systems backend', 4943, 1059, 'BSD-2-Clause', 'PHP', '2026-12-26', '2026-12-27T14:00:00Z');
INSERT OR REPLACE INTO discovered_network_tools (repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at) VALUES ('ytti/oxidized', 'oxidized', 'https://github.com/ytti/oxidized', 'Oxidized is a network device configuration backup tool. It''s a RANCID replacement!', 3725, 1080, 'Apache-2.0', 'Ruby', '2026-12-18', '2026-12-27T14:00:00Z');
INSERT OR REPLACE INTO discovered_network_tools (repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at) VALUES ('ntop/ntopng', 'ntopng', 'https://github.com/ntop/ntopng', 'Web-based Traffic and Cybersecurity Network Traffic Monitoring', 8436, 783, 'GPL-3.0', 'Lua', '2026-12-24', '2026-12-27T14:00:00Z');
INSERT OR REPLACE INTO discovered_network_tools (repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at) VALUES ('Icinga/icinga2', 'icinga2', 'https://github.com/Icinga/icinga2', 'The core of our monitoring platform with a powerful configuration language and REST API.', 2258, 627, 'GPL-3.0', 'C++', '2026-12-22', '2026-12-27T14:00:00Z');
INSERT OR REPLACE INTO discovered_network_tools (repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at) VALUES ('Cacti/cacti', 'cacti', 'https://github.com/Cacti/cacti', 'Cacti ™', 1910, 462, 'GPL-2.0', 'PHP', '2026-12-27', '2026-12-27T14:00:00Z');
INSERT OR REPLACE INTO discovered_network_tools (repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at) VALUES ('nautobot/nautobot', 'nautobot', 'https://github.com/nautobot/nautobot', 'Network Source of Truth & Network Automation Platform', 1670, 440, 'Apache-2.0', 'Python', '2026-12-27', '2026-12-27T14:00:00Z');
