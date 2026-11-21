# Deep Dive — Wireless Networking (Objective 2.3)

## IEEE 802.11 standards

| Standard | Band(s) | Key feature |
|---|---|---|
| 802.11a | 5 GHz | Older, less interference |
| 802.11b/g | 2.4 GHz | Legacy |
| 802.11n (Wi-Fi 4) | 2.4 / 5 GHz | **MIMO** |
| 802.11ac (Wi-Fi 5) | 5 GHz | MU-MIMO, wider channels |
| 802.11ax (Wi-Fi 6/6E) | 2.4 / 5 / 6 GHz | **OFDMA**, better density |

PHY rates are theoretical maxima, not guaranteed application throughput or range. Wi-Fi 6E requires 6 GHz hardware and local authorization. Devices sold as 802.11ac often also have compatible 2.4 GHz radios; check actual capabilities and security modes.

## Bands & channels

- **2.4 GHz** — longer range, more interference; non-overlapping channels **1, 6, 11** (conventional North American 20 MHz plan).
- **5 GHz** — more channels, shorter range; **DFS** avoids radar (**802.11h** = DFS + transmit power control; regulatory domains limit channels/power).
- **6 GHz** — Wi-Fi 6E; additional spectrum; range and interference depend on deployment.
- **Band steering** — nudges capable clients to 5/6 GHz.

## Network types

| Type | Description |
|---|---|
| **Infrastructure** | Clients connect through an **AP** |
| **Ad hoc (IBSS)** | Clients connect directly, no AP |
| **Mesh** | Multiple APs interconnect to blanket an area |

## Security (strong → weak)

| Standard | Encryption | Notes |
|---|---|---|
| **WPA3** | AES-based protection | Personal mode uses **SAE** authentication; Enterprise uses 802.1X/EAP |
| **WPA2** | AES (CCMP) | Strong; still common |
| **WPA** | TKIP | Legacy/weak |
| **WEP** | RC4 | Obsolete |

**Authentication modes:**
- **PSK (personal)** — one shared passphrase.
- **Enterprise** — **802.1X/EAP** with per-user credentials via **RADIUS**.

## Access points & antennas

- **Autonomous AP** — self-contained; **Lightweight AP** — managed by a **WLC** (wireless LAN controller).
- **Omnidirectional** — coverage in all directions. **Directional** — focused beam for
  point-to-point or long range.

## Guest access

- **Guest network** — separate **SSID** and **VLAN**, with firewall/ACL policy denying access to internal resources.
- **Captive portal** — web page for guest sign-in/terms; it does not itself encrypt wireless traffic.

## Troubleshooting giveaways

| Symptom | Likely cause |
|---|---|
| Slow, area-specific, peak hours | **Interference / congestion** |
| Too many APs on one channel | **Co-channel interference** |
| Weak signal far from AP | Range/attenuation; add AP or directional antenna |
| "Same SSID, wrong AP" | **Evil twin** (security) |

## Self-test

Non-overlapping 2.4 GHz channels? Strongest Wi-Fi security? PSK vs. Enterprise? What does a
WLC manage? Which antenna for a long point-to-point link?
