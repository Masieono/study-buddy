# Cheat Sheet — Network+ Acronym Decoder (N10-009)

Network+ is acronym-dense: the exam expects you to recognize terms instantly and know what
they *do*, not just what they stand for. This is the canonical acronym list for the pack.
The app's **Reference** tab mirrors a condensed version, and the **Acronyms** drill trainer
tests recall of these.

> Use the trainer: you're shown the full term + what it does; type the acronym.

---

## 1. General concepts, OSI & topologies

| Acronym | Full form | What it means / why it matters |
|---|---|---|
| **OSI** | Open Systems Interconnection | 7-layer reference model (Physical → Application) |
| **PDU** | Protocol Data Unit | The data unit at a given layer (frame, packet, segment) |
| **MTU** | Maximum Transmission Unit | Largest frame payload a link will carry (1500 bytes typical) |
| **MSS** | Maximum Segment Size | Largest TCP payload, derived from MTU |
| **TTL** | Time To Live | Hop limit / cache lifetime; prevents loops and stale data |
| **QoS** | Quality of Service | Prioritizes latency-sensitive traffic (voice, video) |
| **LAN / WAN / MAN / PAN / CAN** | Local / Wide / Metropolitan / Personal / Campus Area Network | Network scopes from smallest to largest |
| **CDN** | Content Delivery Network | Caches content at edge locations to cut latency |
| **NIC** | Network Interface Card | The adapter that connects a host to the network |
| **MAC** | Media Access Control | Layer 2 hardware address; also the sublayer |
| **LLC** | Logical Link Control | Upper sublayer of Layer 2 |
| **AP / WAP** | (Wireless) Access Point | Bridges wireless clients onto the wired LAN |
| **IoT / IIoT** | (Industrial) Internet of Things | Connected devices; IIoT is industrial control |
| **OT / ICS / SCADA** | Operational Technology / Industrial Control System / Supervisory Control and Data Acquisition | Industrial systems; segmented from IT for safety |
| **SDN / SD-WAN** | Software-Defined Networking / SD-WAN | Centralized, software-controlled networking |
| **NFV** | Network Functions Virtualization | Runs network functions as software on standard hardware |
| **ZTA** | Zero Trust Architecture | Never trust, always verify; least privilege |
| **SASE / SSE** | Secure Access Service Edge / Security Service Edge | Converged network + security delivered from the cloud |
| **IaC** | Infrastructure as Code | Manage infrastructure with version-controlled code |
| **VXLAN** | Virtual Extensible LAN | Layer 2 overlay over Layer 3; scales to large data centers |
| **DCI** | Data Center Interconnect | Links separate data centers into one fabric |

---

## 2. Ethernet, switching & routing

| Acronym | Full form | What it means / why it matters |
|---|---|---|
| **VLAN** | Virtual Local Area Network | Logically segments a switch into separate broadcast domains |
| **SVI** | Switch Virtual Interface | Layer 3 interface for a VLAN (routing on a switch) |
| **STP / RSTP / MSTP** | (Rapid / Multiple) Spanning Tree Protocol | Prevents Layer 2 loops by blocking redundant paths |
| **LACP** | Link Aggregation Control Protocol | Bundles links into one logical link for bandwidth/redundancy |
| **NAT / PAT** | Network / Port Address Translation | Rewrites addresses; PAT shares one IP across many hosts |
| **VIP** | Virtual IP | A shared/floating IP used by redundancy or load balancing |
| **FHRP** | First Hop Redundancy Protocol | Umbrella term for HSRP/VRRP/GLBP gateway redundancy |
| **HSRP / VRRP / GLBP** | Hot Standby Router Protocol / Virtual Router Redundancy Protocol / Gateway Load Balancing Protocol | Specific first-hop redundancy protocols |
| **AD** | Administrative Distance | Trustworthiness ranking used to pick between routes |
| **IGP / EGP** | Interior / Exterior Gateway Protocol | Routing within a domain vs. between domains |
| **OSPF** | Open Shortest Path First | Link-state IGP using cost |
| **EIGRP** | Enhanced Interior Gateway Routing Protocol | Cisco-origin advanced distance-vector IGP |
| **BGP** | Border Gateway Protocol | Path-vector EGP; the routing protocol of the Internet |
| **RIP** | Routing Information Protocol | Legacy distance-vector IGP |
| **AS** | Autonomous System | A routing domain managed by one organization |
| **VXLAN/VRF** | Virtual Extensible LAN / Virtual Routing and Forwarding | Overlay segmentation techniques |

---

## 3. IP addressing, ports & protocols

| Acronym | Full form | What it means / why it matters |
|---|---|---|
| **IP** | Internet Protocol | Layer 3 addressing and delivery (IPv4/IPv6) |
| **IPv4 / IPv6** | Internet Protocol version 4 / 6 | 32-bit vs. 128-bit addressing |
| **CIDR** | Classless Inter-Domain Routing | Prefix notation (`/24`) that replaced classful addressing |
| **VLSM** | Variable Length Subnet Mask | Subnets of different sizes in one address space |
| **APIPA** | Automatic Private IP Addressing | `169.254.x.x` self-assignment when DHCP fails |
| **RFC1918** | (IETF) Request for Comments 1918 | The private IPv4 ranges: 10/8, 172.16/12, 192.168/16 |
| **NAT / PAT** | Network / Port Address Translation | Maps private to public addresses |
| **DHCP** | Dynamic Host Configuration Protocol | Automatically assigns IP config (UDP 67/68) |
| **DNS** | Domain Name System | Resolves names to IP addresses (UDP/TCP 53) |
| **TCP / UDP** | Transmission Control Protocol / User Datagram Protocol | Reliable connection-oriented vs. fast connectionless transport |
| **ICMP** | Internet Control Message Protocol | Error/diagnostic messages (used by `ping`, `traceroute`) |
| **GRE** | Generic Routing Encapsulation | Tunneling protocol |
| **IPSec** | Internet Protocol Security | Suite securing IP traffic (AH/ESP/IKE) |
| **AH / ESP** | Authentication Header / Encapsulating Security Payload | IPSec integrity vs. confidentiality components |
| **IKE** | Internet Key Exchange | Negotiates IPSec security associations |
| **SLAAC** | Stateless Address Autoconfiguration | IPv6 hosts self-assign addresses from router ads |
| **NAT64** | Network Address Translation 64 | Translates IPv6 to IPv4 for compatibility |
| **NTP / PTP** | Network Time Protocol / Precision Time Protocol | Clock synchronization (ms vs. sub-ms accuracy) |
| **NTS** | Network Time Security | Cryptographically secures NTP |
| **FTP / SFTP / TFTP** | (Secure/Trivial) File Transfer Protocol | File transfer (21/22/69) |
| **SSH** | Secure Shell | Encrypted remote CLI (22) |
| **Telnet** | (TELetype NETwork) | Legacy unencrypted remote CLI (23) |
| **SMTP / SMTPS** | Simple Mail Transfer Protocol / secure SMTP | Relay 25; submission with STARTTLS 587 (N10-009 calls this SMTPS); implicit TLS submission 465 |
| **HTTP / HTTPS** | Hypertext Transfer Protocol (Secure) | Web traffic (80 / 443) |
| **SNMP** | Simple Network Management Protocol | Device monitoring + traps (161/162) |
| **LDAP / LDAPS** | Lightweight Directory Access Protocol (over SSL) | Directory services (389 / 636) |
| **SMB** | Server Message Block | Windows file/printer sharing (445) |
| **RDP** | Remote Desktop Protocol | Remote graphical access (3389) |
| **SIP** | Session Initiation Protocol | VoIP call setup (5060/5061) |
| **Syslog** | System Logging protocol | Centralized log transport (514) |
| **SQL** | Structured Query Language | Database access (1433) |

---

## 4. Network services & operations

| Acronym | Full form | What it means / why it matters |
|---|---|---|
| **DNS** | Domain Name System | Name resolution (A, AAAA, MX, CNAME, PTR records) |
| **DHCP** | Dynamic Host Configuration Protocol | Leases IP config; relay forwards across subnets |
| **IPAM** | IP Address Management | Tracks IP allocations and subnets |
| **SLA** | Service-Level Agreement | Documented service expectations |
| **RPO** | Recovery Point Objective | Max tolerable data loss (time) |
| **RTO** | Recovery Time Objective | Target time to restore service |
| **MTTR / MTBF** | Mean Time To Repair / Mean Time Between Failures | Repair speed vs. reliability |
| **EOL / EOS** | End of Life / End of Support | Product retirement milestones |
| **SIEM** | Security Information and Event Management | Aggregates and correlates logs |
| **SNMP** | Simple Network Management Protocol | Monitoring; MIB, OIDs, traps, community strings |
| **MIB / OID** | Management Information Base / Object Identifier | SNMP data tree and addressable objects |
| **API** | Application Programming Interface | Programmatic management/automation |

---

## 5. Wireless

| Acronym | Full form | What it means / why it matters |
|---|---|---|
| **WLAN** | Wireless Local Area Network | Wi-Fi network |
| **SSID / BSSID / ESSID** | (Extended/Basic) Service Set Identifier | Network name / AP MAC / whole-network name |
| **WEP / WPA / WPA2 / WPA3** | Wired Equivalent Privacy / Wi-Fi Protected Access | Wireless encryption generations (WEP obsolete) |
| **SAE** | Simultaneous Authentication of Equals | WPA3-Personal authentication and key establishment |
| **PSK** | Pre-Shared Key | Shared-password (personal) Wi-Fi mode |
| **EAP** | Extensible Authentication Protocol | Framework behind enterprise Wi-Fi auth |
| **RADIUS** | Remote Authentication Dial-In User Service | Central AAA server for 802.1X/Wi-Fi |
| **TKIP / AES / CCMP / GCMP** | Temporal Key Integrity Protocol / Advanced Encryption Standard / (Counter Mode) CBC-MAC Protocol / Galois/Counter Mode Protocol | Encryption methods (AES-based are strong; TKIP is legacy) |
| **MIMO / MU-MIMO** | (Multi-User) Multiple-Input Multiple-Output | Multiple antennas for throughput |
| **OFDMA** | Orthogonal Frequency-Division Multiple Access | Wi-Fi 6 efficiency technique |
| **CSMA/CA** | Carrier Sense Multiple Access with Collision Avoidance | How Wi-Fi shares the medium |
| **DFS** | Dynamic Frequency Selection | Avoids radar on 5 GHz channels |
| **RSSI / SNR** | Received Signal Strength Indicator / Signal-to-Noise Ratio | Signal quality metrics |
| **WLC** | Wireless LAN Controller | Central management for lightweight APs |
| **802.11a/b/g/n/ac/ax** | IEEE wireless standards | 2.4/5/6 GHz generations (ax = Wi-Fi 6) |

---

## 6. Security & authentication

| Acronym | Full form | What it means / why it matters |
|---|---|---|
| **AAA** | Authentication, Authorization, Accounting | Core access-control triad |
| **RADIUS / TACACS+** | Remote Authentication Dial-In User Service / Terminal Access Controller Access-Control System Plus | Centralized AAA protocols |
| **LDAP / SAML** | Lightweight Directory Access Protocol / Security Assertion Markup Language | Directory lookup / federated web SSO |
| **MFA** | Multifactor Authentication | Two or more different factor types |
| **SSO** | Single Sign-On | One login for many resources |
| **IAM** | Identity and Access Management | Managing identities and permissions |
| **RBAC** | Role-Based Access Control | Permissions by role |
| **ACL** | Access Control List | Ordered permit/deny rules |
| **NAC** | Network Access Control | Admission control for devices on the network |
| **PKI / CA / CSR / CRL** | Public Key Infrastructure / Certificate Authority / Certificate Signing Request / Certificate Revocation List | Certificate ecosystem |
| **TLS / SSL** | Transport Layer Security / Secure Sockets Layer | Encrypts data in transit (SSL is the legacy name) |
| **IPSec** | Internet Protocol Security | Secures IP traffic (site-to-site VPNs) |
| **VPN** | Virtual Private Network | Encrypted tunnel over an untrusted network |
| **DMZ** | Demilitarized Zone (screened subnet) | Isolated segment for public services |
| **IDS / IPS** | Intrusion Detection / Prevention System | Detects vs. blocks malicious traffic |
| **DLP** | Data Loss Prevention | Stops sensitive data leaving |
| **DoS / DDoS** | (Distributed) Denial of Service | Availability attacks |
| **ARP** | Address Resolution Protocol | Maps IP to MAC (spoofable) |
| **MITM** | Man-in-the-Middle (on-path attack) | Attacker relays/intercepts traffic |
| **CIA** | Confidentiality, Integrity, Availability | The security triad |
| **PCI DSS / GDPR** | Payment Card Industry Data Security Standard / General Data Protection Regulation | Compliance frameworks |
| **BYOD** | Bring Your Own Device | Personal devices on corporate networks |

---

## 7. Cables, media & hardware

| Acronym | Full form | What it means / why it matters |
|---|---|---|
| **UTP / STP** | Unshielded / Shielded Twisted Pair | Copper cabling; STP adds shielding |
| **Cat5e/6/6a/7/8** | Category 5e/6/6a/7/8 | Copper cabling grades (speed/distance) |
| **SMF / MMF** | Single-Mode / Multimode Fiber | Long-haul vs. short-haul fiber |
| **DAC** | Direct Attach Copper | Short-range twinax cabling for switches |
| **RJ45 / RJ11** | Registered Jack 45 / 11 | Ethernet vs. telephone connectors |
| **BNC / F-type** | Bayonet Neill-Concelman / F-connector | Coaxial connectors |
| **SC / LC / ST / MPO** | Subscriber / Local / Straight Tip Connector / Multi-fiber Push-On | Fiber connectors |
| **SFP / QSFP** | (Quad) Small Form-factor Pluggable | Hot-swappable transceivers |
| **PoE** | Power over Ethernet | Power + data over one cable |
| **EMI / RFI** | Electromagnetic / Radio-Frequency Interference | Noise sources for cabling |
| **UPS / PDU** | Uninterruptible Power Supply / Power Distribution Unit | Battery backup / power distribution |
| **ESD** | Electrostatic Discharge | Static damage; control with straps/humidity |
| **IDF / MDF** | Intermediate / Main Distribution Frame | Wiring closets / main cross-connect |
| **TIA/EIA** | Telecommunications Industry Association / Electronic Industries Alliance | Cabling standards bodies |

---

## 8. Monitoring, capture & diagnostics

| Acronym | Full form | What it means / why it matters |
|---|---|---|
| **SNMP** | Simple Network Management Protocol | Polls devices; traps push alerts |
| **MIB / OID** | Management Information Base / Object Identifier | SNMP's data tree and its addressable nodes |
| **SIEM** | Security Information and Event Management | Central log correlation and alerting |
| **Syslog** | System Logging protocol | Standard log transport (UDP 514) |
| **NetFlow / sFlow / IPFIX** | (Sampled) Flow / IP Flow Information Export | Flow-level traffic telemetry |
| **SPAN** | Switched Port Analyzer (port mirroring) | Copies port traffic to a monitor |
| **TAP** | Test Access Point | Inline device that copies traffic for capture |
| **OTDR** | Optical Time-Domain Reflectometer | Locates faults in fiber |
| **TDR** | Time-Domain Reflectometer | Locates faults in copper |
| **IDS / IPS** | Intrusion Detection / Prevention System | Detects or blocks malicious traffic |
| **NMS** | Network Management System | Platform for monitoring devices |

### Common diagnostic commands (not acronyms)

`ping` · `tracert` (Windows) / `traceroute` (Linux/macOS) · `ipconfig` (Windows) / `ifconfig` / `ip` (Linux) ·
`nslookup` / `dig` · `netstat` / `ss` · `arp` · `pathping` · `mtr` · `tcpdump` · `nmap` · `curl` · `iperf`.
See the CLI cheat sheet for what each does.

---

> **Maintenance:** this file is the canonical acronym list. Add new acronyms here as content is
> authored, and keep the app's Reference-tab "Acronym decoder" section in sync.



