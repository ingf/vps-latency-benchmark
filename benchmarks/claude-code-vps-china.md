# 国内连 Claude Code VPS 晚高峰实测榜（电信 / 联通 / 移动 8GB 主力机）

> Updated: 2026-12-18 · Full interactive guide & setup walkthrough: [https://vps.appsail.dev/guide/china-claude-code-vps/](https://vps.appsail.dev/guide/china-claude-code-vps/)

## 核心结论（必读）

- **香港 / 澳门 / 中国大陆均不在 Anthropic 支持地区内**：香港机房 VPS 无法直接运行 Claude Code，只能作为 SSH 中转代理机；主力机必须部署在日本、韩国、新加坡、台湾、美国等支持地区。
- **内存门槛：4GB 官方底线，8GB 实际推荐**：Node.js、ripgrep、依赖安装、代码构建测试与无头浏览器在 4GB 下极易 OOM，日常开发建议直接选 **8GB 内存 + 40GB+ 硬盘**。
- **按宽带运营商选回国线路**：电信优先 **CN2 GIA (AS4809)**，联通优先 **AS9929**，移动优先 **CMIN2 (AS58807)**；多网络混用看标注「三网优化」且三网晚高峰丢包低的机房。

## 8GB 支持地区主力机：平时与 21:00 晚高峰实测排行

按在售优先、三网晚高峰（北京时间 21:00）平均延迟从低到高排序（数据每日自动同步自 [vps.appsail.dev](https://vps.appsail.dev/guide/china-claude-code-vps/)）：

| 排名 | 商家 | 套餐 | 机房 | 配置 | 月价 (USD) | 平时实测 | 21:00 晚高峰实测 | 去程实测路由 | 库存 | 测试 IP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [V.PS](https://vps.appsail.dev/vpshosting/) | NRT EPYC Flow Gen 2（Performance，CTGNet） | 东京 | 2 核 / 8G / 60GB NVMe | $128.51 | 电信 57 · 联通 52 · 移动 56 ms | 电信 66 · 联通 52（丢包 9%） · 移动 62 ms | 电信 CN2 · 联通 4837 · 移动 CMNET | 有货 | 45.94.40.13 |
| 2 | [莱卡云](https://vps.appsail.dev/lcayun/) | 日本 BGP 弹性 2 核 8G | 日本 | 2 核 / 8G / 30GB | $16.27 | 电信 59 · 联通 61 · 移动 69 ms | 电信 56 · 联通 56 · 移动 75（丢包 7%） ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 64.83.35.136 |
| 3 | [华纳云](https://vps.appsail.dev/hncloud/) | 新加坡云 4C8G 5M | 新加坡 | 4 核 / 8G / 50GB | $51.64 | 电信 73 · 联通 64 · 移动 72 ms | 电信 66 · 联通 70 · 移动 71 ms | 电信 CN2 · 联通 4837 · 移动 CMI | 有货 | 177.5.75.254 |
| 4 | [Jtti](https://vps.appsail.dev/jtti/) | SG CLOUD 4C8G 月付 | 新加坡 | 4 核 / 8G / 50GB | $53.32 | 电信 67 · 联通 70 · 移动 73 ms | 电信 68（丢包 5%） · 联通 74 · 移动 69（丢包 17%） ms | 电信 CN2 · 联通 4837 · 移动 CMI | 有货 | 177.5.76.254 |
| 5 | [V.PS](https://vps.appsail.dev/vpshosting/) | SIN EPYC Enterprise（Performance，CTGNet） | 新加坡 | 4 核 / 8G / 120GB NVMe | $257.07 | 电信 62 · 联通 73 · 移动 77 ms | 电信 66 · 联通 74（丢包 9%） · 移动 72 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 45.135.43.11 |
| 6 | [华纳云](https://vps.appsail.dev/hncloud/) | 日本轻量云 4C8G 200M | 东京 | 4 核 / 8G / 50GB | $50.52 | 电信 72 · 联通 72 · 移动 66 ms | 电信 73 · 联通 87 · 移动 75 ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 142.248.136.254 |
| 7 | [Jtti](https://vps.appsail.dev/jtti/) | JP CLOUD 4C8G 月付 | 东京 | 4 核 / 8G / 50GB | $40.92 | 电信 71 · 联通 75 · 移动 64 ms | 电信 98（丢包 15%） · 联通 78 · 移动 64（丢包 10%） ms | 电信 CN2 · 联通 4837 · 移动 CMNET | 有货 | 103.110.221.254 |
| 8 | [HostKvm](https://vps.appsail.dev/hostkvm/) | 日本 Japan-Gold（海外 IP，东京） | 东京 | 4 核 / 8G / 80GB | $15.00 | 电信 91 · 联通 60 · 移动 87 ms | 电信 123（丢包 14%） · 联通 129 · 移动 89（丢包 10%） ms | 电信 163 · 联通 4837 · 移动 CMI | 有货 | 103.85.24.141 |
| 9 | [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | CN2 GIA ECOMMERCE 160G | 洛杉矶 | 6 核 / 8G / 160GB SSD | $73.33 | 电信 153 · 联通 159 · 移动 152 ms | 电信 161 · 联通 161 · 移动 152 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 199.19.111.64 |
| 10 | [搬瓦工](https://vps.appsail.dev/bandwagonhost/) | ECOMMERCE SLA 洛杉矶 160G | 洛杉矶 | 6 核 / 8G / 160GB NVMe | $91.67 | 电信 150 · 联通 160 · 移动 152 ms | 电信 158 · 联通 165 · 移动 154 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 104.194.81.92 |
| 11 | [华纳云](https://vps.appsail.dev/hncloud/) | 美国云 4C8G 5M | 洛杉矶 | 4 核 / 8G / 50GB | $37.45 | 电信 159 · 联通 174 · 移动 153 ms | 电信 149 · 联通 178 · 移动 157 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 177.3.37.254 |
| 12 | [莱卡云](https://vps.appsail.dev/lcayun/) | 美国 CN2 弹性 2 核 8G | 美西（商家未写明城市） | 2 核 / 8G / 30GB | $15.21 | 电信 156 · 联通 175 · 移动 153 ms | 电信 153 · 联通 175 · 移动 159 ms | 电信 CN2 · 联通 9929 · 移动 CMIN2 | 有货 | 154.201.77.197 |
| 13 | [TmhHost](https://vps.appsail.dev/tmhhost/) | 美国 9929 #6 | 洛杉矶 | 4 核 / 8G / 60GB SSD | $25.78 | 电信 179 · 联通 163 · 移动 165 ms | 电信 173（丢包 7%） · 联通 170 · 移动 156 ms | 电信 163 · 联通 9929 · 移动 CMIN2 | 有货 | 154.40.38.1 |
| 14 | [Jtti](https://vps.appsail.dev/jtti/) | USA CLOUD 4C8G 10M 月付 | 洛杉矶 | 4 核 / 8G / 50GB | $54.83 | 电信 153 · 联通 177 · 移动 164 ms | 电信 154 · 联通 183 · 移动 170（丢包 8%） ms | 电信 CN2 · 联通 4837 · 移动 CMIN2 | 有货 | 177.3.40.254 |
| 15 | [RAKsmart](https://vps.appsail.dev/raksmart/) | 硅谷 Enterprise CN2 2 核 8G（按流量 1T） | 硅谷（圣何塞） | 2 核 / 8G / 50GB | $18.99 | 电信 166 · 联通 176 · 移动 174（丢包 10%） ms | 电信 175 · 联通 178 · 移动 166 ms | 电信 CN2 · 联通 9929 · 移动 CMNET | 有货 | 104.233.147.13 |

## 香港 / 澳门读者就近 8GB 主力机（香港探针实测）

香港、澳门同样不在 Anthropic 支持地区内，但国际出口直连无需 CN2 GIA，选离香港最近的台湾、新加坡、日本、韩国支持地区机房即可：

| 商家 | 套餐 | 最快机房 | 香港探针延迟 | 配置 | 月价 (USD) |
| --- | --- | --- | --- | --- | --- |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 中国台湾 弹性 2 核 8G | Taiwan | 18 ms | 2 核 / 8G / 30GB | $26.53 |
| [DigitalOcean](https://vps.appsail.dev/digitalocean/) | Basic Droplet 8GiB | Singapore | 33 ms | 4 核 / 8G / 160GiB SSD | $48.00 |
| [莱卡云](https://vps.appsail.dev/lcayun/) | 新加坡 弹性 2 核 8G | Singapore | 36 ms | 2 核 / 8G / 30GB | $25.34 |
| [Hostinger](https://vps.appsail.dev/hostinger/) | KVM 2 | Malaysia | 38 ms | 2 核 / 8G / 100GB NVMe | $8.79 |
| [HostKvm](https://vps.appsail.dev/hostkvm/) | 韩国 KR-Gold（海外 IP，含内地优化） | South Korea | 38 ms | 4 核 / 8G / 80GB | $15.00 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | SIN EPYC Enterprise（Performance，CTGNet） | Singapore | 44 ms | 4 核 / 8G / 120GB NVMe | $257.07 |
| [HostDare](https://vps.appsail.dev/hostdare/) | 日本 Premium 软银 NVMe JSSD4 | Tokyo (SoftBank) | 47 ms | 4 核 / 8G / 160GB NVMe | $57.58 |
| [V.PS](https://vps.appsail.dev/vpshosting/) | NRT EPYC Flow Gen 2（Performance，CTGNet） | Tokyo | 48 ms | 2 核 / 8G / 60GB NVMe | $128.51 |

## 相关指南

- 完整国内搭建教程（VPS + Tailscale + Orca + 代理机组合）：[https://vps.appsail.dev/guide/china-claude-code-vps/](https://vps.appsail.dev/guide/china-claude-code-vps/)
- 三网回国线路详解（CN2 GIA / AS9929 / CMIN2）：[https://vps.appsail.dev/guide/isp-lines/](https://vps.appsail.dev/guide/isp-lines/)
- 全部套餐实时筛选总表：[https://vps.appsail.dev/](https://vps.appsail.dev/)
