# VPS Latency & Pricing Benchmark（每日实测 VPS 延迟与价格基准）

> **Last updated**: 2026-12-18 · **Tracked**: 14 vendors, 115 plans · **Live site**: [https://vps.appsail.dev](https://vps.appsail.dev/) ([English](https://vps.appsail.dev/en/))

Open, daily-updated VPS latency, routing, and hand-verified pricing benchmarks for **Claude Code**, **always-on AI agents**, **CN2 GIA / AS9929 / CMIN2 China-optimized routes**, and **Asia-Pacific / US West servers**.

Automatically synced every day via GitHub Actions from public JSON endpoints on [vps.appsail.dev](https://vps.appsail.dev/) — no affiliate links, no invented estimates, and full raw snapshot in [`data/latest.json`](./data/latest.json).

---

## Benchmark Index（场景榜单索引）

| Scenario / 场景 | Language | File | Canonical Guide on vps.appsail.dev |
| --- | --- | --- | --- |
| 国内连 Claude Code 8GB 晚高峰实测榜 | ZH | [`benchmarks/claude-code-vps-china.md`](./benchmarks/claude-code-vps-china.md) | [/guide/china-claude-code-vps/](https://vps.appsail.dev/guide/china-claude-code-vps/) |
| Best VPS for Claude Code (Global 8-City Ping) | EN | [`benchmarks/claude-code-vps-global.md`](./benchmarks/claude-code-vps-global.md) | [/en/guide/claude-code-vps/](https://vps.appsail.dev/en/guide/claude-code-vps/) |
| CN2 GIA / AS9929 / CMIN2 晚高峰三网实测 | ZH + EN | [`benchmarks/cn2-gia-vps.md`](./benchmarks/cn2-gia-vps.md) | [ZH (/guide/cn2-gia-vps/)](https://vps.appsail.dev/guide/cn2-gia-vps/) · [EN (/en/guide/cn2-gia-vps/)](https://vps.appsail.dev/en/guide/cn2-gia-vps/) |
| Japan VPS Low-Latency to China Benchmark | ZH + EN | [`benchmarks/japan-vps.md`](./benchmarks/japan-vps.md) | [ZH (/guide/japan-vps/)](https://vps.appsail.dev/guide/japan-vps/) · [EN (/en/guide/japan-vps/)](https://vps.appsail.dev/en/guide/japan-vps/) |
| Hong Kong VPS China-Direct Benchmark | ZH + EN | [`benchmarks/hongkong-vps.md`](./benchmarks/hongkong-vps.md) | [ZH (/guide/hongkong-vps/)](https://vps.appsail.dev/guide/hongkong-vps/) · [EN (/en/guide/hongkong-vps/)](https://vps.appsail.dev/en/guide/hongkong-vps/) |
| US West Coast China-Optimized Benchmark | ZH + EN | [`benchmarks/us-west-china-vps.md`](./benchmarks/us-west-china-vps.md) | [/guide/us-cn2-vps/](https://vps.appsail.dev/guide/us-cn2-vps/) |
| Best 8GB+ RAM VPS for AI Agents (24/7) | EN | [`benchmarks/ai-agent-8gb-vps.md`](./benchmarks/ai-agent-8gb-vps.md) | [/en/guide/ai-agent/](https://vps.appsail.dev/en/guide/ai-agent/) |
| Machine-readable daily snapshot (JSON) | JSON | [`data/latest.json`](./data/latest.json) | [/data/vendors.json](https://vps.appsail.dev/data/vendors.json) |

### Related Guides on vps.appsail.dev（更多专题指南）

- **最便宜的三网优化 VPS 推荐 (ZH)**: [https://vps.appsail.dev/guide/cheap-cn-vps/](https://vps.appsail.dev/guide/cheap-cn-vps/)
- **Best Cheap VPS with Alipay Payment (EN)**: [https://vps.appsail.dev/en/guide/vps-with-alipay/](https://vps.appsail.dev/en/guide/vps-with-alipay/)
- **Serving Mainland China: Hong Kong & Japan VPS (EN)**: [https://vps.appsail.dev/en/guide/hk-japan-vps-china/](https://vps.appsail.dev/en/guide/hk-japan-vps-china/)
- **电信 / 联通 / 移动按运营商选回国线路 (ZH)**: [https://vps.appsail.dev/guide/isp-lines/](https://vps.appsail.dev/guide/isp-lines/)

---

## Top Picks Snapshot（核心速览）

### Global 8GB+ Plans for Claude Code & AI Agents (Cheapest In-Stock, Claude-Supported)

| Vendor | Plan | Specs | Monthly (USD) | Measured Global Ping |
| --- | --- | --- | --- | --- |
| [Hostinger](https://vps.appsail.dev/en/hostinger/) | KVM 2 | 2 vCPU / 8GB / 100GB NVMe | $8.79 | Los Angeles 14 ms · New York 8 ms · Frankfurt 1 ms · Tokyo 73 ms |
| [RackNerd](https://vps.appsail.dev/en/racknerd/) | 8 GB KVM VPS Special | 7 vCPU / 8GB / 150GB SSD | $10.00 | Los Angeles 1 ms · New York 72 ms · Frankfurt 152 ms · Tokyo 118 ms |
| [HostKvm](https://vps.appsail.dev/en/hostkvm/) | Japan Japan-Gold (overseas IP, Tokyo) | 4 vCPU / 8GB / 80GB | $15.00 | Los Angeles 112 ms · New York 161 ms · Frankfurt 253 ms · Tokyo 2 ms |
| [HostKvm](https://vps.appsail.dev/en/hostkvm/) | South Korea KR-Gold (overseas IP, includes mainland optimisation) | 4 vCPU / 8GB / 80GB | $15.00 | Los Angeles 183 ms · New York 211 ms · Frankfurt 248 ms · Tokyo 34 ms |
| [Lcayun](https://vps.appsail.dev/en/lcayun/) | US CN2 Elastic 2 vCPU 8G | 2 vCPU / 8GB / 30GB | $15.21 | Los Angeles 21 ms · New York 186 ms · Frankfurt 137 ms · Tokyo 104 ms |

### China Evening-Peak 8GB Direct Mains（国内 21:00 晚高峰 8GB 支持地区直连前 5）

| 商家 | 套餐 | 机房 | 月价 (USD) | 21:00 晚高峰实测 | 去程实测路由 |
| --- | --- | --- | --- | --- | --- |
| [V.PS](https://vps.appsail.dev/vpshosting/) | NRT EPYC Flow Gen 2（Performance，CTGNet） | 东京 | $128.51 | 电信 66 · 联通 52（丢包 9%） · 移动 62 ms | 电信 CN2 · 联通 4837 · 移动 CMNET |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 日本 BGP 弹性 2 核 8G | 日本 | $16.27 | 电信 56 · 联通 56 · 移动 75（丢包 7%） ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 |
| [华纳云](https://vps.appsail.dev/hncloud/) | 新加坡云 4C8G 5M | 新加坡 | $51.64 | 电信 66 · 联通 70 · 移动 71 ms | 电信 CN2 · 联通 4837 · 移动 CMI |
| [Jtti](https://vps.appsail.dev/jtti/) | SG CLOUD 4C8G 月付 | 新加坡 | $53.32 | 电信 68（丢包 5%） · 联通 74 · 移动 69（丢包 17%） ms | 电信 CN2 · 联通 4837 · 移动 CMI |
| [V.PS](https://vps.appsail.dev/vpshosting/) | SIN EPYC Enterprise（Performance，CTGNet） | 新加坡 | $257.07 | 电信 66 · 联通 74（丢包 9%） · 移动 72 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 |

---

## Measurement Methodology（测速与核价方法）

- **China Daily & Evening-Peak Ping**: Measured using public **Globalping** and **RIPE Atlas** probes on China Telecom (电信), China Unicom (联通), and China Mobile (移动) — up to 12 probes per carrier at 05:00 CST (daily baseline) and again at **21:00 CST (evening peak)**. Carriers with >= 20% packet loss are flagged and excluded from reachable latency rankings.
- **Global 8-City Ping**: Measured across Globalping probes in **Los Angeles, New York, São Paulo, London, Frankfurt, Tokyo, Taipei, and Sydney** (plus Hong Kong for HK/Macau readers).
- **Weekly Outbound Traceroute**: Weekly `mtr` traces from China Telecom, Unicom, and Mobile backbones identify outbound networks (CN2 vs 163, AS9929 vs AS4837, CMIN2 vs CMI/CMNET). Note: return paths can only be verified from inside the VPS.
- **Hand-Verified Pricing & Daily Stock Checks**: Prices are verified by hand against vendor order pages (yearly plans converted to monthly USD by dividing by 12); stock and FX rates are checked daily at 09:00 CST.

## License & Data Attribution

- Code & generation scripts: [MIT License](./LICENSE).
- Benchmark dataset (`data/latest.json` and `benchmarks/*.md`): available under **CC-BY-4.0** with attribution to **[VPS Picks (vps.appsail.dev)](https://vps.appsail.dev/)**.
