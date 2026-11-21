# CompTIA Network+ (N10-009) — Objective Map & Coverage Tracker

> **Exam:** CompTIA Network+ — exam code **N10-009** (objectives document version 4.0; exam version **V9**).
> **Format:** Maximum of **90 questions** — multiple-choice + **performance-based questions (PBQs)**. **90 minutes.**
> **Passing score:** **720 / 900** (scaled). Recommended experience: 9–12 months in IT networking.
> **Scope note:** This pack targets **N10-009** only — not the retired N10-008.

## Domain weights

| # | Domain | Weight |
|---|--------|-------:|
| 1.0 | Networking Concepts | **23%** |
| 2.0 | Network Implementation | **20%** |
| 3.0 | Network Operations | **19%** |
| 4.0 | Network Security | **14%** |
| 5.0 | Network Troubleshooting | **24%** |

Troubleshooting is the heaviest domain and Concepts is second — budget study time accordingly.

---

## How to use this file

Mark your confidence as you go and update the `Status` column so the next round of work
can be aimed at the weakest areas:

- ⬜ Not started
- 🟡 Reviewed, shaky
- 🟢 Confident

The interactive **`index.html`** study hub tracks your *measured* accuracy per objective
automatically — combine that data with this self-rating to decide where to go deeper.

---

## 1.0 Networking Concepts (23%)

| Obj | Title | Key topics | Status |
|-----|-------|-----------|:------:|
| 1.1 | Explain concepts related to the OSI reference model | Layers 1–7: Physical, Data link, Network, Transport, Session, Presentation, Application; encapsulation; mapping protocols/devices to layers | ⬜ |
| 1.2 | Compare and contrast networking appliances, applications, and functions | Router, switch, firewall, IDS/IPS, load balancer, proxy, NAS, SAN, wireless AP/controller; physical vs. virtual appliances; applications: CDN, VPN, QoS, TTL | ⬜ |
| 1.3 | Summarize cloud concepts and connectivity options | NFV, VPC, network security groups/lists, cloud gateways (internet/NAT), Direct Connect; deployment models public/private/hybrid; service models SaaS/IaaS/PaaS; elasticity, multitenancy, VPN | ⬜ |
| 1.4 | Explain common networking ports, protocols, services, and traffic types | FTP 20/21, SFTP 22, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, TFTP 69, HTTP 80, NTP 123, SNMP 161/162, LDAP 389, HTTPS 443, SMB 445, Syslog 514, SMTP submission/STARTTLS 587 (labeled SMTPS in the blueprint), LDAPS 636, SQL 1433, RDP 3389, SIP 5060/5061; IP types ICMP/TCP/UDP/GRE/IPSec (AH/ESP/IKE); unicast/multicast/anycast/broadcast | ⬜ |
| 1.5 | Compare and contrast transmission media and transceivers | Wireless 802.11/cellular/satellite; wired 802.3, single-mode vs. multimode fiber, DAC, twinaxial, coaxial, plenum vs. non-plenum; transceivers Ethernet/Fibre Channel (FC), SFP/QSFP, bidirectional (BiDi), CWDM/DWDM multiplexing; connectors SC/LC/ST/MPO/RJ11/RJ45/F-type/BNC | ⬜ |
| 1.6 | Compare and contrast network topologies, architectures, and types | Mesh, hybrid, star/hub-and-spoke, point-to-point, three-tier (core/distribution/access), collapsed core, spine-and-leaf; east-west vs. north-south traffic flows | ⬜ |
| 1.7 | Given a scenario, use appropriate IPv4 network addressing | Public vs. private, APIPA, RFC1918, loopback/localhost, VLSM, CIDR, address classes A–E; subnetting math | ⬜ |
| 1.8 | Summarize evolving use cases for modern network environments | SDN/SD-WAN, VXLAN, DCI (Layer 2 encapsulation), zero trust architecture, SASE/SSE, IaC (playbooks, config drift, source control), IPv6 addressing (tunneling, dual stack, NAT64) | ⬜ |

---

## 2.0 Network Implementation (20%)

| Obj | Title | Key topics | Status |
|-----|-------|-----------|:------:|
| 2.1 | Explain characteristics of routing technologies | Static vs. dynamic routing; BGP, EIGRP, OSPF; route selection (administrative distance, prefix length, metric); NAT/PAT; FHRP/VIP; subinterfaces | ⬜ |
| 2.2 | Given a scenario, configure switching technologies and features | VLANs (data, SVI, native, voice), 802.1Q tagging, interface configuration, link aggregation, duplex, spanning tree, MTU, jumbo frames | ⬜ |
| 2.3 | Given a scenario, select and configure wireless devices and technologies | Non-overlapping channels, regulatory impacts (802.11h), frequency options, band steering, SSID/BSSID/ESSID, network types (mesh, ad hoc, point-to-point, infrastructure), WPA2/WPA3, guest networks, captive portals, PSK vs. Enterprise auth, antennas, autonomous vs. lightweight AP | ⬜ |
| 2.4 | Explain important factors of physical installations | IDF/MDF locations, rack size, port-side exhaust/intake, patch panel, cabling; power (UPS, redundancy); environmental factors (temperature, humidity, airflow) | ⬜ |

---

## 3.0 Network Operations (19%)

| Obj | Title | Key topics | Status |
|-----|-------|-----------|:------:|
| 3.1 | Explain the purpose of organizational processes and procedures | Documentation (physical/logical/rack/cable/network diagrams by layer, asset inventory, IPAM, SLA, wireless survey/heat map); life-cycle (EOL/EOS, software mgmt, decommissioning); change management (request tracking); configuration management (production/backup/baseline) | ⬜ |
| 3.2 | Given a scenario, use network monitoring technologies | SNMP (traps, MIB, versions, community strings, auth), flow data, packet capture, anomaly alerting, log aggregation (syslog, SIEM), API integration, port mirroring, network discovery; traffic/performance/availability/configuration monitoring | ⬜ |
| 3.3 | Explain disaster recovery (DR) concepts | RPO, RTO, MTTR, MTBF; cold/warm/hot sites; active-active vs. active-passive; testing (tabletop exercises) | ⬜ |
| 3.4 | Given a scenario, implement IPv4 and IPv6 network services | DHCP, SLAAC, DNS, NTP, PTP, NTS; scopes, reservations, relay, and record types | ⬜ |
| 3.5 | Compare and contrast network access and management methods | VPNs, SSH, GUI, API, console access | ⬜ |

---

## 4.0 Network Security (14%)

| Obj | Title | Key topics | Status |
|-----|-------|-----------|:------:|
| 4.1 | Explain the importance of basic network security concepts | Logical security (data in transit/at rest, PKI/certificates, IAM: authentication, MFA, SSO, RADIUS, LDAP, SAML, TACACS+, time-based auth, authorization, least privilege, RBAC, geofencing); physical security (cameras, locks); deception (honeypot/honeynet); terminology (vulnerability, threat, exploit, CIA triad); security risk assessments (threat, vulnerability, penetration testing, posture); audits/compliance (data locality, PCI DSS, GDPR); segmentation (IoT/IIoT, SCADA/ICS/OT, guest, BYOD) | ⬜ |
| 4.2 | Summarize various types of attacks and their impact to the network | DoS/DDoS, VLAN hopping, MAC flooding, ARP poisoning/spoofing, DNS poisoning/spoofing, rogue devices/services, evil twin, on-path, social engineering (phishing, dumpster diving, shoulder surfing, tailgating), malware | ⬜ |
| 4.3 | Given a scenario, apply network security features, defense techniques, and solutions | Device hardening (disable unused ports/services, change default passwords), NAC (port security, 802.1X, MAC filtering), key management, ACLs, URL/content filtering, trusted vs. untrusted zones, screened subnet, security rules | ⬜ |

---

## 5.0 Network Troubleshooting (24%)

| Obj | Title | Key topics | Status |
|-----|-------|-----------|:------:|
| 5.1 | Explain the troubleshooting methodology | Identify the problem → establish a theory of probable cause → test the theory → establish a plan of action → implement the solution or escalate → verify full functionality + preventive measures → document findings, actions, and outcomes | ⬜ |
| 5.2 | Given a scenario, troubleshoot common cabling and physical interface issues | Incorrect cable, signal degradation (crosstalk, interference, attenuation), improper termination, TX/RX transposed; interface counters (CRC, drops), port status (error disabled, administratively down); hardware (PoE power budget/standard, transceiver mismatch/signal strength) | ⬜ |
| 5.3 | Given a scenario, troubleshoot common issues with network services | Switching issues (STP, network loops, root bridge, VLAN assignment, ACLs), routing issues (routing table, default routes), address pool exhaustion, incorrect gateway/IP/subnet mask | ⬜ |
| 5.4 | Given a scenario, troubleshoot common performance issues | Congestion, latency, packet loss, wireless interference, bandwidth saturation | ⬜ |
| 5.5 | Given a scenario, use the appropriate tool or protocol to solve networking issues | Protocol analyzers, command-line tools (ping, traceroute/tracert, ipconfig/ifconfig/ip, nslookup/dig, netstat, arp, route, hostname, tcpdump, nmap), platform show commands (interface, config, route), cable testers, Wi-Fi analyzers, speed/latency tests | ⬜ |

---

*Objective titles and key-topic clusters follow the official CompTIA Network+ N10-009 Exam Objectives (document version 4.0). Always confirm final details against the current official objectives PDF.*

