# CCNA 200-301 v1.1 — Coverage Matrix

Canonical scope: **Cisco CCNA 200-301 v1.1 official exam topics** (PDF dated 16 April 2024:
<https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf>).
Counts describe coverage, not mastery. This is an initial build, intended to grow from the
in-app weak-area data.

## Bank shape

| Domain | Weight | Questions | Objectives |
|---|---:|---:|---:|
| 1.0 Network Fundamentals | 20% | 69 | 13 |
| 2.0 Network Access | 20% | 54 | 9 |
| 3.0 IP Connectivity | 25% | 36 | 5 |
| 4.0 IP Services | 10% | 33 | 9 |
| 5.0 Security Fundamentals | 15% | 48 | 10 |
| 6.0 Automation and Programmability | 10% | 36 | 7 |
| **Total** | **100%** | **276** | **53** |

All 276 questions are scored. Difficulty mix: **117 foundation, 142 exam-style, 17 challenge**.
Balanced selection targets 25/60/15 and can draw challenge items in every domain that has them.

## Per-objective coverage

| Objective | Topic | Questions | Cards |
|---|---|---:|---:|
| 1.1 | Network components and PoE | 9 | 3 |
| 1.2 | Topology architectures | 5 | 2 |
| 1.3 | Physical interfaces and cabling | 4 | 1 |
| 1.4 | Interface and cable issues | 4 | 2 |
| 1.5 | TCP versus UDP | 4 | 2 |
| 1.6 | IPv4 addressing and subnetting | 10 | 2 |
| 1.7 | Private IPv4 addressing | 4 | 2 |
| 1.8 | IPv6 addressing and prefixes | 6 | 2 |
| 1.9 | IPv6 address types | 4 | 2 |
| 1.10 | Client OS IP parameters | 4 | 2 |
| 1.11 | Wireless principles | 6 | 2 |
| 1.12 | Virtualization fundamentals | 4 | 2 |
| 1.13 | Switching concepts | 5 | 2 |
| 2.1 | VLANs across switches | 6 | 2 |
| 2.2 | Interswitch connectivity and trunking | 6 | 2 |
| 2.3 | CDP and LLDP | 4 | 2 |
| 2.4 | EtherChannel and LACP | 6 | 2 |
| 2.5 | Rapid PVST+ and STP protections | 9 | 2 |
| 2.6 | Wireless architectures and AP modes | 5 | 2 |
| 2.7 | WLAN physical infrastructure | 4 | 2 |
| 2.8 | Device management access | 6 | 2 |
| 2.9 | Wireless LAN GUI configuration | 8 | 4 |
| 3.1 | Routing table components | 7 | 2 |
| 3.2 | Router forwarding decisions | 7 | 2 |
| 3.3 | Static routing | 8 | 2 |
| 3.4 | Single-area OSPFv2 | 10 | 2 |
| 3.5 | First hop redundancy protocols | 4 | 2 |

| 4.1 | Inside source NAT | 6 | 2 |
| 4.2 | NTP | 3 | 2 |
| 4.3 | DHCP and DNS roles | 4 | 2 |
| 4.4 | SNMP | 3 | 2 |
| 4.5 | Syslog facilities and levels | 3 | 2 |
| 4.6 | DHCP client and relay | 3 | 2 |
| 4.7 | QoS per-hop behavior | 4 | 2 |
| 4.8 | SSH remote access | 4 | 2 |
| 4.9 | TFTP and FTP | 3 | 2 |
| 5.1 | Key security concepts | 5 | 2 |
| 5.2 | Security program elements | 3 | 2 |
| 5.3 | Local password access control | 4 | 2 |
| 5.4 | Password policy and alternatives | 4 | 2 |
| 5.5 | IPsec VPNs | 4 | 2 |
| 5.6 | Access control lists | 7 | 2 |
| 5.7 | Layer 2 security features | 5 | 2 |
| 5.8 | AAA concepts | 4 | 2 |
| 5.9 | Wireless security protocols | 9 | 4 |
| 5.10 | WLAN GUI with WPA2 PSK | 3 | 2 |
| 6.1 | Automation impact | 4 | 2 |
| 6.2 | Traditional versus controller-based | 4 | 2 |
| 6.3 | Controller-based and SDN architecture | 9 | 2 |
| 6.4 | Generative/predictive AI and ML | 4 | 2 |
| 6.5 | REST-based APIs | 7 | 2 |
| 6.6 | Ansible and Terraform | 4 | 2 |
| 6.7 | JSON components | 4 | 2 |

Note: objectives 2.9 and 5.9 carry four flashcards each because the former separate wireless
GUI/security objectives were consolidated into the official v1.1 numbering. Objective 1.3 has
one card because PoE content moved to 1.1.h.

## Interactive content

- **110 flashcards**, mostly two per objective (2.9/5.9 have four; 1.3 has one), scheduled with SM-2.
- **15 PBQs**: five ordering drills (DHCP, OSPF states, VLAN provisioning, SSH, PAT) and ten
  matching drills (IPv6 types, AD values, ACL wildcards, subnet masks, STP roles, device roles,
  wireless security, syslog levels, automation terms, OSPF terms).
- **4 trainers, 122 items**: 38 IOS commands, 27 ports, 37 acronyms, 20 subnetting answers.
- **12 reference sections**: blueprint, subnetting table, route selection, VLAN/STP, OSPF, IPv6,
  ports, security/ACLs, wireless, automation, IOS commands, and exam-day strategy.

## Known limits and next steps

1. **Challenge depth is thin.** There are 17 challenge items; add multi-step troubleshooting and
   configuration scenarios, especially for 3.x and 5.x.
2. **PBQs are ordering/matching, not a full exam simulator.** Add configuration and
   interpretation PBQs with realistic exhibit text.
3. **Question counts are baseline.** Expand IP Connectivity (the heaviest domain) and the
   lower-count objectives such as 4.2, 4.4, 4.5, 4.6, and 4.9 first.
4. **v1.1 boundary.** Cisco's v2.0 blueprint begins on 3 February 2027 with a five-domain
   structure; re-map the objectives before using this matrix for v2.0.
5. **Independent review.** Questions were authored for this pack and structurally validated;
   they have not had a second-party technical review.
