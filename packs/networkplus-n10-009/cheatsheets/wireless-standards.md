# Cheat Sheet — Wireless Standards & Security (Objective 2.3)

## IEEE 802.11 standards

| Standard | Band(s) | Max (nominal) | Notes |
|---|---|---|---|
| **802.11a** | 5 GHz | 54 Mbps | Older; less interference |
| **802.11b** | 2.4 GHz | 11 Mbps | Legacy |
| **802.11g** | 2.4 GHz | 54 Mbps | Backward-compatible with b |
| **802.11n (Wi-Fi 4)** | 2.4 / 5 GHz | 600 Mbps | Introduced **MIMO** |
| **802.11ac (Wi-Fi 5)** | 5 GHz | ~6.9 Gbps | MU-MIMO, wider channels |
| **802.11ax (Wi-Fi 6/6E)** | 2.4 / 5 / **6 GHz** | ~9.6 Gbps | **OFDMA**, better density |

PHY rates are theoretical maxima, not guaranteed application throughput or range. Wi-Fi 6E requires 6 GHz hardware and local authorization. Devices sold as 802.11ac often also have compatible 2.4 GHz radios; check actual capabilities and security modes.

## Bands & channels

- **2.4 GHz** — longer range, more interference; non-overlapping channels are **1, 6, 11** (conventional North American 20 MHz plan).
- **5 GHz** — more channels, shorter range; some channels need **DFS** (radar avoidance).
- **6 GHz** — Wi-Fi 6E; lots of additional spectrum; range and interference depend on deployment.
- **Band steering** — encourages capable clients to 5/6 GHz to reduce 2.4 GHz congestion.

## Security standards (strongest → weakest)

| Standard | Encryption | Notes |
|---|---|---|
| **WPA3** | AES-based protection | Personal mode uses **SAE** authentication; Enterprise uses 802.1X/EAP |
| **WPA2** | AES (CCMP) | Strong; still common |
| **WPA** | TKIP | Legacy/weak |
| **WEP** | RC4 | Obsolete — do not use |
| **Open** | none | No security |

- **PSK (personal)** — one shared passphrase for all users.
- **Enterprise (802.1X/EAP)** — each user authenticates via a **RADIUS** server.

## Other key terms

| Term | Meaning |
|---|---|
| **SSID / BSSID / ESSID** | Network name / identifier of a basic service set (usually a radio MAC) / SSID shared across an extended service set |
| **Infrastructure mode** | Clients connect via an AP |
| **Ad hoc (IBSS)** | Clients connect directly, no AP |
| **Mesh** | Multiple APs interconnect to blanket an area |
| **Omnidirectional** | Signal in all directions (general coverage) |
| **Directional** | Focused beam (point-to-point / long range) |
| **Captive portal** | Web page for guest sign-in/terms |
| **RSSI / SNR** | Signal strength / signal-to-noise ratio |

---

## Self-test

1. Non-overlapping 2.4 GHz channels? · 2. Strongest Wi-Fi security? · 3. Which mode
authenticates each user via RADIUS? · 4. Which standard added OFDMA? · 5. Omnidirectional vs
directional — which for a long point-to-point link?

*(Answers: 1, 6, 11 · WPA3 · Enterprise/802.1X · 802.11ax · directional.)*
