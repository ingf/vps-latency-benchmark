# Japan VPS Low-Latency to China Daily & Evening-Peak Benchmark（日本 VPS 回国延迟实测）

> Updated: 2026-12-21 · Canonical guides on vps.appsail.dev: [ZH (/guide/japan-vps/)](https://vps.appsail.dev/guide/japan-vps/) · [EN (/en/guide/japan-vps/)](https://vps.appsail.dev/en/guide/japan-vps/)

Tokyo and Osaka VPS plans measured from China Telecom, Unicom, and Mobile probes (daily baseline + 21:00 CST evening peak).

> **Key notes**: Japan is inside Anthropic’s supported regions (suitable for running Claude Code & AI agents directly). Standard BGP routes are fast during the day (~55–90 ms) but can experience evening-peak packet loss; CN2 GIA / CMIN2 routes stay much steadier at 21:00 CST.

| Vendor / 商家 | Plan / 套餐 | Location | Route | Specs | Port / Traffic | Monthly (USD) | Daily Ping | 21:00 CST Peak | Outbound Trace | Stock | Test IP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [V.PS](https://vps.appsail.dev/vpshosting/) | NRT EPYC Flash Gen 2（Performance，CTGNet） | 东京 | CN2 GIA, CMIN2（三网优化） | 2 核 / 4G / 30GB NVMe | 1Gbps / 1TB | $64.04 | 电信 57 · 联通 52 · 移动 56 ms | 电信 66 · 联通 52（丢包 9%） · 移动 62 ms | 电信 CN2 · 联通 9929 | 有货 | 45.94.40.13 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | NRT EPYC Flow Gen 2（Performance，CTGNet） | 东京 | CN2 GIA, CMIN2（三网优化） | 2 核 / 8G / 60GB NVMe | 1.25Gbps / 2TB | $128.14 | 电信 57 · 联通 52 · 移动 56 ms | 电信 66 · 联通 52（丢包 9%） · 移动 62 ms | 电信 CN2 · 联通 9929 | 有货 | 45.94.40.13 |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 日本 BGP 弹性最低配 | 日本 | 普通线路 | 1 核 / 1G / 30GB | 100Mbps / 未写明 | $4.35 | 电信 59 · 联通 61 · 移动 69 ms | 电信 56 · 联通 56 · 移动 75（丢包 7%） ms | 电信 CN2 · 联通 9929 · 移动 CMI | 有货 | 64.83.35.136 |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 日本 BGP 弹性 2 核 8G | 日本 | 普通线路 | 2 核 / 8G / 30GB | 100Mbps / 500GB | $16.27 | 电信 59 · 联通 61 · 移动 69 ms | 电信 56 · 联通 56 · 移动 75（丢包 7%） ms | 电信 CN2 · 联通 9929 · 移动 CMI | 有货 | 64.83.35.136 |
| [丽萨主机](https://vps.appsail.dev/lisahost/) | 日本原生 IP 年付特价（三网优化） | 日本 | 普通线路（三网优化） | 1 核 / 1G / 10GB NVMe | 100Mbps / 600GB | $6.20 | 电信 61 · 联通 54 · 移动 84（丢包 9%） ms | 电信 188（丢包 15%） · 联通 140（丢包 6%） · 移动 86 ms | 电信 163 · 联通 4837 · 移动 CMI | 有货 | 116.206.92.220 |
| [Jtti](https://vps.appsail.dev/jtti/) | JP CLOUD 1C1G 月付 | 东京 | 普通线路 | 1 核 / 1G / 50GB | 5Mbps / 不限流量 | $8.31 | 电信 71 · 联通 75 · 移动 64 ms | 电信 98（丢包 15%） · 联通 78 · 移动 64（丢包 10%） ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 103.110.221.254 |
| [华纳云](https://vps.appsail.dev/hncloud/) | 日本轻量云 1C1G 200M | 东京 | CN2, CMIN2 | 1 核 / 1G / 50GB | 200Mbps（独享） / 800GB（双向） | $12.74 | 电信 72 · 联通 72 · 移动 66 ms | 电信 73 · 联通 87 · 移动 75 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 142.248.136.254 |
| [Jtti](https://vps.appsail.dev/jtti/) | JP CLOUD 4C8G 月付 | 东京 | 普通线路 | 4 核 / 8G / 50GB | 5Mbps / 不限流量 | $40.92 | 电信 71 · 联通 75 · 移动 64 ms | 电信 98（丢包 15%） · 联通 78 · 移动 64（丢包 10%） ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 103.110.221.254 |
| [华纳云](https://vps.appsail.dev/hncloud/) | 日本轻量云 4C8G 200M | 东京 | CN2, CMIN2 | 4 核 / 8G / 50GB | 200Mbps（独享） / 1600GB（双向） | $50.52 | 电信 72 · 联通 72 · 移动 66 ms | 电信 73 · 联通 87 · 移动 75 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 142.248.136.254 |
| [HostKvm](https://vps.appsail.dev/hostkvm/) | 日本 Japan-Bronze（海外 IP，东京） | 东京 | 普通线路 | 2 核 / 4G / 40GB | 150Mbps / 750GB | $8.00 | 电信 91 · 联通 60 · 移动 87 ms | 电信 123（丢包 14%） · 联通 129 · 移动 89（丢包 10%） ms | 电信 163 · 联通 4837 · 移动 CMI | 有货 | 103.85.24.141 |
| [HostKvm](https://vps.appsail.dev/hostkvm/) | 日本 Japan-Gold（海外 IP，东京） | 东京 | 普通线路 | 4 核 / 8G / 80GB | 300Mbps / 2000GB | $15.00 | 电信 91 · 联通 60 · 移动 87 ms | 电信 123（丢包 14%） · 联通 129 · 移动 89（丢包 10%） ms | 电信 163 · 联通 4837 · 移动 CMI | 有货 | 103.85.24.141 |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | 大阪 CN2 GIA 40G | 大阪 | CN2 GIA（三网优化） | 2 核 / 2G / 40GB SSD | 1.5Gbps / 500GB | $41.67 | 电信 91 · 联通 69 · 移动 105 ms | 电信 120（丢包 17%） · 联通 104 · 移动 106 ms | 电信 163 · 联通 4837 · 移动 CMIN2 | 有货 | 212.50.253.232 |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | 大阪 CN2 GIA 160G | 大阪 | CN2 GIA（三网优化） | 6 核 / 8G / 160GB SSD | 1.5Gbps / 2TB | $138.83 | 电信 91 · 联通 69 · 移动 105 ms | 电信 120（丢包 17%） · 联通 104 · 移动 106 ms | 电信 163 · 联通 4837 · 移动 CMIN2 | 有货 | 212.50.253.232 |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 日本 三网直连 特惠云 2 核 2G | 日本 | 普通线路（三网优化） | 2 核 / 2G / 50GB | 30Mbps / 500GB | $4.47 | — | — | — | 有货 | — |
| [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | 东京 CN2 GIA 40G | 东京 | CN2 GIA（三网优化） | 2 核 / 2G / 40GB SSD | 1.2Gbps / 500GB | $75.00 | — | — | — | 有货 | — |
| [DMIT](https://vps.appsail.dev/dmit/) | TYO.AS3.Pro.TINY（Premium） | 东京 | CN2 GIA | 1 核 / 1G / 20GB SSD | 1Gbps / 500GB | $29.90 | 电信 63 · 联通 63 · 移动 60 ms | 电信 72 · 联通 75 · 移动 81（丢包 13%） ms | 电信 CN2 · 联通 4837 | 缺货 | 191.222.210.210 |
| [DMIT](https://vps.appsail.dev/dmit/) | TYO.AS3.Pro.MEDIUM（Premium） | 东京 | CN2 GIA | 4 核 / 8G / 160GB SSD | 1Gbps / 6000GB | $419.90 | 电信 63 · 联通 63 · 移动 60 ms | 电信 72 · 联通 75 · 移动 81（丢包 13%） ms | 电信 CN2 · 联通 4837 | 缺货 | 191.222.210.210 |
| [HostDare](https://vps.appsail.dev/hostdare/) | 日本 Premium 软银 NVMe JSSD0 | 东京（软银） | 普通线路 | 1 核 / 768M / 10GB NVMe | 30Mbps / 250GB | $3.83 | 电信 72 · 联通 60 · 移动 79 ms | 电信 91（丢包 20%） · 联通 119（丢包 9%） · 移动 88（丢包 8%） ms | 电信 163 · 联通 4837 · 移动 CMNET | 缺货 | 45.12.89.80 |
| [HostDare](https://vps.appsail.dev/hostdare/) | 日本 Premium 软银 NVMe JSSD4 | 东京（软银） | 普通线路 | 4 核 / 8G / 160GB NVMe | 100Mbps / 2500GB | $57.58 | 电信 72 · 联通 60 · 移动 79 ms | 电信 91（丢包 20%） · 联通 119（丢包 9%） · 移动 88（丢包 8%） ms | 电信 163 · 联通 4837 · 移动 CMNET | 缺货 | 45.12.89.80 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | KIX Edge Green（Edge KVM，IIJ） | 大阪 | 普通线路 | 1 核 / 2G / 20GB NVMe | 1Gbps / 1TB | $9.56 | 电信 74 · 联通 70 · 移动 84 ms | 电信 118（丢包 23%） · 联通 126（丢包 28%） · 移动 92 ms | 电信 163 · 联通 4837 · 移动 CMI | 缺货 | 103.88.44.26 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | KIX Premium（Cloud KVM，IIJ） | 大阪 | 普通线路 | 8 核 / 8G / 80GB SSD | 1Gbps / 1TB | $21.31 | 电信 74 · 联通 70 · 移动 84 ms | 电信 118（丢包 23%） · 联通 126（丢包 28%） · 移动 92 ms | 电信 163 · 联通 4837 · 移动 CMI | 缺货 | 103.88.44.26 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | KIX Edge Yellow（Edge KVM，IIJ） | 大阪 | 普通线路 | 4 核 / 8G / 80GB NVMe | 1Gbps / 4TB | $38.40 | 电信 74 · 联通 70 · 移动 84 ms | 电信 118（丢包 23%） · 联通 126（丢包 28%） · 移动 92 ms | 电信 163 · 联通 4837 · 移动 CMI | 缺货 | 103.88.44.26 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | NRT Pro（Cloud KVM，软银） | 东京 | 普通线路 | 4 核 / 4G / 40GB NVMe | 1Gbps / 1TB | $10.63 | 电信 101 · 联通 103 · 移动 83 ms | 电信 125（丢包 9%） · 联通 117（丢包 20%） · 移动 95（丢包 5%） ms | 电信 163 · 联通 4837 · 移动 CMNET | 缺货 | 103.201.131.7 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | NRT Premium（Cloud KVM，软银） | 东京 | 普通线路 | 8 核 / 8G / 80GB NVMe | 1Gbps / 1TB | $21.31 | 电信 101 · 联通 103 · 移动 83 ms | 电信 125（丢包 9%） · 联通 117（丢包 20%） · 移动 95（丢包 5%） ms | 电信 163 · 联通 4837 · 移动 CMNET | 缺货 | 103.201.131.7 |

## More Benchmarks & Interactive Filters

- Full guide (ZH): [https://vps.appsail.dev/guide/japan-vps/](https://vps.appsail.dev/guide/japan-vps/)
- Full guide (EN): [https://vps.appsail.dev/en/guide/japan-vps/](https://vps.appsail.dev/en/guide/japan-vps/)
- All regions & live filters: [https://vps.appsail.dev/](https://vps.appsail.dev/) · English: [https://vps.appsail.dev/en/](https://vps.appsail.dev/en/)
