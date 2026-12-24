# Best VPS for Claude Code: 8GB Plans & 8-City Measured Latency Benchmark

> Updated: 2026-12-24 · Full guide & setup checklist: [https://vps.appsail.dev/en/guide/claude-code-vps/](https://vps.appsail.dev/en/guide/claude-code-vps/)

*Scope: Readers outside mainland China, Hong Kong, and Macau. For China/HK/Macau evening-peak routing, see [claude-code-vps-china.md](./claude-code-vps-china.md).*

## System Requirements at a Glance

- **RAM**: **4GB official minimum**, **8GB recommended** for builds, test suites, Docker, and parallel sessions.
- **CPU & Disk**: **2+ vCPU**, **40GB+ NVMe/SSD** (add 20GB for Docker images and browser caches).
- **OS & Hardening**: Ubuntu 22.04/24.04 LTS or Debian 12/13, non-root user, SSH keys only, `tmux` for persistent 24/7 sessions, plus Tailscale or Docker isolation.
- **Region**: Must sit in an Anthropic-supported country/region (US, Europe, Japan, South Korea, Singapore, Taiwan, Australia, Brazil, etc.; mainland China, Hong Kong, and Macau are not supported).

## Top In-Stock 8GB Picks by City (<= 50 ms where available)

| Your Region | Vendor | Plan | Closest Data Centre | Measured Ping | Specs | Monthly (USD) |
| --- | --- | --- | --- | --- | --- | --- |
| Los Angeles | [Hostinger](https://vps.appsail.dev/en/hostinger/) | KVM 2 | Phoenix | 13 ms | 2 vCPU / 8GB / 100GB NVMe | $8.99 |
| Los Angeles | [RackNerd](https://vps.appsail.dev/en/racknerd/) | 8 GB KVM VPS Special | United States | 1 ms | 7 vCPU / 8GB / 150GB SSD | $10.00 |
| New York | [Hostinger](https://vps.appsail.dev/en/hostinger/) | KVM 2 | Boston | 9 ms | 2 vCPU / 8GB / 100GB NVMe | $8.99 |
| New York | [DigitalOcean](https://vps.appsail.dev/en/digitalocean/) | Basic Droplet 8GiB | New York | 1 ms | 4 vCPU / 8GB / 160GiB SSD | $48.00 |
| São Paulo | [Hostinger](https://vps.appsail.dev/en/hostinger/) | KVM 2 | São Paulo | 2 ms | 2 vCPU / 8GB / 100GB NVMe | $8.99 |
| London | [Hostinger](https://vps.appsail.dev/en/hostinger/) | KVM 2 | Manchester | 7 ms | 2 vCPU / 8GB / 100GB NVMe | $8.99 |
| Frankfurt | [Hostinger](https://vps.appsail.dev/en/hostinger/) | KVM 2 | Frankfurt | 1 ms | 2 vCPU / 8GB / 100GB NVMe | $8.99 |
| Tokyo | [HostKvm](https://vps.appsail.dev/en/hostkvm/) | Japan Japan-Gold (overseas IP, Tokyo) | Tokyo | 3 ms | 4 vCPU / 8GB / 80GB | $15.00 |
| Tokyo | [Lcayun](https://vps.appsail.dev/en/lcayun/) | Japan BGP Elastic 2 vCPU 8G | Japan | 2 ms | 2 vCPU / 8GB / 30GB | $16.27 |
| Taipei | [HostKvm](https://vps.appsail.dev/en/hostkvm/) | Japan Japan-Gold (overseas IP, Tokyo) | Tokyo | 34 ms | 4 vCPU / 8GB / 80GB | $15.00 |
| Taipei | [Lcayun](https://vps.appsail.dev/en/lcayun/) | Japan BGP Elastic 2 vCPU 8G | Japan | 31 ms | 2 vCPU / 8GB / 30GB | $16.27 |
| Sydney | [DigitalOcean](https://vps.appsail.dev/en/digitalocean/) | Basic Droplet 8GiB | Sydney | 1 ms | 4 vCPU / 8GB / 160GiB SSD | $48.00 |

## 8-City Measured Latency Matrix (Cheapest In-Stock 8GB Plans, ms)

| Vendor | Plan | Specs | Monthly (USD) | LA | NY | SP | LON | FRA | TYO | TPE | SYD |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Hostinger](https://vps.appsail.dev/en/hostinger/) | KVM 2 | 2 vCPU / 8GB / 100GB NVMe | $8.99 | 13 | 9 | 2 | 7 | 1 | 74 | 54 | 102 |
| [RackNerd](https://vps.appsail.dev/en/racknerd/) | 8 GB KVM VPS Special | 7 vCPU / 8GB / 150GB SSD | $10.00 | 1 | 73 | 171 | 136 | 149 | 108 | 147 | 147 |
| [HostKvm](https://vps.appsail.dev/en/hostkvm/) | Japan Japan-Gold (overseas IP, Tokyo) | 4 vCPU / 8GB / 80GB | $15.00 | 117 | 173 | 282 | 242 | 248 | 3 | 34 | 132 |
| [HostKvm](https://vps.appsail.dev/en/hostkvm/) | South Korea KR-Gold (overseas IP, includes mainland optimisation) | 4 vCPU / 8GB / 80GB | $15.00 | 187 | 217 | 317 | 249 | 239 | 33 | 73 | 150 |
| [Lcayun](https://vps.appsail.dev/en/lcayun/) | US CN2 Elastic 2 vCPU 8G | 2 vCPU / 8GB / 30GB | $15.21 | 1 | 65 | 170 | — | 144 | 101 | 152 | 144 |
| [Lcayun](https://vps.appsail.dev/en/lcayun/) | Japan BGP Elastic 2 vCPU 8G | 2 vCPU / 8GB / 30GB | $16.27 | 213 | 261 | 262 | 227 | 226 | 2 | 31 | 127 |
| [Lcayun](https://vps.appsail.dev/en/lcayun/) | South Korea CN2 Elastic 2 vCPU 8G | 2 vCPU / 8GB / 20GB | $17.59 | — | — | — | — | — | — | — | — |
| [RAKsmart](https://vps.appsail.dev/en/raksmart/) | Silicon Valley Enterprise CN2 2 vCPU 8G (traffic billing, 1T) | 2 vCPU / 8GB / 50GB | $18.99 | 11 | 104 | 183 | 138 | 220 | 102 | 139 | 153 |
| [V.PS](https://vps.appsail.dev/en/vpshosting/) | NRT Premium (Cloud KVM, SoftBank) | 8 vCPU / 8GB / 80GB NVMe | $21.30 | 114 | 204 | 268 | 255 | 252 | 1 | 43 | 100 |
| [Lcayun](https://vps.appsail.dev/en/lcayun/) | Singapore Elastic 2 vCPU 8G | 2 vCPU / 8GB / 30GB | $25.34 | 169 | 215 | 353 | 170 | 155 | 68 | 52 | 93 |
| [TmhHost](https://vps.appsail.dev/en/tmhhost/) | US 9929 #6 | 4 vCPU / 8GB / 60GB SSD | $25.78 | 7 | 61 | 173 | 133 | 138 | 99 | 169 | 151 |
| [TmhHost](https://vps.appsail.dev/en/tmhhost/) | US 4837 #6 | 4 vCPU / 8GB / 60GB SSD | $25.78 | 1 | 65 | 172 | 133 | 141 | 113 | 166 | 145 |

## Related Guides on vps.appsail.dev

- Full English Claude Code VPS Guide: [https://vps.appsail.dev/en/guide/claude-code-vps/](https://vps.appsail.dev/en/guide/claude-code-vps/)
- 8GB VPS for AI Agents (OpenClaw, CrewAI, LangChain, n8n): [https://vps.appsail.dev/en/guide/ai-agent/](https://vps.appsail.dev/en/guide/ai-agent/)
- Live Filterable Plan Table: [https://vps.appsail.dev/en/](https://vps.appsail.dev/en/)
