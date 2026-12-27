interface GhRepo { full_name?: string; name?: string; html_url?: string; description?: string; stargazers_count?: number; forks_count?: number; license?: { spdx_id?: string | null } | null; language?: string | null; pushed_at?: string; archived?: boolean; }
export async function listDiscoveredTools(db?: D1Database, limit = 18) {
  if (!db) return [];
  const res = await db.prepare("SELECT repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at FROM discovered_network_tools ORDER BY stars DESC, pushed_at DESC LIMIT ?1").bind(Math.max(1, Math.min(50, limit))).all();
  return res.results || [];
}
export async function runDiscoverySync(db?: D1Database): Promise<number> {
  if (!db) return 0;
  const queries = ["snmp+network+monitoring", "ipam+netbox+dns", "wireguard+mesh+vpn"];
  let updated = 0; const now = new Date().toISOString();
  for (const q of queries) {
    try {
      const r = await fetch(`https://api.github.com/search/repositories?q=${q}&sort=stars&per_page=4`, { headers: { "User-Agent": "NetJabiru-Bot/1.0", Accept: "application/vnd.github+json" } });
      if (!r.ok) continue;
      const d = (await r.json()) as { items?: GhRepo[] };
      for (const it of d.items || []) {
        if (!it.full_name || !it.html_url || it.archived) continue;
        const lic = it.license?.spdx_id;
        if (!lic || lic === "NOASSERTION") continue;
        await db.prepare("INSERT INTO discovered_network_tools (repo_full_name, name, html_url, description, stars, forks, license, language, pushed_at, discovered_at) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10) ON CONFLICT(repo_full_name) DO UPDATE SET stars=excluded.stars, forks=excluded.forks, license=excluded.license, pushed_at=excluded.pushed_at, description=excluded.description")
          .bind(it.full_name.slice(0, 90), (it.name || it.full_name).slice(0, 60), it.html_url, (it.description || "Open-source network monitoring, IPAM, routing, or VPN repository.").slice(0, 180), it.stargazers_count || 0, it.forks_count || 0, lic, (it.language || "Go").slice(0, 30), (it.pushed_at || "").slice(0, 10), now).run();
        updated++;
      }
    } catch { /* non-fatal */ }
  }
  return updated;
}
