# Cheat Sheet — OSI Model, Topologies & Architectures (Objectives 1.1, 1.6)

## The 7 OSI layers

Mnemonic (top → bottom): **"All People Seem To Need Data Processing."** →
**A**pplication · **P**resentation · **S**ession · **T**ransport · **N**etwork · **D**ata link · **P**hysical.

| # | Layer | PDU | What it does | Examples / devices |
|---|---|---|---|---|
| 7 | **Application** | Data | Services to the user | HTTP, DNS, SMTP, FTP |
| 6 | **Presentation** | Data | Format, **encrypt**, compress | Encryption/formatting functions; JPEG, ASCII |
| 5 | **Session** | Data | Start/maintain/stop sessions | Session setup and maintenance |
| 4 | **Transport** | Segment/Datagram | End-to-end delivery, **ports**, reliability | **TCP**, **UDP** |
| 3 | **Network** | Packet | **Logical addressing, routing** | IP, ICMP; **router** |
| 2 | **Data link** | Frame | **MAC addressing**, error detection | Ethernet, 802.1Q; **switch**, **NIC** |
| 1 | **Physical** | Bits | Signaling over the medium | Cables, connectors; **hub**, transceiver |

**TCP/IP model mapping:** Application (7–5) · Transport (4) · Internet (3) · Network Access (2–1).

> **Encapsulation:** data → segment → packet → frame → bits as it descends the stack.

---

## Topologies

| Topology | Description | Notes |
|---|---|---|
| **Star / hub-and-spoke** | Every device connects to a central device | Most common LAN design |
| **Mesh** | Many interconnected paths | Full mesh = maximum redundancy, high cost |
| **Point-to-point** | Two devices directly connected | WAN links |
| **Ring** | Devices in a loop | Legacy; a break can disrupt |
| **Bus** | Shared backbone | Legacy |

## Architectures (data center / enterprise)

| Architecture | Description |
|---|---|
| **Three-tier** | **Core** (fast transit) → **Distribution** (policy/aggregation) → **Access** (end devices) |
| **Collapsed core** | Core + distribution merged (smaller networks) |
| **Spine-and-leaf** | Every leaf/access switch links to every spine; predictable **east-west** latency |
| **Hub-and-spoke (WAN)** | Branch sites connect back to a central site |

## Traffic flows

- **North-south** — traffic entering/leaving the data center (client ↔ server).
- **East-west** — traffic between servers **inside** the data center.

---

## Self-test

1. Which layer routes by IP? · 2. Which layer encrypts and formats? · 3. Where do switches
operate? · 4. Which topology gives predictable east-west latency? · 5. What PDU is at Layer 2?

*(Answers: 3 Network · 6 Presentation · 2 Data link · spine-and-leaf · frame.)*
