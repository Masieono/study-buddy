# CCNA Ports and Protocols Cheat Sheet

## TCP

| Port | Service | Notes |
|---:|---|---|
| 20 | FTP data | Active-mode data channel |
| 21 | FTP control | Commands and replies |
| 22 | SSH / SFTP | Encrypted remote access and file transfer |
| 23 | Telnet | Cleartext; avoid |
| 25 | SMTP | Mail transfer |
| 53 | DNS | Also UDP |
| 80 | HTTP | Unencrypted web |
| 110 | POP3 | Mail retrieval |
| 143 | IMAP | Mail retrieval |
| 443 | HTTPS | TLS-protected web |
| 445 | SMB | Windows file/printer sharing |
| 636 | LDAPS | LDAP over TLS |
| 1433 | Microsoft SQL Server | Database |
| 3389 | RDP | Windows Remote Desktop |
| 5061 | SIP over TLS | Encrypted signaling |
| 49 | TACACS+ | Cisco AAA, full payload encryption |

## UDP

| Port | Service | Notes |
|---:|---|---|
| 53 | DNS | Queries and responses |
| 67 | DHCP server | Listens for client requests |
| 68 | DHCP client | Listens for server replies |
| 69 | TFTP | Simple file transfer |
| 123 | NTP | Time synchronization |
| 161 | SNMP agent | Manager queries |
| 162 | SNMP manager | Traps and informs |
| 514 | Syslog | Traditional logging |
| 1812 | RADIUS authentication | Also authorization |
| 1813 | RADIUS accounting | Accounting records |
| 5246 | CAPWAP control | AP to WLC |
| 5247 | CAPWAP data | AP to WLC |

## Protocols without a fixed port

| Protocol | Purpose |
|---|---|
| ICMP | ping, traceroute, error messages |
| ARP | IPv4 to MAC resolution |
| NDP / ICMPv6 | IPv6 neighbor and router discovery |
| GRE | Generic encapsulation; often with IPsec |
| ESP | IPsec encryption and integrity |
| AH | IPsec authentication without encryption |
| IKE | IPsec security association negotiation |
| LACP | Link aggregation (IEEE 802.3ad) |
| CDP / LLDP | Layer 2 neighbor discovery |
| STP / RSTP | Loop prevention |
| VXLAN | Overlay encapsulation (UDP 4789) |

## Easy memory hooks

- **File transfer:** FTP 20/21 (TCP), TFTP 69 (UDP), SFTP 22 (TCP).
- **Mail:** SMTP 25 sends, POP3 110 and IMAP 143 retrieve.
- **Management:** SSH 22, Telnet 23, SNMP 161/162, Syslog 514.
- **AAA:** RADIUS 1812/1813 (UDP), TACACS+ 49 (TCP).
- **Wireless:** CAPWAP 5246 control, 5247 data.
- **Web:** HTTP 80, HTTPS 443.
- **Directory:** LDAP 389, LDAPS 636.

## Exam traps

- DNS uses **both** UDP and TCP 53. TCP is used for large responses and zone transfers.
- DHCP server is 67 and client is 68. Do not reverse them.
- SNMP queries are 161; notifications go to 162.
- RADIUS encrypts only the password; TACACS+ encrypts the whole payload.
- SIP is 5060 without TLS and 5061 with TLS.
