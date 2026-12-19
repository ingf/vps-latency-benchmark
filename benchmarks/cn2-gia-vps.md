# CN2 GIA / AS9929 / CMIN2 China-Optimized VPS Evening-Peak Benchmark（三网直连晚高峰实测）

> Updated: 2026-12-19 · Canonical guides: [ZH (/guide/cn2-gia-vps/)](https://vps.appsail.dev/guide/cn2-gia-vps/) · [EN (/en/guide/cn2-gia-vps/)](https://vps.appsail.dev/en/guide/cn2-gia-vps/)

## Quick Carrier Reference（三网速选与真假 CN2 GIA 辨别）

| Carrier / 运营商 | Premium Route (ASN) | Ordinary Backbone | Verification Note / 验证要点 |
| --- | --- | --- | --- |
| China Telecom / 电信 | **CN2 GIA (AS4809)** | CN2 GT, 163 (AS4134) | True bidirectional CN2 GIA crosses `59.43.*.*` both outbound and return, avoiding `202.97.*.*` |
| China Unicom / 联通 | **AS9929 (CUII)** | AS4837 | Prefer AS9929 or 3-carrier optimized plans; pure Telecom-only GIA may route Unicom over 4837 |
| China Mobile / 移动 | **CMIN2 (AS58807)** | CMI (AS58453) / CMNET | Prefer CMIN2 or 3-carrier optimized plans for peak stability |

## Tracked CN2 GIA Plans (Daily & 21:00 CST Peak Ping)

In-stock plans listed first, followed by tracked sold-out references (e.g. DMIT LAX/TYO, HostDare CSSD0) with their real measured latencies:

| Vendor / 商家 | Plan / 套餐 | Location | Route | Specs | Monthly (USD) | Daily Ping | 21:00 CST Peak | Outbound Trace | Stock | Test IP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Jtti](https://vps.appsail.dev/jtti/) | HK CLOUD 1C1G 月付 | 中国香港 | CN2 GIA（三网优化） | 1 核 / 1G / 50GB | $9.97 | 电信 35 · 联通 36 · 移动 35 ms | 电信 39 · 联通 43 · 移动 31 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 177.4.8.254 |
| [Jtti](https://vps.appsail.dev/jtti/) | HK CLOUD 4C8G 月付 | 中国香港 | CN2 GIA（三网优化） | 4 核 / 8G / 50GB | $52.56 | 电信 35 · 联通 36 · 移动 35 ms | 电信 39 · 联通 43 · 移动 31 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 177.4.8.254 |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 中国香港 CN2 GIA 弹性最低配 | 中国香港 | CN2 GIA | 1 核 / 1G / 30GB | $4.35 | 电信 38 · 联通 34 · 移动 41 ms | 电信 39 · 联通 43 · 移动 37 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 1.32.228.113 |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 中国香港 CN2 GIA 弹性 2 核 8G | 中国香港 | CN2 GIA | 2 核 / 8G / 30GB | $16.27 | 电信 38 · 联通 34 · 移动 41 ms | 电信 39 · 联通 43 · 移动 37 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 1.32.228.113 |
| [DMIT](https://vps.appsail.dev/dmit/) | HKG.AS3.Pro.TINY（Premium） | 中国香港 | CN2 GIA | 1 核 / 1G / 20GB SSD | $39.90 | 电信 39 · 联通 39 · 移动 49 ms | 电信 40 · 联通 49（丢包 5%） · 移动 52（丢包 5%） ms | 电信 CN2 · 联通 4837 · 移动 CMI | 有货 | 103.117.100.20 |
| [DMIT](https://vps.appsail.dev/dmit/) | HKG.AS3.Pro.MEDIUM（Premium） | 中国香港 | CN2 GIA | 4 核 / 8G / 160GB SSD | $239.90 | 电信 39 · 联通 39 · 移动 49 ms | 电信 40 · 联通 49（丢包 5%） · 移动 52（丢包 5%） ms | 电信 CN2 · 联通 4837 · 移动 CMI | 有货 | 103.117.100.20 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | NRT EPYC Flash Gen 2（Performance，CTGNet） | 东京 | CN2 GIA, CMIN2（三网优化） | 2 核 / 4G / 30GB NVMe | $64.10 | 电信 57 · 联通 52 · 移动 56 ms | 电信 66 · 联通 52（丢包 9%） · 移动 62 ms | 电信 CN2 · 联通 4837 · 移动 CMNET | 有货 | 45.94.40.13 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | NRT EPYC Flow Gen 2（Performance，CTGNet） | 东京 | CN2 GIA, CMIN2（三网优化） | 2 核 / 8G / 60GB NVMe | $128.25 | 电信 57 · 联通 52 · 移动 56 ms | 电信 66 · 联通 52（丢包 9%） · 移动 62 ms | 电信 CN2 · 联通 4837 · 移动 CMNET | 有货 | 45.94.40.13 |
| [华纳云](https://vps.appsail.dev/hncloud/) | 新加坡云 1C1G 2M | 新加坡 | CN2 GIA（三网优化） | 1 核 / 1G / 50GB | $9.39 | 电信 73 · 联通 64 · 移动 72 ms | 电信 66 · 联通 70 · 移动 71 ms | 电信 CN2 · 联通 4837 · 移动 CMI | 有货 | 177.5.75.254 |
| [Jtti](https://vps.appsail.dev/jtti/) | SG CLOUD 1C1G 月付 | 新加坡 | CN2 GIA（三网优化） | 1 核 / 1G / 50GB | $9.70 | 电信 67 · 联通 70 · 移动 73 ms | 电信 68（丢包 5%） · 联通 74 · 移动 69（丢包 17%） ms | 电信 CN2 · 联通 4837 · 移动 CMI | 有货 | 177.5.76.254 |
| [华纳云](https://vps.appsail.dev/hncloud/) | 新加坡云 4C8G 5M | 新加坡 | CN2 GIA（三网优化） | 4 核 / 8G / 50GB | $51.64 | 电信 73 · 联通 64 · 移动 72 ms | 电信 66 · 联通 70 · 移动 71 ms | 电信 CN2 · 联通 4837 · 移动 CMI | 有货 | 177.5.75.254 |
| [Jtti](https://vps.appsail.dev/jtti/) | SG CLOUD 4C8G 月付 | 新加坡 | CN2 GIA（三网优化） | 4 核 / 8G / 50GB | $53.32 | 电信 67 · 联通 70 · 移动 73 ms | 电信 68（丢包 5%） · 联通 74 · 移动 69（丢包 17%） ms | 电信 CN2 · 联通 4837 · 移动 CMI | 有货 | 177.5.76.254 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | SIN EPYC Explorer（Performance，CTGNet） | 新加坡 | CN2 GIA, CMIN2（三网优化） | 2 核 / 2G / 30GB NVMe | $64.10 | 电信 62 · 联通 73 · 移动 77 ms | 电信 66 · 联通 74（丢包 9%） · 移动 72 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 45.135.43.11 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | SIN EPYC Enterprise（Performance，CTGNet） | 新加坡 | CN2 GIA, CMIN2（三网优化） | 4 核 / 8G / 120GB NVMe | $256.55 | 电信 62 · 联通 73 · 移动 77 ms | 电信 66 · 联通 74（丢包 9%） · 移动 72 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 45.135.43.11 |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | 大阪 CN2 GIA 40G | 大阪 | CN2 GIA（三网优化） | 2 核 / 2G / 40GB SSD | $41.67 | 电信 60 · 联通 61 · 移动 96 ms | 电信 101（丢包 21%） · 联通 130（丢包 16%） · 移动 102（丢包 7%） ms | 电信 163 · 移动 CMI | 有货 | 212.50.253.232 |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | 大阪 CN2 GIA 160G | 大阪 | CN2 GIA（三网优化） | 6 核 / 8G / 160GB SSD | $138.83 | 电信 60 · 联通 61 · 移动 96 ms | 电信 101（丢包 21%） · 联通 130（丢包 16%） · 移动 102（丢包 7%） ms | 电信 163 · 移动 CMI | 有货 | 212.50.253.232 |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | ECOMMERCE SLA 洛杉矶 160G | 洛杉矶 | CN2 GIA, CMIN2（三网优化） | 6 核 / 8G / 160GB NVMe | $91.67 | 电信 150 · 联通 160 · 移动 152 ms | 电信 158 · 联通 165 · 移动 154 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 104.194.81.92 |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | CN2 GIA ECOMMERCE 160G | 洛杉矶 | CN2 GIA | 6 核 / 8G / 160GB SSD | $73.33 | 电信 153 · 联通 159 · 移动 152 ms | 电信 161 · 联通 161 · 移动 152 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 199.19.111.64 |
| [华纳云](https://vps.appsail.dev/hncloud/) | 美国云 1C1G 5M | 洛杉矶 | CN2 GIA, 9929, CMIN2（三网优化） | 1 核 / 1G / 50GB | $8.35 | 电信 159 · 联通 174 · 移动 153 ms | 电信 149 · 联通 178 · 移动 157 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 177.3.37.254 |
| [华纳云](https://vps.appsail.dev/hncloud/) | 美国云 4C8G 5M | 洛杉矶 | CN2 GIA, 9929, CMIN2（三网优化） | 4 核 / 8G / 50GB | $37.45 | 电信 159 · 联通 174 · 移动 153 ms | 电信 149 · 联通 178 · 移动 157 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 177.3.37.254 |
| [Jtti](https://vps.appsail.dev/jtti/) | USA CLOUD 1C1G 月付 | 洛杉矶 | CN2 GIA（三网优化） | 1 核 / 1G / 50GB | $8.62 | 电信 153 · 联通 177 · 移动 164 ms | 电信 154 · 联通 183 · 移动 170（丢包 8%） ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 177.3.40.254 |
| [Jtti](https://vps.appsail.dev/jtti/) | USA CLOUD 4C8G 10M 月付 | 洛杉矶 | CN2 GIA（三网优化） | 4 核 / 8G / 50GB | $54.83 | 电信 153 · 联通 177 · 移动 164 ms | 电信 154 · 联通 183 · 移动 170（丢包 8%） ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 177.3.40.254 |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | 东京 CN2 GIA 40G | 东京 | CN2 GIA（三网优化） | 2 核 / 2G / 40GB SSD | $75.00 | — | — | — | 有货 | — |
| [DMIT](https://vps.appsail.dev/dmit/) | TYO.AS3.Pro.TINY（Premium） | 东京 | CN2 GIA | 1 核 / 1G / 20GB SSD | $29.90 | 电信 63 · 联通 63 · 移动 60 ms | 电信 72 · 联通 75 · 移动 81（丢包 13%） ms | 电信 CN2 · 移动 CMI | 缺货 | 191.222.210.210 |
| [DMIT](https://vps.appsail.dev/dmit/) | TYO.AS3.Pro.MEDIUM（Premium） | 东京 | CN2 GIA | 4 核 / 8G / 160GB SSD | $419.90 | 电信 63 · 联通 63 · 移动 60 ms | 电信 72 · 联通 75 · 移动 81（丢包 13%） ms | 电信 CN2 · 移动 CMI | 缺货 | 191.222.210.210 |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | ECOMMERCE SLA 洛杉矶 20G | 洛杉矶 | CN2 GIA, CMIN2（三网优化） | 2 核 / 1G / 20GB NVMe | $20.00 | 电信 150 · 联通 160 · 移动 152 ms | 电信 158 · 联通 165 · 移动 154 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 104.194.81.92 |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | CN2 GIA ECOMMERCE 20G | 洛杉矶 | CN2 GIA | 2 核 / 1G / 20GB SSD | $14.17 | 电信 153 · 联通 159 · 移动 152 ms | 电信 161 · 联通 161 · 移动 152 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 199.19.111.64 |
| [DMIT](https://vps.appsail.dev/dmit/) | LAX.AS3.Pro.TINY（Premium） | 洛杉矶 | CN2 GIA | 1 核 / 2G / 20GB SSD | $11.90 | 电信 155 · 联通 162（丢包 7%） · 移动 155 ms | 电信 155 · 联通 159 · 移动 185（丢包 13%） ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 154.17.2.12 |
| [DMIT](https://vps.appsail.dev/dmit/) | LAX.AS3.Pro.MEDIUM（Premium） | 洛杉矶 | CN2 GIA | 6 核 / 8G / 160GB SSD | $219.90 | 电信 155 · 联通 162（丢包 7%） · 移动 155 ms | 电信 155 · 联通 159 · 移动 185（丢包 13%） ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 154.17.2.12 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | FRA EPYC Grit（Performance，CTGNet） | 法兰克福 | CN2 GIA, 9929, CMIN2（三网优化） | 2 核 / 2G / 30GB NVMe | $17.05 | 电信 177 · 联通 154 · 移动 146 ms | 电信 180 · 联通 146（丢包 9%） · 移动 181（丢包 10%） ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 缺货 | 45.80.188.66 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | FRA EPYC Grand（Performance，CTGNet） | 法兰克福 | CN2 GIA, 9929, CMIN2（三网优化） | 4 核 / 8G / 120GB NVMe | $64.10 | 电信 177 · 联通 154 · 移动 146 ms | 电信 180 · 联通 146（丢包 9%） · 移动 181（丢包 10%） ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 缺货 | 45.80.188.66 |
| [丽萨主机](https://vps.appsail.dev/lisahost/) | CERA CN2 GIA 高防 精简版 | 洛杉矶 | CN2 GIA | 1 核 / 512M / 10GB SSD | $5.96 | 电信 148 · 联通 168 · 移动 186（丢包 9%） ms | 电信 163 · 联通 180 · 移动 185 ms | 电信 163 · 联通 4837 · 移动 CMI | 缺货 | 172.247.109.1 |
| [丽萨主机](https://vps.appsail.dev/lisahost/) | 洛杉矶 CN2 GIA 不限流量 | 洛杉矶 | CN2 GIA（三网优化） | 8 核 / 8G / 100GB SSD | $208.54 | 电信 148 · 联通 168 · 移动 186（丢包 9%） ms | 电信 163 · 联通 180 · 移动 185 ms | 电信 163 · 联通 4837 · 移动 CMI | 缺货 | 172.247.109.1 |
| [HostDare](https://vps.appsail.dev/hostdare/) | 洛杉矶 CN2 GIA NVMe CSSD0 | 洛杉矶 | CN2 GIA, 9929, CMIN2（三网优化） | 1 核 / 768M / 10GB NVMe | $3.42 | 电信 156 · 联通 173 · 移动 182 ms | 电信 162 · 联通 188 · 移动 181 ms | 电信 163 · 联通 4837 · 移动 CMI | 缺货 | 185.186.146.8 |
| [HostDare](https://vps.appsail.dev/hostdare/) | 洛杉矶 CN2 GIA NVMe CSSD4 | 洛杉矶 | CN2 GIA, 9929, CMIN2（三网优化） | 4 核 / 8G / 200GB NVMe | $55.08 | 电信 156 · 联通 173 · 移动 182 ms | 电信 162 · 联通 188 · 移动 181 ms | 电信 163 · 联通 4837 · 移动 CMI | 缺货 | 185.186.146.8 |
| [TmhHost](https://vps.appsail.dev/tmhhost/) | 美国 CN2 GIA #1 | 洛杉矶 | CN2 GIA（三网优化） | 1 核 / 1G / 10GB SSD | $5.96 | 电信 187 · 联通 188 · 移动 187 ms | 电信 183 · 联通 190 · 移动 204 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 154.64.225.196 |
| [TmhHost](https://vps.appsail.dev/tmhhost/) | 美国 CN2 GIA #6 | 洛杉矶 | CN2 GIA（三网优化） | 4 核 / 8G / 60GB SSD | $30.55 | 电信 187 · 联通 188 · 移动 187 ms | 电信 183 · 联通 190 · 移动 204 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 | 154.64.225.196 |

## Tracked AS9929 (Unicom) & CMIN2 (Mobile) Plans

| Vendor / 商家 | Plan / 套餐 | Location | Route | Specs | Monthly (USD) | Daily Ping | 21:00 CST Peak | Outbound Trace | Stock |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [华纳云](https://vps.appsail.dev/hncloud/) | 香港轻量云 1C1G 200M | 中国香港 | CN2, CMIN2 | 1 核 / 1G / 50GB | $13.11 | 电信 35 · 联通 30 · 移动 33 ms | 电信 29 · 联通 37 · 移动 41 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 |
| [华纳云](https://vps.appsail.dev/hncloud/) | 香港轻量云 4C8G 200M | 中国香港 | CN2, CMIN2 | 4 核 / 8G / 50GB | $51.68 | 电信 35 · 联通 30 · 移动 33 ms | 电信 29 · 联通 37 · 移动 41 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 |
| [华纳云](https://vps.appsail.dev/hncloud/) | 日本轻量云 1C1G 200M | 东京 | CN2, CMIN2 | 1 核 / 1G / 50GB | $12.74 | 电信 72 · 联通 72 · 移动 66 ms | 电信 73 · 联通 87 · 移动 75 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 |
| [华纳云](https://vps.appsail.dev/hncloud/) | 日本轻量云 4C8G 200M | 东京 | CN2, CMIN2 | 4 核 / 8G / 50GB | $50.52 | 电信 72 · 联通 72 · 移动 66 ms | 电信 73 · 联通 87 · 移动 75 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 |
| [TmhHost](https://vps.appsail.dev/tmhhost/) | 建站神机 US 9929 #4 | 洛杉矶 | 9929 | 2 核 / 4G / 40GB SSD | $4.82 | 电信 172 · 联通 160 · 移动 161 ms | 电信 167（丢包 5%） · 联通 158 · 移动 155 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 |
| [TmhHost](https://vps.appsail.dev/tmhhost/) | 美国 9929 #1 | 洛杉矶 | 9929 | 1 核 / 1G / 10GB SSD | $5.66 | 电信 179 · 联通 163 · 移动 165 ms | 电信 173（丢包 7%） · 联通 170 · 移动 156 ms | 电信 163 · 联通 9929 · 移动 CMIN2 | 有货 |
| [TmhHost](https://vps.appsail.dev/tmhhost/) | 美国 9929 #6 | 洛杉矶 | 9929 | 4 核 / 8G / 60GB SSD | $25.78 | 电信 179 · 联通 163 · 移动 165 ms | 电信 173（丢包 7%） · 联通 170 · 移动 156 ms | 电信 163 · 联通 9929 · 移动 CMIN2 | 有货 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | FRA Starter（Cloud KVM） | 法兰克福 | 9929, CMIN2 | 2 核 / 1G / 20GB NVMe | $7.43 | 电信 177 · 联通 154 · 移动 146 ms | 电信 180 · 联通 146（丢包 9%） · 移动 181（丢包 10%） ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 缺货 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | FRA Premium（Cloud KVM） | 法兰克福 | 9929, CMIN2 | 8 核 / 8G / 80GB NVMe | $21.33 | 电信 177 · 联通 154 · 移动 146 ms | 电信 180 · 联通 146（丢包 9%） · 移动 181（丢包 10%） ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 缺货 |
| [DMIT](https://vps.appsail.dev/dmit/) | LAX.AS3.EB.TINY（Eyeball） | 洛杉矶 | CMIN2 | 1 核 / 2G / 20GB SSD | $11.90 | 电信 174 · 联通 159 · 移动 155 ms | 电信 164（丢包 13%） · 联通 168 · 移动 157 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 |
| [DMIT](https://vps.appsail.dev/dmit/) | LAX.AS3.EB.MEDIUM（Eyeball） | 洛杉矶 | CMIN2 | 6 核 / 8G / 160GB SSD | $219.90 | 电信 174 · 联通 159 · 移动 155 ms | 电信 164（丢包 13%） · 联通 168 · 移动 157 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 缺货 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | AMS Starter（Cloud KVM） | 阿姆斯特丹 | CMIN2 | 2 核 / 1G / 20GB NVMe | $7.43 | 电信 185 · 联通 163 · 移动 154 ms | 电信 185 · 联通 160（丢包 9%） · 移动 161 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 缺货 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | AMS Premium（Cloud KVM） | 阿姆斯特丹 | CMIN2 | 8 核 / 8G / 80GB NVMe | $21.33 | 电信 185 · 联通 163 · 移动 154 ms | 电信 185 · 联通 160（丢包 9%） · 移动 161 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 缺货 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | LON Starter（Cloud KVM） | 伦敦 | 9929, CMIN2 | 2 核 / 1G / 20GB SSD | $7.43 | 电信 190 · 联通 166 · 移动 156 ms | 电信 192 · 联通 162（丢包 9%） · 移动 166 ms | 电信 CN2 · 移动 CMIN2 | 缺货 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | LON Premium（Cloud KVM） | 伦敦 | 9929, CMIN2 | 8 核 / 8G / 80GB SSD | $21.33 | 电信 190 · 联通 166 · 移动 156 ms | 电信 192 · 联通 162（丢包 9%） · 移动 166 ms | 电信 CN2 · 移动 CMIN2 | 缺货 |
| [丽萨主机](https://vps.appsail.dev/lisahost/) | 9929 精品网 年付特价（非原生 IP） | 洛杉矶 | 9929 | 1 核 / 1G / 10GB SSD | $2.47 | 电信 161 · 联通 176 · 移动 184（丢包 9%） ms | 电信 228 · 联通 223（丢包 11%） · 移动 190 ms | 电信 163 · 移动 CMI | 缺货 |
| [丽萨主机](https://vps.appsail.dev/lisahost/) | 德国法兰克福 9929 双栈原生 IP 年付特价 | 法兰克福 | 9929（三网优化） | 1 核 / 1G / 10GB NVMe | $6.20 | 电信 171 · 联通 158 · 移动 194（丢包 9%） ms | 电信 184 · 联通 166 · 移动 191 ms | 电信 163 · 联通 4837 · 移动 CMNET | 缺货 |

## Canonical Guides

- CN2 GIA 晚高峰实测与 59.43 辨别指南（中文）：[https://vps.appsail.dev/guide/cn2-gia-vps/](https://vps.appsail.dev/guide/cn2-gia-vps/)
- Best China-Optimized CN2 GIA VPS (English): [https://vps.appsail.dev/en/guide/cn2-gia-vps/](https://vps.appsail.dev/en/guide/cn2-gia-vps/)
- 最便宜的三网优化 VPS 实测入门榜：[https://vps.appsail.dev/guide/cheap-cn-vps/](https://vps.appsail.dev/guide/cheap-cn-vps/)
- 电信 / 联通 / 移动按运营商选线路：[https://vps.appsail.dev/guide/isp-lines/](https://vps.appsail.dev/guide/isp-lines/)
