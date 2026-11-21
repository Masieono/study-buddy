# Cheat Sheet — Cables, Connectors, Transceivers & Media (Objectives 1.5, 5.2)

## Copper cabling

| Grade | Example supported Ethernet rate / reach | Notes |
|---|---|---|
| **Cat 5e** | 1 Gbps / 100 m; 2.5 Gbps on suitable channels | Validate existing channels for the target rate |
| **Cat 6** | 1 Gbps / 100 m (10 Gbps to ~55 m) | Reduced crosstalk |
| **Cat 6a** | 10 Gbps / 100 m | Standard 10G copper |
| **Cat 7** | 10 Gbps / 100 m | ISO/IEC shielded cabling class; connector compatibility matters |
| **Cat 8** | 25/40 Gbps / up to 30 m channel | Shielded data-center cabling |

- **UTP** — unshielded twisted pair (common). **STP** — shielded, resists **EMI/RFI**.
- **Plenum** — fire-rated jacket for air-handling spaces.

## Fiber & transceivers

| Item | Meaning |
|---|---|
| **Single-mode (SMF)** | Small core, laser, **long haul** (WAN/backbone) |
| **Multimode (MMF)** | Larger core, LED/VCSEL, short haul (within a building/campus) |
| **Typical fiber reach** | SMF ~10 km+ (e.g., 10GBASE-LR); MMF ~300-400 m at 10G (SR, OM3/OM4) |
| **DAC (twinax)** | Direct-attach copper for **short** 10G+ switch links |
| **SFP / SFP+ / QSFP** | Form factors: SFP commonly 1G; SFP+ commonly 10G; QSFP variants support different aggregate rates (for example QSFP+ 40G, QSFP28 100G) |

## Connectors

| Connector | Used with |
|---|---|
| **RJ45** | Ethernet (twisted pair) |
| **RJ11** | Telephone |
| **SC / LC / ST** | Fiber (SC = square push-pull, LC = small latch, ST = bayonet) |
| **MPO** | Multi-fiber (high-density) |
| **BNC / F-type** | Coaxial (legacy Ethernet / cable TV) |

## Power over Ethernet (PoE)

- Delivers power + data over one cable to APs, cameras, phones.
- **Power budget** — total watts a switch can supply; exceeding it drops devices.
- Watch for **incorrect PoE standard** (802.3af/at/bt) and voltage mismatch.

---

## Cable/interface faults (objective 5.2)

| Fault | Symptom |
|---|---|
| **Attenuation** | Signal weakens over distance |
| **Crosstalk** | Signal bleeds between pairs |
| **EMI/RFI** | External interference corrupts signal |
| **Improper termination** | Wrong pinout / bad crimp — link fails |
| **TX/RX transposed** | Incorrect polarity can prevent a link; distinguish duplex-fiber TX/RX from copper auto-MDI-X |
| **Incorrect cable** | Wrong category/fiber type for the run |
| **CRC errors** | Check cable/connector, interference, and duplex; drop counters can instead indicate congestion |
| **Port "administratively down"** | Port manually disabled in config |
| **Port "error disabled"** | Switch shut the port (e.g., port-security violation) |

## Self-test

Cat 6a at 10G/100 m? · Which fiber for a 10 km WAN link? · Which connector is small and
latch-style? · What causes CRC errors? · TX/RX transposed symptom?
