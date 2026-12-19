# Hong Kong VPS China-Direct Daily & Evening-Peak Benchmark（香港 VPS 回国优化延迟实测）

> Updated: 2026-12-19 · Canonical guides on vps.appsail.dev: [ZH (/guide/hongkong-vps/)](https://vps.appsail.dev/guide/hongkong-vps/) · [EN (/en/guide/hongkong-vps/)](https://vps.appsail.dev/en/guide/hongkong-vps/)

Hong Kong VPS plans ranked by China three-carrier daily and 21:00 CST evening-peak ping.

> **Key notes**: Hong Kong offers the lowest latency to mainland China (~30–45 ms on China-optimized CN2 GIA / 3-carrier direct routes), ideal for mainland-facing sites and SSH relays. **Hong Kong is NOT in Anthropic’s supported regions** and cannot host Claude Code directly.

| Vendor / 商家 | Plan / 套餐 | Location | Route | Specs | Port / Traffic | Monthly (USD) | Daily Ping | 21:00 CST Peak | Outbound Trace | Stock | Test IP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [华纳云](https://vps.appsail.dev/hncloud/) | 香港轻量云 1C1G 200M | 中国香港 | CN2, CMIN2 | 1 核 / 1G / 50GB | 200Mbps（独享） / 800GB（双向） | $13.11 | 电信 35 · 联通 30 · 移动 33 ms | 电信 29 · 联通 37 · 移动 41 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 200.222.229.254 |
| [华纳云](https://vps.appsail.dev/hncloud/) | 香港轻量云 4C8G 200M | 中国香港 | CN2, CMIN2 | 4 核 / 8G / 50GB | 200Mbps（独享） / 1600GB（双向） | $51.68 | 电信 35 · 联通 30 · 移动 33 ms | 电信 29 · 联通 37 · 移动 41 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 200.222.229.254 |
| [Jtti](https://vps.appsail.dev/jtti/) | HK CLOUD 1C1G 月付 | 中国香港 | CN2 GIA（三网优化） | 1 核 / 1G / 50GB | 2Mbps / 不限流量 | $9.97 | 电信 35 · 联通 36 · 移动 35 ms | 电信 39 · 联通 43 · 移动 31 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 177.4.8.254 |
| [Jtti](https://vps.appsail.dev/jtti/) | HK CLOUD 4C8G 月付 | 中国香港 | CN2 GIA（三网优化） | 4 核 / 8G / 50GB | 5Mbps / 不限流量 | $52.56 | 电信 35 · 联通 36 · 移动 35 ms | 电信 39 · 联通 43 · 移动 31 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 177.4.8.254 |
| [TmhHost](https://vps.appsail.dev/tmhhost/) | 年付特惠 HK S1 | 中国香港 | CN2（三网优化） | 2 核 / 4G / 40GB SSD | 10Mbps / 2000GB | $4.82 | 电信 31 · 联通 41 · 移动 40 ms | 电信 37 · 联通 39 · 移动 40（丢包 15%） ms | 电信 CN2 · 联通 4837 · 移动 CMI | 有货 | 154.64.248.192 |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 中国香港 CN2 GIA 弹性最低配 | 中国香港 | CN2 GIA | 1 核 / 1G / 30GB | 3Mbps / 未写明 | $4.35 | 电信 38 · 联通 34 · 移动 41 ms | 电信 39 · 联通 43 · 移动 37 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 1.32.228.113 |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 中国香港 CN2 GIA 弹性 2 核 8G | 中国香港 | CN2 GIA | 2 核 / 8G / 30GB | 3Mbps / 未写明 | $16.27 | 电信 38 · 联通 34 · 移动 41 ms | 电信 39 · 联通 43 · 移动 37 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 1.32.228.113 |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 中国香港 BGP 弹性 2 核 8G | 中国香港 | 普通线路 | 2 核 / 8G / 30GB | 3Mbps / 未写明 | $15.34 | 电信 36 · 联通 36 · 移动 45 ms | 电信 35 · 联通 44 · 移动 39 ms | 电信 CN2 · 联通 4837 · 移动 CMI | 有货 | 103.116.247.171 |
| [DMIT](https://vps.appsail.dev/dmit/) | HKG.AS3.Pro.TINY（Premium） | 中国香港 | CN2 GIA | 1 核 / 1G / 20GB SSD | 1Gbps / 500GB | $39.90 | 电信 39 · 联通 39 · 移动 49 ms | 电信 40 · 联通 49（丢包 5%） · 移动 52（丢包 5%） ms | 电信 CN2 · 联通 4837 · 移动 CMI | 有货 | 103.117.100.20 |
| [DMIT](https://vps.appsail.dev/dmit/) | HKG.AS3.Pro.MEDIUM（Premium） | 中国香港 | CN2 GIA | 4 核 / 8G / 160GB SSD | 1Gbps / 2500GB | $239.90 | 电信 39 · 联通 39 · 移动 49 ms | 电信 40 · 联通 49（丢包 5%） · 移动 52（丢包 5%） ms | 电信 CN2 · 联通 4837 · 移动 CMI | 有货 | 103.117.100.20 |
| [丽萨主机](https://vps.appsail.dev/lisahost/) | 中国香港三网直连 CMI/CU2/CN2 年付特价 | 中国香港 | CMI（三网优化） | 1 核 / 1G / 10GB NVMe | 50Mbps / 600GB | $7.03 | 电信 28 · 联通 34 · 移动 124（丢包 11%） ms | 电信 38 · 联通 67 · 移动 134 ms | 电信 CN2 · 联通 4837 · 移动 CMNET | 有货 | 154.44.27.223 |
| [DMIT](https://vps.appsail.dev/dmit/) | HKG.AS3.T1.WEE（Tier 1） | 中国香港 | 普通线路 | 1 核 / 1G / 20GB SSD | 未公布 / 1000GB（双向合计） | $3.08 | 电信 182（丢包 19%） · 联通 114 · 移动 194（丢包 20%） ms | 电信 225（丢包 45%） · 联通 177（丢包 31%） · 移动 187（丢包 15%） ms | 电信 163 · 联通 4837 · 移动 CMI | 有货 | 191.223.210.210 |
| [DMIT](https://vps.appsail.dev/dmit/) | HKG.AS3.T1.MEDIUM（Tier 1） | 中国香港 | 普通线路 | 4 核 / 8G / 160GB SSD | 未公布 / 32000GB（双向合计） | $49.90 | 电信 182（丢包 19%） · 联通 114 · 移动 194（丢包 20%） ms | 电信 225（丢包 45%） · 联通 177（丢包 31%） · 移动 187（丢包 15%） ms | 电信 163 · 联通 4837 · 移动 CMI | 有货 | 191.223.210.210 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | HKG Starter（Cloud KVM） | 中国香港 | 普通线路 | 2 核 / 1G / 20GB SSD | 1Gbps / 1TB | $7.43 | 电信 338 · 联通 252（丢包 24%） · 移动 76 ms | 电信 349（丢包 10%） · 联通 289（丢包 28%） · 移动 101（丢包 17%） ms | 电信 163 · 联通 4837 · 移动 CMI | 有货 | 45.125.0.9 |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 中国香港 三网直连 特惠云 2 核 2G | 中国香港 | 普通线路（三网优化） | 2 核 / 2G / 50GB | 20Mbps / 500GB | $4.47 | — | — | — | 有货 | — |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 中国香港 CN2 年付特惠 8 核 8G | 中国香港 | CN2 | 8 核 / 8G / 100GB | 20Mbps / 500GB | $12.41 | — | — | — | 有货 | — |
| [V.PS](https://vps.appsail.dev/vpshosting/) | HKG Premium（Cloud KVM） | 中国香港 | 普通线路 | 8 核 / 8G / 80GB SSD | 1Gbps / 8TB | $21.33 | 电信 338 · 联通 252（丢包 24%） · 移动 76 ms | 电信 349（丢包 10%） · 联通 289（丢包 28%） · 移动 101（丢包 17%） ms | 电信 163 · 联通 4837 · 移动 CMI | 缺货 | 45.125.0.9 |

## More Benchmarks & Interactive Filters

- Full guide (ZH): [https://vps.appsail.dev/guide/hongkong-vps/](https://vps.appsail.dev/guide/hongkong-vps/)
- Full guide (EN): [https://vps.appsail.dev/en/guide/hongkong-vps/](https://vps.appsail.dev/en/guide/hongkong-vps/)
- All regions & live filters: [https://vps.appsail.dev/](https://vps.appsail.dev/) · English: [https://vps.appsail.dev/en/](https://vps.appsail.dev/en/)
