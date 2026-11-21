# Deep Dive — Network Services (Objective 3.4)

## DHCP — Dynamic Host Configuration Protocol

Assigns IP configuration automatically (IP, mask, gateway, DNS).

- **DORA** — the four-step exchange: **Discover → Offer → Request → Acknowledge**.
- **Scope** — the pool of addresses the server can lease.
- **Reservation** — a fixed IP associated with a client identifier, commonly based on its MAC address for DHCPv4.
- **Lease** — temporary assignment with a renewal timer.
- **Relay** — forwards DHCP requests across subnets to a central server.
- **Failure modes:** pool **exhaustion** (no addresses left) or an **unreachable** server →
  clients self-assign **APIPA** (`169.254.x.x`).

## DNS — Domain Name System

Resolves names ↔ IP addresses (port **53**).

| Record | Maps |
|---|---|
| **A** | Name → IPv4 |
| **AAAA** | Name → IPv6 |
| **CNAME** | Alias → another name |
| **MX** | Domain → mail server |
| **PTR** | IP → name (reverse lookup) |
| **NS** | Delegates a zone to its authoritative name servers |
| **TXT** | Free-form text; carries **SPF / DKIM / DMARC** email-authentication data |

- **Recursive** resolver queries on the client's behalf; **authoritative** servers hold the zone.
- **Failure symptom:** IPs work but **names fail** → DNS problem.

## Time services

| Protocol | Purpose |
|---|---|
| **NTP** | Clock sync (millisecond accuracy) — critical for logs & certificates |
| **PTP** | Precision Time Protocol (sub-microsecond; industrial/financial) |
| **NTS** | Network Time Security — cryptographically secures NTP |

## IPv6 configuration

- **SLAAC** — hosts build addresses from **router advertisements** (no DHCP needed).
- **DHCPv6** — stateful address assignment or stateless provision of other configuration. Hosts learn default routers from Router Advertisements, not DHCPv6.
- **NAT64** — translation for IPv6-only hosts reaching IPv4.

## Where monitoring fits (bridging to 3.2)

| Tool | Purpose |
|---|---|
| **SNMP** | Poll devices; **traps** push alerts |
| **Syslog** | Centralized log transport |
| **NetFlow / IPFIX** | Flow records |
| **sFlow** | Sampled packet headers and interface counters |
| **SIEM** | Correlate logs and alert |

## Self-test

DHCP DORA order? Which DNS record maps to IPv6? What does a host do if DHCP is unreachable?
Which protocol gives sub-microsecond time? What builds an IPv6 address from router ads?
