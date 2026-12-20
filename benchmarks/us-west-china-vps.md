# US West Coast China-Optimized VPS Evening-Peak Benchmark（美西优化线路晚高峰实测）

> Updated: 2026-12-20 · Canonical guide: [https://vps.appsail.dev/guide/us-cn2-vps/](https://vps.appsail.dev/guide/us-cn2-vps/) · Related: [CN2 GIA Guide (ZH)](https://vps.appsail.dev/guide/cn2-gia-vps/) · [CN2 GIA Guide (EN)](https://vps.appsail.dev/en/guide/cn2-gia-vps/)

US West Coast data centres (Los Angeles, San Jose / Silicon Valley) sit around **150–180 ms** from mainland China by physical distance, but China-optimized routes (**CN2 GIA**, **AS9929**, **CMIN2**) keep evening-peak packet loss near zero while offering much higher bandwidth and RAM-per-dollar than Asia nodes—and full Anthropic/Claude region support.

## US West China-Optimized Plans (CN2 GIA / AS9929 / CMIN2 / CN2 / 4837)

| Vendor / 商家 | Plan / 套餐 | Location | Route | Specs | Port / Traffic | Monthly (USD) | Daily Ping | 21:00 CST Peak | Outbound Trace | Stock | Test IP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | ECOMMERCE SLA 洛杉矶 160G | 洛杉矶 | CN2 GIA, CMIN2（三网优化） | 6 核 / 8G / 160GB NVMe | 5Gbps / 5TB | $91.67 | 电信 150 · 联通 160 · 移动 152 ms | 电信 156 · 联通 162 · 移动 159 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 104.194.81.92 |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | CN2 GIA ECOMMERCE 160G | 洛杉矶 | CN2 GIA | 6 核 / 8G / 160GB SSD | 5Gbps / 5TB | $73.33 | 电信 153 · 联通 159 · 移动 152 ms | 电信 155 · 联通 158 · 移动 159 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 199.19.111.64 |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 美国 CN2 弹性 2 核 1G | 美西（商家未写明城市） | CN2 | 2 核 / 1G / 30GB | 10Mbps / 未写明 | $4.78 | 电信 156 · 联通 175 · 移动 153 ms | 电信 153 · 联通 175 · 移动 159 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 154.201.77.197 |
| [华纳云](https://vps.appsail.dev/hncloud/) | 美国云 1C1G 5M | 洛杉矶 | CN2 GIA, 9929, CMIN2（三网优化） | 1 核 / 1G / 50GB | 5Mbps / 不限流量 | $8.35 | 电信 159 · 联通 174 · 移动 153 ms | 电信 149 · 联通 178 · 移动 157 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 177.3.37.254 |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 美国 CN2 弹性 2 核 8G | 美西（商家未写明城市） | CN2 | 2 核 / 8G / 30GB | 10Mbps / 未写明 | $15.21 | 电信 156 · 联通 175 · 移动 153 ms | 电信 153 · 联通 175 · 移动 159 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 154.201.77.197 |
| [华纳云](https://vps.appsail.dev/hncloud/) | 美国云 4C8G 5M | 洛杉矶 | CN2 GIA, 9929, CMIN2（三网优化） | 4 核 / 8G / 50GB | 5Mbps / 不限流量 | $37.45 | 电信 159 · 联通 174 · 移动 153 ms | 电信 149 · 联通 178 · 移动 157 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 177.3.37.254 |
| [TmhHost](https://vps.appsail.dev/tmhhost/) | 建站神机 US 9929 #4 | 洛杉矶 | 9929 | 2 核 / 4G / 40GB SSD | 50Mbps / 2000GB | $4.82 | 电信 172 · 联通 160 · 移动 161 ms | 电信 167（丢包 5%） · 联通 158 · 移动 155 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 154.64.225.2 |
| [Jtti](https://vps.appsail.dev/jtti/) | USA CLOUD 1C1G 月付 | 洛杉矶 | CN2 GIA（三网优化） | 1 核 / 1G / 50GB | 5Mbps / 不限流量 | $8.62 | 电信 153 · 联通 177 · 移动 164 ms | 电信 154 · 联通 183 · 移动 170（丢包 8%） ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 177.3.40.254 |
| [Jtti](https://vps.appsail.dev/jtti/) | USA CLOUD 4C8G 10M 月付 | 洛杉矶 | CN2 GIA（三网优化） | 4 核 / 8G / 50GB | 10Mbps / 不限流量 | $54.83 | 电信 153 · 联通 177 · 移动 164 ms | 电信 154 · 联通 183 · 移动 170（丢包 8%） ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 177.3.40.254 |
| [TmhHost](https://vps.appsail.dev/tmhhost/) | 美国 9929 #1 | 洛杉矶 | 9929 | 1 核 / 1G / 10GB SSD | 30Mbps / 800GB | $5.66 | 电信 179 · 联通 163 · 移动 165 ms | 电信 173（丢包 7%） · 联通 170 · 移动 156 ms | 电信 163 · 联通 9929 · 移动 CMIN2 | 有货 | 154.40.38.1 |
| [TmhHost](https://vps.appsail.dev/tmhhost/) | 美国 9929 #6 | 洛杉矶 | 9929 | 4 核 / 8G / 60GB SSD | 50Mbps / 4000GB | $25.78 | 电信 179 · 联通 163 · 移动 165 ms | 电信 173（丢包 7%） · 联通 170 · 移动 156 ms | 电信 163 · 联通 9929 · 移动 CMIN2 | 有货 | 154.40.38.1 |
| [RAKsmart](https://vps.appsail.dev/raksmart/) | 硅谷 Enterprise CN2 2 核 8G（按流量 1T） | 硅谷（圣何塞） | CN2 | 2 核 / 8G / 50GB | 1Gbps / 1TB | $18.99 | 电信 166 · 联通 176 · 移动 174（丢包 10%） ms | 电信 175 · 联通 178 · 移动 166 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 104.233.147.13 |
| [丽萨主机](https://vps.appsail.dev/lisahost/) | 4837 三网回程 双 ISP 家宽 年付特价 | 洛杉矶 | 4837 | 1 核 / 1G / 10GB NVMe | 100Mbps / 600GB | $4.96 | 电信 160 · 联通 168 · 移动 197（丢包 9%） ms | 电信 338 · 联通 354 · 移动 337 ms | 电信 163 · 联通 4837 · 移动 CMI | 有货 | 154.29.156.8 |
| [TmhHost](https://vps.appsail.dev/tmhhost/) | 美国 4837 #1 | 洛杉矶 | 4837 | 1 核 / 1G / 10GB SSD | 200Mbps / 800GB | $5.66 | 电信 172 · 联通 188 · 移动 230 ms | 电信 176（丢包 8%） · 联通 253（丢包 6%） · 移动 291（丢包 11%） ms | 电信 163 · 联通 4837 · 移动 CMI | 有货 | 154.12.37.90 |
| [TmhHost](https://vps.appsail.dev/tmhhost/) | 美国 4837 #6 | 洛杉矶 | 4837 | 4 核 / 8G / 60GB SSD | 200Mbps / 5000GB | $25.78 | 电信 172 · 联通 188 · 移动 230 ms | 电信 176（丢包 8%） · 联通 253（丢包 6%） · 移动 291（丢包 11%） ms | 电信 163 · 联通 4837 · 移动 CMI | 有货 | 154.12.37.90 |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | ECOMMERCE SLA 洛杉矶 20G | 洛杉矶 | CN2 GIA, CMIN2（三网优化） | 2 核 / 1G / 20GB NVMe | 2.5Gbps / 1TB | $20.00 | 电信 150 · 联通 160 · 移动 152 ms | 电信 156 · 联通 162 · 移动 159 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 104.194.81.92 |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | CN2 GIA ECOMMERCE 20G | 洛杉矶 | CN2 GIA | 2 核 / 1G / 20GB SSD | 2.5Gbps / 1TB | $14.17 | 电信 153 · 联通 159 · 移动 152 ms | 电信 155 · 联通 158 · 移动 159 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 199.19.111.64 |
| [DMIT](https://vps.appsail.dev/dmit/) | LAX.AS3.Pro.TINY（Premium） | 洛杉矶 | CN2 GIA | 1 核 / 2G / 20GB SSD | 1Gbps / 1000GB | $11.90 | 电信 155 · 联通 162（丢包 7%） · 移动 155 ms | 电信 155 · 联通 159 · 移动 185（丢包 13%） ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 154.17.2.12 |
| [DMIT](https://vps.appsail.dev/dmit/) | LAX.AS3.Pro.MEDIUM（Premium） | 洛杉矶 | CN2 GIA | 6 核 / 8G / 160GB SSD | 10Gbps / 15000GB | $219.90 | 电信 155 · 联通 162（丢包 7%） · 移动 155 ms | 电信 155 · 联通 159 · 移动 185（丢包 13%） ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 154.17.2.12 |
| [DMIT](https://vps.appsail.dev/dmit/) | LAX.AS3.EB.TINY（Eyeball） | 洛杉矶 | CMIN2 | 1 核 / 2G / 20GB SSD | 2Gbps / 1500GB | $11.90 | 电信 174 · 联通 159 · 移动 155 ms | 电信 164（丢包 13%） · 联通 168 · 移动 157 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 154.17.226.2 |
| [DMIT](https://vps.appsail.dev/dmit/) | LAX.AS3.EB.MEDIUM（Eyeball） | 洛杉矶 | CMIN2 | 6 核 / 8G / 160GB SSD | 10Gbps / 30000GB | $219.90 | 电信 174 · 联通 159 · 移动 155 ms | 电信 164（丢包 13%） · 联通 168 · 移动 157 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 154.17.226.2 |
| [丽萨主机](https://vps.appsail.dev/lisahost/) | CERA CN2 GIA 高防 精简版 | 洛杉矶 | CN2 GIA | 1 核 / 512M / 10GB SSD | 10Mbps / 未写明 | $5.96 | 电信 148 · 联通 168 · 移动 186（丢包 9%） ms | 电信 163 · 联通 180 · 移动 185 ms | 电信 163 · 联通 4837 · 移动 CMI | 缺货 | 172.247.109.1 |
| [丽萨主机](https://vps.appsail.dev/lisahost/) | 洛杉矶 CN2 GIA 不限流量 | 洛杉矶 | CN2 GIA（三网优化） | 8 核 / 8G / 100GB SSD | 20Mbps / 不限 | $208.54 | 电信 148 · 联通 168 · 移动 186（丢包 9%） ms | 电信 163 · 联通 180 · 移动 185 ms | 电信 163 · 联通 4837 · 移动 CMI | 缺货 | 172.247.109.1 |
| [HostDare](https://vps.appsail.dev/hostdare/) | 洛杉矶 CN2 GIA NVMe CSSD0 | 洛杉矶 | CN2 GIA, 9929, CMIN2（三网优化） | 1 核 / 768M / 10GB NVMe | 30Mbps / 250GB | $3.42 | 电信 156 · 联通 173 · 移动 182 ms | 电信 162 · 联通 188 · 移动 181 ms | 电信 163 · 联通 4837 · 移动 CMIN2 | 缺货 | 185.186.146.8 |
| [HostDare](https://vps.appsail.dev/hostdare/) | 洛杉矶 CN2 GIA NVMe CSSD4 | 洛杉矶 | CN2 GIA, 9929, CMIN2（三网优化） | 4 核 / 8G / 200GB NVMe | 100Mbps / 2500GB | $55.08 | 电信 156 · 联通 173 · 移动 182 ms | 电信 162 · 联通 188 · 移动 181 ms | 电信 163 · 联通 4837 · 移动 CMIN2 | 缺货 | 185.186.146.8 |
| [RAKsmart](https://vps.appsail.dev/raksmart/) | 硅谷 Enterprise CN2 2 核 4G 秒杀（续费同价） | 硅谷（圣何塞） | CN2 | 2 核 / 4G / 50GB | 1Gbps / 1TB | $5.99 | 电信 166 · 联通 176 · 移动 174（丢包 10%） ms | 电信 175 · 联通 178 · 移动 166 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 缺货 | 104.233.147.13 |
| [丽萨主机](https://vps.appsail.dev/lisahost/) | 9929 精品网 年付特价（非原生 IP） | 洛杉矶 | 9929 | 1 核 / 1G / 10GB SSD | 50Mbps / 200GB | $2.47 | 电信 161 · 联通 176 · 移动 184（丢包 9%） ms | 电信 228 · 联通 223（丢包 11%） · 移动 190 ms | 电信 163 · 联通 4837 · 移动 CMI | 缺货 | 192.220.28.254 |
| [TmhHost](https://vps.appsail.dev/tmhhost/) | 美国 CN2 GIA #1 | 洛杉矶 | CN2 GIA（三网优化） | 1 核 / 1G / 10GB SSD | 30Mbps / 800GB | $5.96 | 电信 187 · 联通 188 · 移动 187 ms | 电信 183 · 联通 190 · 移动 204 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 154.64.225.196 |
| [TmhHost](https://vps.appsail.dev/tmhhost/) | 美国 CN2 GIA #6 | 洛杉矶 | CN2 GIA（三网优化） | 4 核 / 8G / 60GB SSD | 50Mbps / 4000GB | $30.55 | 电信 187 · 联通 188 · 移动 187 ms | 电信 183 · 联通 190 · 移动 204 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 154.64.225.196 |

## Standard-Route US 8GB Reference (Budget Main Servers / Pair with US West Relay)

| Vendor / 商家 | Plan / 套餐 | Location | Specs | Monthly (USD) | China Daily Ping | China 21:00 Peak | US Probe Ping |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Hostinger](https://vps.appsail.dev/hostinger/) | KVM 2 | 各机房同价 | 2 核 / 8G / 100GB NVMe | $8.79 | 电信 272 · 联通 259 · 移动 183 ms | 电信 275（丢包 25%） · 联通 428（丢包 15%） · 移动 180（丢包 21%） ms | Los Angeles 13 ms · New York 9 ms |
| [RackNerd](https://vps.appsail.dev/racknerd/) | 8 GB KVM VPS Special | 各机房同价 | 7 核 / 8G / 150GB SSD | $10.00 | 电信 169 · 联通 185 · 移动 210 ms | 电信 176 · 联通 248（丢包 13%） · 移动 208（丢包 10%） ms | Los Angeles 1 ms · New York 72 ms |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | 160G KVM PROMO | 各机房同价 | 5 核 / 8G / 160GB SSD | $33.33 | 电信 156 · 联通 185 · 移动 175 ms | 电信 163（丢包 10%） · 联通 184 · 移动 225（丢包 7%） ms | Los Angeles 2 ms · New York 118 ms |
| [DigitalOcean](https://vps.appsail.dev/digitalocean/) | Basic Droplet 8GiB | 各机房同价 | 4 核 / 8G / 160GiB SSD | $48.00 | 电信 335 · 联通 342 · 移动 193 ms | 电信 330（丢包 15%） · 联通 388 · 移动 141 ms | Los Angeles 10 ms · New York 1 ms |
| [丽萨主机](https://vps.appsail.dev/lisahost/) | 芝加哥/纽约 双 ISP 家宽 不限流量 Pro | 芝加哥、纽约 | 8 核 / 8G / 120GB NVMe | $59.36 | 电信 198 · 联通 237 · 移动 256 ms | 电信 230（丢包 7%） · 联通 313（丢包 5%） · 移动 282（丢包 13%） ms | Los Angeles 64 ms · New York 2 ms |

## Canonical Guides

- 晚高峰不丢包的美国 VPS 推荐（美西 CN2 GIA / 9929 / CMIN2 实测）：[https://vps.appsail.dev/guide/us-cn2-vps/](https://vps.appsail.dev/guide/us-cn2-vps/)
- 最便宜的三网优化 VPS 推荐：[https://vps.appsail.dev/guide/cheap-cn-vps/](https://vps.appsail.dev/guide/cheap-cn-vps/)
- 国内连 Claude Code VPS 推荐：[https://vps.appsail.dev/guide/china-claude-code-vps/](https://vps.appsail.dev/guide/china-claude-code-vps/)
