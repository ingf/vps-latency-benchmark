#!/usr/bin/env node
// Zero-dependency daily benchmark generator for ingf/vps-latency-benchmark.
// Fetches exclusively from public endpoints on https://vps.appsail.dev/ (no secrets required),
// strips all affiliate/commercial fields, and generates data/latest.json, README.md, and 7 scenario files in benchmarks/.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://vps.appsail.dev';
const ZH_DATA_URL = `${SITE}/data/vendors.json`;
const EN_DATA_URL = `${SITE}/en/data/vendors.json`;

const CARRIERS = ['电信', '联通', '移动'];
const CARRIER_EN = { '电信': 'CT', '联通': 'CU', '移动': 'CM' };
const LOSSY_PCT = 20;
const UNREACHABLE_MS = 400;
const NEAR_MS = 50;
const READER_CITIES = [
  ['LAX', 'Los Angeles'],
  ['NYC', 'New York'],
  ['GRU', 'São Paulo'],
  ['LON', 'London'],
  ['FRA', 'Frankfurt'],
  ['TYO', 'Tokyo'],
  ['TPE', 'Taipei'],
  ['SYD', 'Sydney'],
];

const isNum = (x) => typeof x === 'number' && Number.isFinite(x);
const isLossy = (x) => x && isNum(x.loss) && x.loss >= LOSSY_PCT;
const money = (x) => (isNum(x) ? `$${x.toFixed(2)}` : '—');
const cell = (x) => String(x ?? '—').replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim() || '—';
const mdTable = (head, rows) =>
  [head, head.map(() => '---'), ...rows].map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n');

const vendorLinkZh = (v) => `[${v.name}](${SITE}/${v.id}/)`;
const vendorLinkEn = (v) => `[${v.name_en}](${SITE}/en/${v.id}/)`;
const specZh = (p) => `${p.vcpu} 核 / ${p.ram_gb >= 1 ? `${p.ram_gb}G` : `${Math.round(p.ram_gb * 1024)}M`} / ${p.disk}`;
const specEn = (p) => `${p.vcpu} vCPU / ${p.ram_gb >= 1 ? `${p.ram_gb}GB` : `${Math.round(p.ram_gb * 1024)}MB`} / ${p.disk}`;
const linesLabel = (p, lang = 'zh') => {
  const base = (p.lines || []).join(', ');
  if (!base) return '—';
  return p.tri_network ? `${base}${lang === 'en' ? ' (3-carrier opt.)' : '（三网优化）'}` : base;
};
const stockLabel = (p, lang = 'zh') =>
  p.in_stock ? (lang === 'en' ? 'In stock' : '有货') : (lang === 'en' ? 'Out of stock' : '缺货');

function formatChinaPing(obj, lang = 'zh') {
  if (!obj || typeof obj !== 'object') return '—';
  if (obj.dead) return lang === 'en' ? 'Test IP unreachable' : '测试 IP 无响应';
  const isp = obj.isp && typeof obj.isp === 'object' ? obj.isp : null;
  if (isp) {
    const parts = CARRIERS.map((c) => {
      const x = isp[c];
      if (!x) return null;
      const label = lang === 'en' ? CARRIER_EN[c] : c;
      if (!isNum(x.ms)) return `${label} ${lang === 'en' ? 'down' : '不通'}`;
      const loss = isNum(x.loss) && x.loss >= 5 ? (lang === 'en' ? ` (${x.loss}% loss)` : `（丢包 ${x.loss}%）`) : '';
      return `${label} ${x.ms}${loss}`;
    }).filter(Boolean);
    if (parts.length) return `${parts.join(' · ')} ms`;
  }
  if (isNum(obj.ms)) {
    const loss = isLossy(obj) ? (lang === 'en' ? ` (${obj.loss}% loss)` : `（丢包 ${obj.loss}%）`) : '';
    return `${obj.ms} ms${loss}`;
  }
  return '—';
}

function formatRoute(route, lang = 'zh') {
  const isp = route && typeof route === 'object' && route.isp ? route.isp : null;
  if (!isp) return '—';
  const parts = CARRIERS.map((c) => {
    const net = isp[c] && isp[c].net;
    return net ? `${lang === 'en' ? CARRIER_EN[c] : c} ${net}` : null;
  }).filter(Boolean);
  return parts.length ? parts.join(' · ') : '—';
}

function peakScore(p) {
  const isp = p.cn_peak && p.cn_peak.isp;
  if (!isp) return null;
  return CARRIERS.reduce((sum, c) => {
    const x = isp[c];
    return sum + (x && isNum(x.ms) && !isLossy(x) ? x.ms : UNREACHABLE_MS);
  }, 0) / CARRIERS.length;
}

function pingKey(p) {
  return p.cn_ping && isNum(p.cn_ping.ms) ? p.cn_ping.ms + (isLossy(p.cn_ping) ? 1e4 : 0) : 1e5;
}

function byPrice(a, b) {
  return a.p.price_usd_month - b.p.price_usd_month || a.v.name_en.localeCompare(b.v.name_en);
}

function geoBest(p, code) {
  const ownLoc = /各机房同价/.test(p.location || '')
    ? (p.test_ip_region_en || p.regions_en[0] || p.location_en)
    : p.location_en;
  const candidates = [
    { loc: ownLoc, g: p.geo_ping },
    ...(p.more_test_ips || []).map((x) => ({ loc: x.loc_en || x.loc, g: x.geo_ping })),
  ];
  return candidates
    .filter(({ loc }) => !/加 ?\$|adds \$/i.test(String(loc || '')))
    .map(({ loc, g }) => ({ loc, x: g && g[code] }))
    .filter(({ x }) => x && isNum(x.ms) && !isLossy(x))
    .sort((a, b) => a.x.ms - b.x.ms)[0] || null;
}

function geoSummary(p, codes) {
  const nameMap = Object.fromEntries(READER_CITIES);
  const parts = codes.map((c) => {
    const b = geoBest(p, c);
    return b ? `${nameMap[c] || c} ${b.x.ms} ms` : null;
  }).filter(Boolean);
  return parts.length ? parts.join(' · ') : '—';
}

function sanitizePing(obj) {
  if (!obj || typeof obj !== 'object') return null;
  const out = {};
  if ('ms' in obj) out.ms = obj.ms;
  if ('loss' in obj) out.loss = obj.loss;
  if (obj.date) out.date = obj.date;
  if (obj.via) out.via = obj.via;
  if (obj.dead) out.dead = true;
  if (obj.isp && typeof obj.isp === 'object') {
    out.isp = {};
    for (const c of CARRIERS) {
      if (obj.isp[c]) {
        out.isp[c] = { ms: obj.isp[c].ms, loss: obj.isp[c].loss };
      }
    }
  }
  return out;
}

function sanitizeRoute(obj) {
  if (!obj || typeof obj !== 'object' || !obj.isp) return null;
  const isp = {};
  for (const c of CARRIERS) {
    if (obj.isp[c] && obj.isp[c].net) isp[c] = { net: obj.isp[c].net };
  }
  return Object.keys(isp).length ? { date: obj.date || null, isp } : null;
}

function sanitizeGeo(obj) {
  if (!obj || typeof obj !== 'object') return null;
  const out = {};
  if (obj.date) out.date = obj.date;
  for (const [code] of [...READER_CITIES, ['HKG', 'Hong Kong']]) {
    if (obj[code] && typeof obj[code] === 'object') {
      out[code] = { ms: obj[code].ms, loss: obj[code].loss };
    }
  }
  return Object.keys(out).length > (out.date ? 1 : 0) ? out : null;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'vps-latency-benchmark/1.0 (+https://github.com/ingf/vps-latency-benchmark)' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return res.json();
}

function mergeCatalog(zhVendors, enVendors) {
  const enById = new Map(enVendors.map((v) => [v.id, v]));
  const vendors = zhVendors.map((zv) => {
    const ev = enById.get(zv.id) || zv;
    const plans = (zv.plans || []).map((zp, idx) => {
      const ep = (ev.plans && ev.plans[idx]) || zp;
      const moreIps = (zp.more_test_ips || []).map((zm, j) => {
        const em = (ep.more_test_ips && ep.more_test_ips[j]) || zm;
        return {
          loc: zm.loc,
          loc_en: em.loc || zm.loc,
          ip: zm.ip,
          cn_ping: sanitizePing(zm.cn_ping),
          cn_peak: sanitizePing(zm.cn_peak),
          cn_route: sanitizeRoute(zm.cn_route),
          geo_ping: sanitizeGeo(zm.geo_ping),
        };
      });
      return {
        name: zp.name,
        name_en: ep.name || zp.name,
        tier: zp.tier,
        lines: zp.lines || [],
        tri_network: Boolean(zp.tri_network),
        vcpu: zp.vcpu,
        ram_gb: zp.ram_gb,
        disk: zp.disk,
        port: zp.port,
        port_mbps: zp.port_mbps ?? null,
        traffic: zp.traffic,
        traffic_en: ep.traffic || zp.traffic,
        price_usd_month: zp.price_usd_month,
        monthly_billing: Boolean(zp.monthly_billing),
        renew_same_price: zp.renew_native === '同价',
        location: zp.location,
        location_en: ep.location || zp.location,
        regions: zp.regions || [],
        regions_en: ep.regions || zp.regions || [],
        claude: zp.claude,
        claude_en: ep.claude || zp.claude,
        in_stock: zp.in_stock !== false,
        verified_date: zp.verified_date,
        test_ip: zp.test_ip || null,
        test_ip_region: zp.test_ip_region || null,
        test_ip_region_en: ep.test_ip_region || zp.test_ip_region || null,
        cn_ping: sanitizePing(zp.cn_ping),
        cn_peak: sanitizePing(zp.cn_peak),
        cn_route: sanitizeRoute(zp.cn_route),
        geo_ping: sanitizeGeo(zp.geo_ping),
        ...(moreIps.length ? { more_test_ips: moreIps } : {}),
      };
    });
    return {
      id: zv.id,
      name: zv.name,
      name_en: ev.name || zv.name,
      founded: zv.founded || null,
      mainstream: Boolean(zv.mainstream),
      locations: zv.locations || [],
      locations_en: ev.locations || zv.locations || [],
      page_url: `${SITE}/${zv.id}/`,
      page_url_en: `${SITE}/en/${zv.id}/`,
      plans,
    };
  });
  return vendors;
}

function flatten(vendors) {
  return vendors.flatMap((v) => v.plans.map((p) => ({ v, p })));
}

function buildChinaClaudeMd(rows, latest) {
  const mains = rows
    .filter((r) => r.p.tier === '8G' && r.p.claude === '支持' && r.p.regions.length === 1 && peakScore(r.p) !== null)
    .sort((a, b) => (a.p.in_stock === b.p.in_stock ? 0 : a.p.in_stock ? -1 : 1) || peakScore(a.p) - peakScore(b.p) || byPrice(a, b));

  const mainRows = mains.slice(0, 15).map((r, i) => [
    String(i + 1),
    vendorLinkZh(r.v),
    r.p.name,
    r.p.location,
    specZh(r.p),
    money(r.p.price_usd_month),
    formatChinaPing(r.p.cn_ping, 'zh'),
    formatChinaPing(r.p.cn_peak, 'zh'),
    formatRoute(r.p.cn_route, 'zh'),
    stockLabel(r.p, 'zh'),
    r.p.test_ip || '—',
  ]);

  const hkMains = rows
    .filter((r) => r.p.tier === '8G' && r.p.in_stock && r.p.claude === '支持')
    .map((r) => ({ r, b: geoBest(r.p, 'HKG') }))
    .filter((x) => x.b)
    .sort((a, b) => a.b.x.ms - b.b.x.ms || byPrice(a.r, b.r))
    .slice(0, 8)
    .map(({ r, b }) => [
      vendorLinkZh(r.v),
      r.p.name,
      b.loc,
      `${b.x.ms} ms`,
      specZh(r.p),
      money(r.p.price_usd_month),
    ]);

  return `# 国内连 Claude Code VPS 晚高峰实测榜（电信 / 联通 / 移动 8GB 主力机）

> Updated: ${latest} · Full interactive guide & setup walkthrough: [${SITE}/guide/china-claude-code-vps/](${SITE}/guide/china-claude-code-vps/)

## 核心结论（必读）

- **香港 / 澳门 / 中国大陆均不在 Anthropic 支持地区内**：香港机房 VPS 无法直接运行 Claude Code，只能作为 SSH 中转代理机；主力机必须部署在日本、韩国、新加坡、台湾、美国等支持地区。
- **内存门槛：4GB 官方底线，8GB 实际推荐**：Node.js、ripgrep、依赖安装、代码构建测试与无头浏览器在 4GB 下极易 OOM，日常开发建议直接选 **8GB 内存 + 40GB+ 硬盘**。
- **按宽带运营商选回国线路**：电信优先 **CN2 GIA (AS4809)**，联通优先 **AS9929**，移动优先 **CMIN2 (AS58807)**；多网络混用看标注「三网优化」且三网晚高峰丢包低的机房。

## 8GB 支持地区主力机：平时与 21:00 晚高峰实测排行

按在售优先、三网晚高峰（北京时间 21:00）平均延迟从低到高排序（数据每日自动同步自 [vps.appsail.dev](${SITE}/guide/china-claude-code-vps/)）：

${mdTable(
  ['排名', '商家', '套餐', '机房', '配置', '月价 (USD)', '平时实测', '21:00 晚高峰实测', '去程实测路由', '库存', '测试 IP'],
  mainRows,
)}

## 香港 / 澳门读者就近 8GB 主力机（香港探针实测）

香港、澳门同样不在 Anthropic 支持地区内，但国际出口直连无需 CN2 GIA，选离香港最近的台湾、新加坡、日本、韩国支持地区机房即可：

${mdTable(['商家', '套餐', '最快机房', '香港探针延迟', '配置', '月价 (USD)'], hkMains)}

## 相关指南

- 完整国内搭建教程（VPS + Tailscale + Orca + 代理机组合）：[${SITE}/guide/china-claude-code-vps/](${SITE}/guide/china-claude-code-vps/)
- 三网回国线路详解（CN2 GIA / AS9929 / CMIN2）：[${SITE}/guide/isp-lines/](${SITE}/guide/isp-lines/)
- 全部套餐实时筛选总表：[${SITE}/](${SITE}/)
`;
}

function buildGlobalClaudeMd(rows, latest) {
  const mainsInStock = rows.filter((r) => r.p.tier === '8G' && r.p.in_stock && r.p.claude === '支持');

  const cityRows = READER_CITIES.flatMap(([code, cityName]) => {
    const candidates = mainsInStock
      .map((r) => ({ r, b: geoBest(r.p, code) }))
      .filter((x) => x.b);
    const seen = new Set();
    let picked = candidates
      .filter((x) => x.b.x.ms <= NEAR_MS)
      .sort((a, b) => byPrice(a.r, b.r) || a.b.x.ms - b.b.x.ms)
      .filter((x) => !seen.has(x.r.v.id) && seen.add(x.r.v.id))
      .slice(0, 2);
    if (!picked.length && candidates.length) {
      picked = [candidates.sort((a, b) => a.b.x.ms - b.b.x.ms || byPrice(a.r, b.r))[0]];
    }
    return picked.map(({ r, b }) => [
      cityName,
      vendorLinkEn(r.v),
      r.p.name_en,
      b.loc,
      `${b.x.ms} ms`,
      specEn(r.p),
      money(r.p.price_usd_month),
    ]);
  });

  const matrixPlans = [...mainsInStock].sort(byPrice).slice(0, 12);
  const matrixRows = matrixPlans.map((r) => [
    vendorLinkEn(r.v),
    r.p.name_en,
    specEn(r.p),
    money(r.p.price_usd_month),
    ...READER_CITIES.map(([code]) => {
      const b = geoBest(r.p, code);
      return b ? `${b.x.ms}` : '—';
    }),
  ]);

  return `# Best VPS for Claude Code: 8GB Plans & 8-City Measured Latency Benchmark

> Updated: ${latest} · Full guide & setup checklist: [${SITE}/en/guide/claude-code-vps/](${SITE}/en/guide/claude-code-vps/)

*Scope: Readers outside mainland China, Hong Kong, and Macau. For China/HK/Macau evening-peak routing, see [claude-code-vps-china.md](./claude-code-vps-china.md).*

## System Requirements at a Glance

- **RAM**: **4GB official minimum**, **8GB recommended** for builds, test suites, Docker, and parallel sessions.
- **CPU & Disk**: **2+ vCPU**, **40GB+ NVMe/SSD** (add 20GB for Docker images and browser caches).
- **OS & Hardening**: Ubuntu 22.04/24.04 LTS or Debian 12/13, non-root user, SSH keys only, \`tmux\` for persistent 24/7 sessions, plus Tailscale or Docker isolation.
- **Region**: Must sit in an Anthropic-supported country/region (US, Europe, Japan, South Korea, Singapore, Taiwan, Australia, Brazil, etc.; mainland China, Hong Kong, and Macau are not supported).

## Top In-Stock 8GB Picks by City (<= ${NEAR_MS} ms where available)

${mdTable(
  ['Your Region', 'Vendor', 'Plan', 'Closest Data Centre', 'Measured Ping', 'Specs', 'Monthly (USD)'],
  cityRows,
)}

## 8-City Measured Latency Matrix (Cheapest In-Stock 8GB Plans, ms)

${mdTable(
  ['Vendor', 'Plan', 'Specs', 'Monthly (USD)', 'LA', 'NY', 'SP', 'LON', 'FRA', 'TYO', 'TPE', 'SYD'],
  matrixRows,
)}

## Related Guides on vps.appsail.dev

- Full English Claude Code VPS Guide: [${SITE}/en/guide/claude-code-vps/](${SITE}/en/guide/claude-code-vps/)
- 8GB VPS for AI Agents (OpenClaw, CrewAI, LangChain, n8n): [${SITE}/en/guide/ai-agent/](${SITE}/en/guide/ai-agent/)
- Live Filterable Plan Table: [${SITE}/en/](${SITE}/en/)
`;
}

function buildCn2GiaMd(rows, latest) {
  const gia = rows
    .filter((r) => r.p.lines.includes('CN2 GIA'))
    .sort((a, b) => (a.p.in_stock === b.p.in_stock ? 0 : a.p.in_stock ? -1 : 1) || pingKey(a.p) - pingKey(b.p) || byPrice(a, b));

  const giaRows = gia.map((r) => [
    vendorLinkZh(r.v),
    r.p.name,
    r.p.location,
    linesLabel(r.p, 'zh'),
    specZh(r.p),
    money(r.p.price_usd_month),
    formatChinaPing(r.p.cn_ping, 'zh'),
    formatChinaPing(r.p.cn_peak, 'zh'),
    formatRoute(r.p.cn_route, 'zh'),
    stockLabel(r.p, 'zh'),
    r.p.test_ip || '—',
  ]);

  const otherOpt = rows
    .filter((r) => !r.p.lines.includes('CN2 GIA') && (r.p.lines.includes('9929') || r.p.lines.includes('CMIN2')))
    .sort((a, b) => (a.p.in_stock === b.p.in_stock ? 0 : a.p.in_stock ? -1 : 1) || pingKey(a.p) - pingKey(b.p) || byPrice(a, b));

  const otherRows = otherOpt.map((r) => [
    vendorLinkZh(r.v),
    r.p.name,
    r.p.location,
    linesLabel(r.p, 'zh'),
    specZh(r.p),
    money(r.p.price_usd_month),
    formatChinaPing(r.p.cn_ping, 'zh'),
    formatChinaPing(r.p.cn_peak, 'zh'),
    formatRoute(r.p.cn_route, 'zh'),
    stockLabel(r.p, 'zh'),
  ]);

  return `# CN2 GIA / AS9929 / CMIN2 China-Optimized VPS Evening-Peak Benchmark（三网直连晚高峰实测）

> Updated: ${latest} · Canonical guides: [ZH (/guide/cn2-gia-vps/)](${SITE}/guide/cn2-gia-vps/) · [EN (/en/guide/cn2-gia-vps/)](${SITE}/en/guide/cn2-gia-vps/)

## Quick Carrier Reference（三网速选与真假 CN2 GIA 辨别）

| Carrier / 运营商 | Premium Route (ASN) | Ordinary Backbone | Verification Note / 验证要点 |
| --- | --- | --- | --- |
| China Telecom / 电信 | **CN2 GIA (AS4809)** | CN2 GT, 163 (AS4134) | True bidirectional CN2 GIA crosses \`59.43.*.*\` both outbound and return, avoiding \`202.97.*.*\` |
| China Unicom / 联通 | **AS9929 (CUII)** | AS4837 | Prefer AS9929 or 3-carrier optimized plans; pure Telecom-only GIA may route Unicom over 4837 |
| China Mobile / 移动 | **CMIN2 (AS58807)** | CMI (AS58453) / CMNET | Prefer CMIN2 or 3-carrier optimized plans for peak stability |

## Tracked CN2 GIA Plans (Daily & 21:00 CST Peak Ping)

In-stock plans listed first, followed by tracked sold-out references (e.g. DMIT LAX/TYO, HostDare CSSD0) with their real measured latencies:

${mdTable(
  ['Vendor / 商家', 'Plan / 套餐', 'Location', 'Route', 'Specs', 'Monthly (USD)', 'Daily Ping', '21:00 CST Peak', 'Outbound Trace', 'Stock', 'Test IP'],
  giaRows,
)}

## Tracked AS9929 (Unicom) & CMIN2 (Mobile) Plans

${mdTable(
  ['Vendor / 商家', 'Plan / 套餐', 'Location', 'Route', 'Specs', 'Monthly (USD)', 'Daily Ping', '21:00 CST Peak', 'Outbound Trace', 'Stock'],
  otherRows,
)}

## Canonical Guides

- CN2 GIA 晚高峰实测与 59.43 辨别指南（中文）：[${SITE}/guide/cn2-gia-vps/](${SITE}/guide/cn2-gia-vps/)
- Best China-Optimized CN2 GIA VPS (English): [${SITE}/en/guide/cn2-gia-vps/](${SITE}/en/guide/cn2-gia-vps/)
- 最便宜的三网优化 VPS 实测入门榜：[${SITE}/guide/cheap-cn-vps/](${SITE}/guide/cheap-cn-vps/)
- 电信 / 联通 / 移动按运营商选线路：[${SITE}/guide/isp-lines/](${SITE}/guide/isp-lines/)
`;
}

function buildRegionChinaMd({ title, subtitle, guidePath, guidePathEn, region, note, rows, latest }) {
  const list = rows
    .filter((r) => r.p.regions.length === 1 && r.p.regions[0] === region)
    .sort((a, b) => (a.p.in_stock === b.p.in_stock ? 0 : a.p.in_stock ? -1 : 1) || pingKey(a.p) - pingKey(b.p) || byPrice(a, b));

  const tableRows = list.map((r) => [
    vendorLinkZh(r.v),
    r.p.name,
    r.p.location,
    linesLabel(r.p, 'zh'),
    specZh(r.p),
    `${r.p.port} / ${r.p.traffic}`,
    money(r.p.price_usd_month),
    formatChinaPing(r.p.cn_ping, 'zh'),
    formatChinaPing(r.p.cn_peak, 'zh'),
    formatRoute(r.p.cn_route, 'zh'),
    stockLabel(r.p, 'zh'),
    r.p.test_ip || '—',
  ]);

  const guideLinksHeader = guidePathEn
    ? `[ZH (${guidePath})](${SITE}${guidePath}) · [EN (${guidePathEn})](${SITE}${guidePathEn})`
    : `[${SITE}${guidePath}](${SITE}${guidePath})`;

  return `# ${title}

> Updated: ${latest} · Canonical guides on vps.appsail.dev: ${guideLinksHeader}

${subtitle}

${note}

${mdTable(
  ['Vendor / 商家', 'Plan / 套餐', 'Location', 'Route', 'Specs', 'Port / Traffic', 'Monthly (USD)', 'Daily Ping', '21:00 CST Peak', 'Outbound Trace', 'Stock', 'Test IP'],
  tableRows,
)}

## More Benchmarks & Interactive Filters

- Full guide (ZH): [${SITE}${guidePath}](${SITE}${guidePath})${guidePathEn ? `\n- Full guide (EN): [${SITE}${guidePathEn}](${SITE}${guidePathEn})` : ''}
- All regions & live filters: [${SITE}/](${SITE}/) · English: [${SITE}/en/](${SITE}/en/)
`;
}

function buildUsWestChinaMd(rows, latest) {
  const isUsWest = (p) =>
    p.regions.includes('美国') &&
    (/洛杉矶|美西|硅谷|圣何塞|凤凰城|西雅图/i.test(p.location || '') || p.regions.length === 1);
  const optLines = new Set(['CN2 GIA', 'CN2 GT', 'CN2', '9929', '4837', 'CMIN2', 'CMI']);
  const optimized = rows
    .filter((r) => isUsWest(r.p) && (r.p.lines.some((l) => optLines.has(l)) || r.p.tri_network))
    .sort((a, b) => (a.p.in_stock === b.p.in_stock ? 0 : a.p.in_stock ? -1 : 1) || pingKey(a.p) - pingKey(b.p) || byPrice(a, b));

  const optRows = optimized.map((r) => [
    vendorLinkZh(r.v),
    r.p.name,
    r.p.location,
    linesLabel(r.p, 'zh'),
    specZh(r.p),
    `${r.p.port} / ${r.p.traffic}`,
    money(r.p.price_usd_month),
    formatChinaPing(r.p.cn_ping, 'zh'),
    formatChinaPing(r.p.cn_peak, 'zh'),
    formatRoute(r.p.cn_route, 'zh'),
    stockLabel(r.p, 'zh'),
    r.p.test_ip || '—',
  ]);

  const budget8g = rows
    .filter((r) => r.p.tier === '8G' && r.p.in_stock && r.p.regions.includes('美国') && !r.p.lines.some((l) => optLines.has(l)))
    .sort(byPrice)
    .slice(0, 6)
    .map((r) => [
      vendorLinkZh(r.v),
      r.p.name,
      r.p.location,
      specZh(r.p),
      money(r.p.price_usd_month),
      formatChinaPing(r.p.cn_ping, 'zh'),
      formatChinaPing(r.p.cn_peak, 'zh'),
      geoSummary(r.p, ['LAX', 'NYC']),
    ]);

  return `# US West Coast China-Optimized VPS Evening-Peak Benchmark（美西优化线路晚高峰实测）

> Updated: ${latest} · Canonical guide: [${SITE}/guide/us-cn2-vps/](${SITE}/guide/us-cn2-vps/) · Related: [CN2 GIA Guide (ZH)](${SITE}/guide/cn2-gia-vps/) · [CN2 GIA Guide (EN)](${SITE}/en/guide/cn2-gia-vps/)

US West Coast data centres (Los Angeles, San Jose / Silicon Valley) sit around **150–180 ms** from mainland China by physical distance, but China-optimized routes (**CN2 GIA**, **AS9929**, **CMIN2**) keep evening-peak packet loss near zero while offering much higher bandwidth and RAM-per-dollar than Asia nodes—and full Anthropic/Claude region support.

## US West China-Optimized Plans (CN2 GIA / AS9929 / CMIN2 / CN2 / 4837)

${mdTable(
  ['Vendor / 商家', 'Plan / 套餐', 'Location', 'Route', 'Specs', 'Port / Traffic', 'Monthly (USD)', 'Daily Ping', '21:00 CST Peak', 'Outbound Trace', 'Stock', 'Test IP'],
  optRows,
)}

## Standard-Route US 8GB Reference (Budget Main Servers / Pair with US West Relay)

${mdTable(
  ['Vendor / 商家', 'Plan / 套餐', 'Location', 'Specs', 'Monthly (USD)', 'China Daily Ping', 'China 21:00 Peak', 'US Probe Ping'],
  budget8g,
)}

## Canonical Guides

- 晚高峰不丢包的美国 VPS 推荐（美西 CN2 GIA / 9929 / CMIN2 实测）：[${SITE}/guide/us-cn2-vps/](${SITE}/guide/us-cn2-vps/)
- 最便宜的三网优化 VPS 推荐：[${SITE}/guide/cheap-cn-vps/](${SITE}/guide/cheap-cn-vps/)
- 国内连 Claude Code VPS 推荐：[${SITE}/guide/china-claude-code-vps/](${SITE}/guide/china-claude-code-vps/)
`;
}

function buildAiAgent8gbMd(rows, latest) {
  const mains = rows
    .filter((r) => r.p.in_stock && r.p.claude === '支持' && r.p.ram_gb >= 8)
    .sort(byPrice);

  const mainRows = mains.slice(0, 15).map((r) => [
    vendorLinkEn(r.v),
    r.p.name_en,
    specEn(r.p),
    r.p.location_en,
    money(r.p.price_usd_month),
    r.p.monthly_billing ? 'Monthly available' : 'Annual/prepaid',
    r.p.renew_same_price ? 'Same on renewal' : 'Check renewal',
    r.p.traffic_en,
    geoSummary(r.p, ['LAX', 'NYC', 'FRA', 'TYO', 'SYD']),
  ]);

  const bots = rows
    .filter((r) => r.p.in_stock && r.p.claude === '支持' && r.p.ram_gb >= 1 && r.p.ram_gb <= 2)
    .sort(byPrice)
    .slice(0, 10)
    .map((r) => [
      vendorLinkEn(r.v),
      r.p.name_en,
      specEn(r.p),
      r.p.location_en,
      money(r.p.price_usd_month),
      r.p.traffic_en,
    ]);

  return `# Best 8GB+ RAM VPS for AI Agents: Always-On Pricing & Latency Benchmark

> Updated: ${latest} · Full English guide: [${SITE}/en/guide/ai-agent/](${SITE}/en/guide/ai-agent/)

## Why 8GB RAM Is the Sweet Spot for Always-On AI Agents

- **Real agent workloads exceed 4GB quickly**: Claude Code, OpenClaw, CrewAI, LangChain, n8n, and Dify do not just forward API calls—they run Node.js/Python toolchains, builds, Docker containers (Postgres/Redis/vector DBs), and Playwright/Chromium headless browsers (hundreds of MB per tab).
- **No GPU required for API-backed agents**: Model inference runs on Anthropic/OpenAI cloud APIs; a standard CPU VPS with **8GB RAM + 40GB+ NVMe/SSD** is far faster and cheaper than trying to run 7B+ weights on CPU.
- **Supported regions**: API requests originate from the VPS, so choose an Anthropic-supported data centre (US, EU, Japan, South Korea, Singapore, Taiwan, Australia, Brazil).

## In-Stock 8GB+ Plans in Claude-Supported Regions (Sorted by Effective Monthly USD Price)

${mdTable(
  ['Vendor', 'Plan', 'Specs (vCPU / RAM / Disk)', 'Data Centre', 'Monthly (USD)', 'Billing', 'Renewal', 'Traffic', 'Global Probe Ping'],
  mainRows,
)}

## Lightweight 1–2GB Plans (Chatbots, Webhook Relays & MCP Servers)

API-relay Telegram/Discord/Slack bots and lightweight MCP servers idle at tens of MB and run comfortably on 1–2GB plans:

${mdTable(['Vendor', 'Plan', 'Specs', 'Data Centre', 'Monthly (USD)', 'Traffic'], bots)}

## Related Guides on vps.appsail.dev

- Full AI Agent 8GB VPS Guide: [${SITE}/en/guide/ai-agent/](${SITE}/en/guide/ai-agent/)
- Best VPS for Claude Code (8-City Latency): [${SITE}/en/guide/claude-code-vps/](${SITE}/en/guide/claude-code-vps/)
- Hetzner Alternatives Guide: [${SITE}/en/guide/hetzner-alternative/](${SITE}/en/guide/hetzner-alternative/)
`;
}

function buildReadme(vendors, rows, latest) {
  const inStock8g = rows.filter((r) => r.p.in_stock && r.p.claude === '支持' && r.p.ram_gb >= 8);
  const globalTop = [...inStock8g].sort(byPrice).slice(0, 5).map((r) => [
    vendorLinkEn(r.v),
    r.p.name_en,
    specEn(r.p),
    money(r.p.price_usd_month),
    geoSummary(r.p, ['LAX', 'NYC', 'FRA', 'TYO']),
  ]);

  const chinaPeakTop = rows
    .filter((r) => r.p.tier === '8G' && r.p.in_stock && r.p.claude === '支持' && r.p.regions.length === 1 && peakScore(r.p) !== null)
    .sort((a, b) => peakScore(a.p) - peakScore(b.p) || byPrice(a, b))
    .slice(0, 5)
    .map((r) => [
      vendorLinkZh(r.v),
      r.p.name,
      r.p.location,
      money(r.p.price_usd_month),
      formatChinaPing(r.p.cn_peak, 'zh'),
      formatRoute(r.p.cn_route, 'zh'),
    ]);

  return `# VPS Latency & Pricing Benchmark（每日实测 VPS 延迟与价格基准）

> **Last updated**: ${latest} · **Tracked**: ${vendors.length} vendors, ${rows.length} plans · **Live site**: [https://vps.appsail.dev](${SITE}/) ([English](${SITE}/en/))

Open, daily-updated VPS latency, routing, and hand-verified pricing benchmarks for **Claude Code**, **always-on AI agents**, **CN2 GIA / AS9929 / CMIN2 China-optimized routes**, and **Asia-Pacific / US West servers**.

Automatically synced every day via GitHub Actions from public JSON endpoints on [vps.appsail.dev](${SITE}/) — no affiliate links, no invented estimates, and full raw snapshot in [\`data/latest.json\`](./data/latest.json).

---

## Benchmark Index（场景榜单索引）

| Scenario / 场景 | Language | File | Canonical Guide on vps.appsail.dev |
| --- | --- | --- | --- |
| 国内连 Claude Code 8GB 晚高峰实测榜 | ZH | [\`benchmarks/claude-code-vps-china.md\`](./benchmarks/claude-code-vps-china.md) | [/guide/china-claude-code-vps/](${SITE}/guide/china-claude-code-vps/) |
| Best VPS for Claude Code (Global 8-City Ping) | EN | [\`benchmarks/claude-code-vps-global.md\`](./benchmarks/claude-code-vps-global.md) | [/en/guide/claude-code-vps/](${SITE}/en/guide/claude-code-vps/) |
| CN2 GIA / AS9929 / CMIN2 晚高峰三网实测 | ZH + EN | [\`benchmarks/cn2-gia-vps.md\`](./benchmarks/cn2-gia-vps.md) | [ZH (/guide/cn2-gia-vps/)](${SITE}/guide/cn2-gia-vps/) · [EN (/en/guide/cn2-gia-vps/)](${SITE}/en/guide/cn2-gia-vps/) |
| Japan VPS Low-Latency to China Benchmark | ZH + EN | [\`benchmarks/japan-vps.md\`](./benchmarks/japan-vps.md) | [ZH (/guide/japan-vps/)](${SITE}/guide/japan-vps/) · [EN (/en/guide/japan-vps/)](${SITE}/en/guide/japan-vps/) |
| Hong Kong VPS China-Direct Benchmark | ZH + EN | [\`benchmarks/hongkong-vps.md\`](./benchmarks/hongkong-vps.md) | [ZH (/guide/hongkong-vps/)](${SITE}/guide/hongkong-vps/) · [EN (/en/guide/hongkong-vps/)](${SITE}/en/guide/hongkong-vps/) |
| US West Coast China-Optimized Benchmark | ZH + EN | [\`benchmarks/us-west-china-vps.md\`](./benchmarks/us-west-china-vps.md) | [/guide/us-cn2-vps/](${SITE}/guide/us-cn2-vps/) |
| Best 8GB+ RAM VPS for AI Agents (24/7) | EN | [\`benchmarks/ai-agent-8gb-vps.md\`](./benchmarks/ai-agent-8gb-vps.md) | [/en/guide/ai-agent/](${SITE}/en/guide/ai-agent/) |
| Machine-readable daily snapshot (JSON) | JSON | [\`data/latest.json\`](./data/latest.json) | [/data/vendors.json](${SITE}/data/vendors.json) |

### Related Guides on vps.appsail.dev（更多专题指南）

- **最便宜的三网优化 VPS 推荐 (ZH)**: [${SITE}/guide/cheap-cn-vps/](${SITE}/guide/cheap-cn-vps/)
- **Best Cheap VPS with Alipay Payment (EN)**: [${SITE}/en/guide/vps-with-alipay/](${SITE}/en/guide/vps-with-alipay/)
- **Serving Mainland China: Hong Kong & Japan VPS (EN)**: [${SITE}/en/guide/hk-japan-vps-china/](${SITE}/en/guide/hk-japan-vps-china/)
- **电信 / 联通 / 移动按运营商选回国线路 (ZH)**: [${SITE}/guide/isp-lines/](${SITE}/guide/isp-lines/)

---

## Top Picks Snapshot（核心速览）

### Global 8GB+ Plans for Claude Code & AI Agents (Cheapest In-Stock, Claude-Supported)

${mdTable(['Vendor', 'Plan', 'Specs', 'Monthly (USD)', 'Measured Global Ping'], globalTop)}

### China Evening-Peak 8GB Direct Mains（国内 21:00 晚高峰 8GB 支持地区直连前 5）

${mdTable(['商家', '套餐', '机房', '月价 (USD)', '21:00 晚高峰实测', '去程实测路由'], chinaPeakTop)}

---

## Measurement Methodology（测速与核价方法）

- **China Daily & Evening-Peak Ping**: Measured using public **Globalping** and **RIPE Atlas** probes on China Telecom (电信), China Unicom (联通), and China Mobile (移动) — up to 12 probes per carrier at 05:00 CST (daily baseline) and again at **21:00 CST (evening peak)**. Carriers with >= 20% packet loss are flagged and excluded from reachable latency rankings.
- **Global 8-City Ping**: Measured across Globalping probes in **Los Angeles, New York, São Paulo, London, Frankfurt, Tokyo, Taipei, and Sydney** (plus Hong Kong for HK/Macau readers).
- **Weekly Outbound Traceroute**: Weekly \`mtr\` traces from China Telecom, Unicom, and Mobile backbones identify outbound networks (CN2 vs 163, AS9929 vs AS4837, CMIN2 vs CMI/CMNET). Note: return paths can only be verified from inside the VPS.
- **Hand-Verified Pricing & Daily Stock Checks**: Prices are verified by hand against vendor order pages (yearly plans converted to monthly USD by dividing by 12); stock and FX rates are checked daily at 09:00 CST.

## License & Data Attribution

- Code & generation scripts: [MIT License](./LICENSE).
- Benchmark dataset (\`data/latest.json\` and \`benchmarks/*.md\`): available under **CC-BY-4.0** with attribution to **[VPS Picks (vps.appsail.dev)](${SITE}/)**.
`;
}

async function main() {
  const [zhVendors, enVendors] = await Promise.all([fetchJson(ZH_DATA_URL), fetchJson(EN_DATA_URL)]);
  const vendors = mergeCatalog(zhVendors, enVendors);
  const rows = flatten(vendors);
  const latest = rows.map((r) => r.p.verified_date).filter(Boolean).sort().pop() || new Date().toISOString().slice(0, 10);

  const snapshot = {
    source: `${SITE}/data/vendors.json`,
    source_en: `${SITE}/en/data/vendors.json`,
    latest_verified_date: latest,
    vendor_count: vendors.length,
    plan_count: rows.length,
    methodology: {
      china_daily_ping: 'Globalping + RIPE Atlas probes on China Telecom, Unicom, Mobile (05:00 CST)',
      china_evening_peak_ping: 'Same three-carrier China probes at 21:00 CST',
      china_outbound_route: 'Weekly Globalping mtr outbound trace per carrier',
      global_ping_cities: READER_CITIES.map(([code, name]) => ({ code, name })),
      pricing: 'Hand-verified USD monthly equivalent (yearly divided by 12); stock checked daily',
    },
    vendors,
  };

  fs.mkdirSync(path.join(ROOT, 'data'), { recursive: true });
  fs.mkdirSync(path.join(ROOT, 'benchmarks'), { recursive: true });

  fs.writeFileSync(path.join(ROOT, 'data/latest.json'), `${JSON.stringify(snapshot, null, 2)}\n`);
  fs.writeFileSync(path.join(ROOT, 'README.md'), buildReadme(vendors, rows, latest));

  const files = {
    'benchmarks/claude-code-vps-china.md': buildChinaClaudeMd(rows, latest),
    'benchmarks/claude-code-vps-global.md': buildGlobalClaudeMd(rows, latest),
    'benchmarks/cn2-gia-vps.md': buildCn2GiaMd(rows, latest),
    'benchmarks/japan-vps.md': buildRegionChinaMd({
      title: 'Japan VPS Low-Latency to China Daily & Evening-Peak Benchmark（日本 VPS 回国延迟实测）',
      subtitle: 'Tokyo and Osaka VPS plans measured from China Telecom, Unicom, and Mobile probes (daily baseline + 21:00 CST evening peak).',
      guidePath: '/guide/japan-vps/',
      guidePathEn: '/en/guide/japan-vps/',
      region: '日本',
      note: '> **Key notes**: Japan is inside Anthropic’s supported regions (suitable for running Claude Code & AI agents directly). Standard BGP routes are fast during the day (~55–90 ms) but can experience evening-peak packet loss; CN2 GIA / CMIN2 routes stay much steadier at 21:00 CST.',
      rows,
      latest,
    }),
    'benchmarks/hongkong-vps.md': buildRegionChinaMd({
      title: 'Hong Kong VPS China-Direct Daily & Evening-Peak Benchmark（香港 VPS 回国优化延迟实测）',
      subtitle: 'Hong Kong VPS plans ranked by China three-carrier daily and 21:00 CST evening-peak ping.',
      guidePath: '/guide/hongkong-vps/',
      guidePathEn: '/en/guide/hongkong-vps/',
      region: '中国香港',
      note: '> **Key notes**: Hong Kong offers the lowest latency to mainland China (~30–45 ms on China-optimized CN2 GIA / 3-carrier direct routes), ideal for mainland-facing sites and SSH relays. **Hong Kong is NOT in Anthropic’s supported regions** and cannot host Claude Code directly.',
      rows,
      latest,
    }),
    'benchmarks/us-west-china-vps.md': buildUsWestChinaMd(rows, latest),
    'benchmarks/ai-agent-8gb-vps.md': buildAiAgent8gbMd(rows, latest),
  };

  for (const [rel, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(ROOT, rel), content);
  }

  // Self-check: ensure zero undefined/NaN and zero /go/ affiliate links leaked into public benchmark Markdown.
  for (const rel of ['README.md', ...Object.keys(files)]) {
    const text = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    if (/\b(?:undefined|NaN)\b/.test(text)) throw new Error(`${rel} contains undefined or NaN`);
    if (/\/go\/|aff\.php|\?aff=|affiliate_link/i.test(text)) throw new Error(`${rel} contains an affiliate URL`);
  }
  const rawJson = fs.readFileSync(path.join(ROOT, 'data/latest.json'), 'utf8');
  if (/affiliate_link|buy_url|panel_names|commission/i.test(rawJson)) {
    throw new Error('data/latest.json leaked commercial/internal fields');
  }

  console.log(`Generated data/latest.json, README.md, and ${Object.keys(files).length} benchmark files (${vendors.length} vendors, ${rows.length} plans, latest ${latest}).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
