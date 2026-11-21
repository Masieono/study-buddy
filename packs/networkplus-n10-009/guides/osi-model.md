# Deep Dive — The OSI Model (Objective 1.1)

The **Open Systems Interconnection (OSI)** model is a 7-layer framework that describes how data
moves from an application on one host to an application on another. Network+ tests layer
**identification** and mapping protocols/devices to layers.

> Mnemonic (top → bottom): **"All People Seem To Need Data Processing."**

## The layers

| # | Layer | PDU | Job | Examples | Devices |
|---|---|---|---|---|---|
| 7 | **Application** | Data | User-facing services | HTTP, DNS, SMTP, FTP, SIP | — |
| 6 | **Presentation** | Data | Format, **encrypt/decrypt**, compress | Encryption/formatting functions; JPEG, ASCII | — |
| 5 | **Session** | Data | Start/maintain/end sessions | Session setup and maintenance | — |
| 4 | **Transport** | Segment/Datagram | End-to-end delivery, **ports**, reliability | **TCP**, **UDP** | — |
| 3 | **Network** | Packet | **Logical addressing & routing** | IP, ICMP, IPSec | **Router**, L3 switch |
| 2 | **Data link** | Frame | **MAC addressing**, framing, error detection | Ethernet, 802.1Q, ARP* | **Switch**, **NIC**, bridge, AP |
| 1 | **Physical** | Bits | Signaling over the medium | Cables, connectors, pins | **Hub**, repeater, transceiver |

\* ARP bridges L2/L3; the exam usually places it at Layer 2/3.

These are conceptual functions: real protocols can span layers, and encryption also exists at other layers (for example IPsec and link encryption).

## TCP/IP model mapping

| TCP/IP layer | OSI layers |
|---|---|
| Application | 7, 6, 5 |
| Transport | 4 |
| Internet | 3 |
| Network Access (Link) | 2, 1 |

## Encapsulation

As data descends the stack it is wrapped: **data → segment → packet → frame → bits**. The
receiving host reverses this (de-encapsulation).

## Using OSI to troubleshoot

- **Bottom-up** — start at Layer 1 (cable/link) and work up. Good for "no connectivity."
- **Top-down** — start at Layer 7 (app) and work down. Good for "one app fails."
- **Divide and conquer** — start at Layer 3/4 and move up or down based on findings.

## Scenario giveaways

| Clue | Layer |
|---|---|
| "MAC address", "frame", "switch", "VLAN" | 2 |
| "IP address", "route", "router", "ping" | 3 |
| "port", "TCP/UDP", "segment" | 4 |
| "encryption", "file format" | 6 |
| "cable", "connector", "signal" | 1 |

## Self-test

Which layer routes by IP? Which layer encrypts? Where do switches operate? What PDU is at
Layer 2? Which layers make up the TCP/IP application layer?
