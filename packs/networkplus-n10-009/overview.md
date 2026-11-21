# Network+ (N10-009) — Master Overview

The readable "spine" of the exam: read it once end-to-end to build the map, then drill in the
study hub. Depth on any topic lives in `guides/`; pure memorization lives in `cheatsheets/`.

**Domain weights:** Concepts **23%** · Implementation **20%** · Operations **19%** ·
Security **14%** · Troubleshooting **24%**.

---

## 1.0 Networking Concepts (23%)

- **OSI model** — 7 layers (Physical → Application); each layer has a PDU, protocols, and
  devices. **Encapsulation**: data → segment → packet → frame → bits. → `guides/osi-model.md`
- **Appliances/apps** — router, switch, firewall, IDS/IPS, load balancer, proxy, NAS, SAN, AP;
  CDN, VPN, QoS, TTL.
- **Cloud** — public/private/hybrid; IaaS/PaaS/SaaS; VPC, security groups, cloud gateways,
  dedicated interconnect, elasticity, multitenancy. → `guides/cloud-and-modern-networking.md`
- **Ports & protocols** — memorize the high-yield set (FTP 21, SSH 22, DNS 53, DHCP 67/68,
  HTTP 80, HTTPS 443, RDP 3389...). → `cheatsheets/ports-and-protocols.md`
- **Media & transceivers** — copper grades, single/multimode fiber, DAC, SFP/QSFP; connectors
  RJ45/LC/SC/ST/BNC. → `cheatsheets/cables-and-connectors.md`
- **Topologies/architectures** — star, mesh, hub-and-spoke; three-tier, collapsed core,
  spine-and-leaf; east-west vs. north-south. → `cheatsheets/osi-and-topologies.md`
- **IPv4 addressing** — CIDR, VLSM, private ranges, APIPA, loopback, subnet math.
  → `guides/subnetting-and-ip-addressing.md`
- **Modern** — SDN/SD-WAN, NFV, VXLAN, zero trust, SASE, IaC, IPv6 (dual stack/tunneling/NAT64).

## 2.0 Network Implementation (20%)

- **Routing** — static vs. dynamic; OSPF/EIGRP/BGP; route selection (prefix length → AD →
  metric); NAT/PAT; FHRP; subinterfaces.
- **Switching** — VLANs (native/voice), 802.1Q trunking, SVIs, STP, link aggregation, duplex,
  MTU/jumbo frames.
- **Wireless** — 802.11 standards, bands/channels (1/6/11), WPA2/WPA3, PSK vs. Enterprise,
  antennas, AP types. → `guides/wireless-networking.md`
- **Physical installations** — IDF/MDF, rack/airflow, power (UPS/PDU), environmental factors.

→ `guides/routing-and-switching.md`

## 3.0 Network Operations (19%)

- **Processes & documentation** — physical/logical/rack/cable diagrams, IPAM, SLA, life-cycle,
  change & configuration management.
- **Monitoring** — SNMP, flow data, packet capture, log aggregation/SIEM, port mirroring.
- **Disaster recovery** — RPO/RTO/MTTR/MTBF, cold/warm/hot sites, active-active/passive.
- **Services** — DHCP (DORA), DNS (records), NTP/PTP/NTS, SLAAC/DHCPv6.
- **Access & management** — console, SSH, GUI, API, VPN.

→ `guides/network-operations.md`, `guides/network-services.md`

## 4.0 Network Security (14%)

- **Concepts** — CIA triad, vulnerability/threat/exploit, encryption, PKI, IAM, MFA, SSO,
  RADIUS/LDAP/SAML/TACACS+, least privilege, RBAC, segmentation.
- **Attacks** — DoS/DDoS, MAC flooding, ARP/DNS poisoning, VLAN hopping, evil twin, on-path,
  social engineering.
- **Defense** — hardening, NAC, port security, 802.1X, ACLs, filtering, zones, screened subnet.

→ `guides/network-security.md`

## 5.0 Network Troubleshooting (24%)

- **Methodology** — identify → theory → test → plan → implement/escalate → verify/prevent → document.
- **Cabling/physical** — attenuation, crosstalk, improper termination, TX/RX transposed,
  CRC/interface counters, PoE budget.
- **Services** — DHCP/DNS failures, routing/mask issues, STP loops.
- **Performance** — congestion, latency, jitter, loss, wireless interference.
- **Tools** — ping, tracert/mtr, ipconfig/ip, nslookup/dig, netstat, arp, tcpdump, nmap, iperf.

→ `guides/network-troubleshooting.md`, `cheatsheets/ordered-procedures.md`

---

## How to study this pack

1. **Read** this overview once to build the map.
2. **Drill** flashcards and the Acronyms/Ports/CLI trainers daily.
3. **Practice** domain-weighted tests; use the weak-area dashboard.
4. **Target** weak objectives with the guides and cheat sheets.
5. **Aim** for consistent 80%+ before booking the exam.

