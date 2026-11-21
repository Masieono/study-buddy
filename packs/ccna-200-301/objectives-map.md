# CCNA 200-301 v1.1 — Objective Map & Coverage Tracker

> **Exam:** Cisco CCNA 200-301 v1.1 — Implementing and Administering Cisco Solutions.
> **Format:** 120 minutes, multiple choice + drag-and-drop + performance-based questions.
> **Cost/validity:** US$300 · 3 years. **v1.1 ends 2 Feb 2027; v2.0 starts 3 Feb 2027.**
>
> Mark each objective: ⬜ not started · 🟡 reviewed, shaky · 🟢 confident. Combine this with
> the in-app dashboard, which measures accuracy per objective automatically.

## Domain weights

| # | Domain | Weight |
|---|---|---:|
| 1.0 | Network Fundamentals | 20% |
| 2.0 | Network Access | 20% |
| 3.0 | IP Connectivity | 25% |
| 4.0 | IP Services | 10% |
| 5.0 | Security Fundamentals | 15% |
| 6.0 | Automation and Programmability | 10% |

## 1.0 Network Fundamentals (20%)

| Obj | Title | Key topics | Status |
|---|---|---|---|
| 1.1 | Explain the role and function of network components | Routers, L2/L3 switches, NGFW/IPS, APs, controllers, endpoints, servers | ⬜ |
| 1.2 | Describe network topology architectures | Two-tier, three-tier, spine-leaf, WAN, SOHO, on-prem/cloud, east-west | ⬜ |
| 1.3 | Compare physical interface and cabling types | SMF/MMF/copper, Ethernet shared media/point-to-point, PoE, connectors | ⬜ |
| 1.4 | Identify interface and cable issues | Collisions, CRC errors, duplex/speed mismatch, attenuation | ⬜ |
| 1.5 | Compare TCP to UDP | Handshake, reliability, overhead, real-time traffic, common apps | ⬜ |
| 1.6 | Configure and verify IPv4 addressing and subnetting | Masks, host counts, network/broadcast, VLSM, CIDR | ⬜ |
| 1.7 | Describe the need for private IPv4 addressing | RFC 1918, APIPA, loopback, NAT | ⬜ |
| 1.8 | Configure and verify IPv6 addressing and prefix | 128-bit format, compression, /64, SLAAC, NDP | ⬜ |
| 1.9 | Compare IPv6 address types | Global unicast, unique local, link-local, anycast, multicast, EUI-64 | ⬜ |
| 1.10 | Verify IP parameters for client OS | Windows, macOS, Linux commands and gateway/subnet checks | ⬜ |
| 1.11 | Describe wireless principles | Non-overlapping channels, SSID, RF, encryption, channel width | ⬜ |
| 1.12 | Explain virtualization fundamentals | Type 1/2 hypervisors, containers, VRFs | ⬜ |
| 1.13 | Describe switching concepts | MAC learning/aging, flooding, MAC table, broadcast domains | ⬜ |

## 2.0 Network Access (20%)

| Obj | Title | Key topics | Status |
|---|---|---|---|
| 2.1 | Configure and verify VLANs spanning multiple switches | Access/data/voice VLANs, default VLAN, inter-VLAN routing | ⬜ |
| 2.2 | Configure and verify interswitch connectivity | Trunks, 802.1Q, native VLAN, allowed VLANs, router-on-a-stick | ⬜ |
| 2.3 | Configure and verify L2 discovery protocols | CDP, LLDP, neighbor verification, information disclosure | ⬜ |
| 2.4 | Configure and verify L2/L3 EtherChannel | LACP, PAgP, static, member requirements, verification | ⬜ |
| 2.5 | Interpret Rapid PVST+ operations | Root bridge/port, designated/alternate, states, PortFast, root/loop/BPDU guard and filter | ⬜ |
| 2.6 | Compare Cisco wireless architectures and AP modes | Autonomous, lightweight/WLC, FlexConnect, monitor, CAPWAP | ⬜ |
| 2.7 | Describe WLAN physical infrastructure | AP/WLC connections, access/trunk ports, LAG, PoE | ⬜ |
| 2.8 | Describe network device management access | Console, Telnet, SSH, HTTPS, AAA, cloud-managed | ⬜ |
| 2.9 | Interpret the wireless LAN GUI configuration | WLAN creation, security settings, QoS profiles, advanced settings, VLAN mapping | ⬜ |

## 3.0 IP Connectivity (25%)

| Obj | Title | Key topics | Status |
|---|---|---|---|
| 3.1 | Interpret routing table components | Codes, prefix/mask, next hop, AD, metric, gateway of last resort | ⬜ |
| 3.2 | Determine the default forwarding decision | Longest match, AD, metric, ECMP, floating static | ⬜ |
| 3.3 | Configure and verify IPv4/IPv6 static routing | Default, network, host, floating static, verification | ⬜ |
| 3.4 | Configure and verify single-area OSPFv2 | Adjacency, timers, router ID, DR/BDR, cost, passive interfaces | ⬜ |
| 3.5 | Describe FHRP purpose and concepts | HSRP, VRRP, GLBP, virtual IP/MAC, preemption | ⬜ |

## 4.0 IP Services (10%)

| Obj | Title | Key topics | Status |
|---|---|---|---|
| 4.1 | Configure and verify inside source NAT | Static, pool, PAT overload, inside/outside roles, verification | ⬜ |
| 4.2 | Configure and verify NTP client/server | UDP 123, stratum, synchronization verification | ⬜ |
| 4.3 | Explain DHCP and DNS roles | DORA, options, records, relay, name resolution | ⬜ |
| 4.4 | Explain SNMP in network operations | Manager/agent/MIB, polls, traps, v3 security | ⬜ |
| 4.5 | Describe syslog facilities and levels | Severity 0–7, logging host, trap level | ⬜ |
| 4.6 | Configure and verify DHCP client and relay | `ip address dhcp`, `ip helper-address`, cross-subnet relay | ⬜ |
| 4.7 | Explain QoS per-hop behavior | Classification, marking, queuing, congestion, policing, shaping | ⬜ |
| 4.8 | Configure devices for remote access using SSH | Hostname/domain, RSA keys, local user, VTY transport, verification | ⬜ |
| 4.9 | Describe TFTP/FTP capabilities | UDP 69 vs TCP 20/21, authentication, IOS/config transfer | ⬜ |

## 5.0 Security Fundamentals (15%)

| Obj | Title | Key topics | Status |
|---|---|---|---|
| 5.1 | Define key security concepts | Threats, vulnerabilities, exploits, mitigations, CIA, least privilege | ⬜ |
| 5.2 | Describe security program elements | Awareness training, physical access, policies, incident response | ⬜ |
| 5.3 | Configure device access control with local passwords | enable secret, username secret, login local, line passwords | ⬜ |
| 5.4 | Describe password policy elements and alternatives | Length/complexity/history/lockout, MFA, certificates, biometrics | ⬜ |
| 5.5 | Describe IPsec remote access and site-to-site VPNs | IPsec ESP/AH, IKE, client VPN, site-to-site, GRE | ⬜ |
| 5.6 | Configure and verify ACLs | Standard/extended ranges, wildcards, placement, implicit deny | ⬜ |
| 5.7 | Configure Layer 2 security features | Port security, DHCP snooping, DAI, BPDU/Root Guard | ⬜ |
| 5.8 | Differentiate AAA concepts | Authentication, authorization, accounting, RADIUS, TACACS+ | ⬜ |
| 5.9 | Describe wireless security protocols | WPA/WPA2/WPA3, PSK vs 802.1X, TKIP/CCMP/GCMP, PMF | ⬜ |
| 5.10 | Configure and verify WLAN in the GUI using WPA2 PSK | SSID, interface mapping, WPA2/PSK, enable, verify | ⬜ |

## 6.0 Automation and Programmability (10%)

| Obj | Title | Key topics | Status |
|---|---|---|---|
| 6.1 | Explain how automation impacts network management | Consistency, speed, IaC, version control, risk | ⬜ |
| 6.2 | Compare traditional and controller-based networking | Control/data plane, northbound/southbound APIs | ⬜ |
| 6.3 | Describe controller-based/SDN architecture | Underlay/overlay, fabric, VXLAN, SD-Access nodes | ⬜ |
| 6.4 | Explain generative and predictive AI and machine learning in network operations | Predictive forecasting, anomaly detection, generative drafting, human validation | ⬜ |
| 6.5 | Describe REST-based APIs | Authentication types, CRUD, HTTP verbs, status codes, data encoding | ⬜ |
| 6.6 | Recognize Ansible and Terraform capabilities | Agentless automation, YAML playbooks, HCL, declarative IaC, idempotency | ⬜ |
| 6.7 | Recognize components of JSON-encoded data | Objects, arrays, keys, strings, numbers, booleans, null | ⬜ |
