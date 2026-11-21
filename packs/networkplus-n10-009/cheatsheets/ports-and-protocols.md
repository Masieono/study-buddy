# Cheat Sheet — Ports, Protocols & Traffic Types (Objective 1.4)

Memorize the **port → protocol → purpose** triplets. The exam tests recognition and the
occasional "which port does X use?" question.

> Acronyms are expanded in [`acronyms-glossary.md`](acronyms-glossary.md).

---

## Ports to memorize cold

| Port | Protocol | Transport | Purpose |
|---|---|---|---|
| **20/21** | FTP | TCP | Active-mode server data source / control — unencrypted; passive data uses negotiated ports |
| **22** | SSH / SFTP | TCP | Encrypted remote shell / secure file transfer |
| **23** | Telnet | TCP | Legacy unencrypted remote shell |
| **25** | SMTP | TCP | Server-to-server mail relay |
| **53** | DNS | UDP/TCP | Name resolution; TCP also supports ordinary queries, zone transfers, and truncated-response fallback |
| **67/68** | DHCP | UDP | IP configuration (server/client) |
| **69** | TFTP | UDP | Trivial file transfer (no auth) |
| **80** | HTTP | TCP | Web (unencrypted) |
| **123** | NTP | UDP | Time synchronization |
| **161/162** | SNMP | UDP | Monitoring (161) / traps (162) |
| **389** | LDAP | TCP/UDP | Directory services |
| **443** | HTTPS | TCP / UDP for HTTP/3 | Encrypted web; HTTP/3 uses QUIC |
| **445** | SMB | TCP | Windows file/printer sharing |
| **514** | Syslog | UDP | Centralized logging |
| **587** | SMTP submission (STARTTLS) | TCP | Authenticated submission; N10-009 labels this SMTPS |
| **636** | LDAPS | TCP | LDAP over TLS |
| **1433** | SQL Server | TCP | Microsoft database |
| **3389** | RDP | TCP/UDP | Remote desktop |
| **5060/5061** | SIP / SIP over TLS | TCP/UDP for 5060; TLS over TCP for 5061 | Call signaling |

Also seen: POP3 110, IMAP 143 (and 995/993 for their TLS variants), BGP 179 (TCP).

Port 587 normally upgrades with STARTTLS; implicit TLS submission uses TCP 465. LDAP can also upgrade with STARTTLS on 389.

## Other protocols and IPsec components

| Protocol | What it does |
|---|---|
| **ICMP** | Error/diagnostic messages — used by `ping` and `traceroute` |
| **GRE** | Generic Routing Encapsulation — tunnels traffic |
| **IPsec AH / ESP** | AH provides integrity/authentication; ESP can provide encryption and integrity. They use IP protocol numbers, not TCP/UDP ports |
| **IKE** | Negotiates IPsec keys; UDP 500, with UDP 4500 for NAT traversal/encapsulation as applicable |
| **ARP** | Maps an IPv4 address to a MAC address on the local segment |

## Traffic types

| Type | Meaning |
|---|---|
| **Unicast** | One sender → one receiver |
| **Multicast** | One sender → a group that subscribed (e.g., IPTV) |
| **Broadcast** | One sender → all hosts on the subnet (IPv4 only) |
| **Anycast** | One sender → the **best reachable by routing** of several nodes sharing one address (DNS/CDN) |

---

## Study tips

- Group by function: **remote access** (22/23/3389), **web** (80/443), **mail** (25/587),
  **name/config** (53/67/68), **management** (161/162/514).
- **"Unencrypted = insecure" pairs:** Telnet (23) vs SSH (22) · HTTP (80) vs HTTPS (443) ·
  LDAP (389) vs LDAPS (636) · FTP (21) vs SFTP (22).
- Drill these in the study hub's **Ports & Protocols** trainer and **CLI Tools** tab.

## Self-test (cover the middle column)

`443` → ? · `22` → ? · `53` → ? · `67/68` → ? · `161/162` → ? · `3389` → ? · `5060` → ? · `123` → ?
