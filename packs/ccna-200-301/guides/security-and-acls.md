# Security and ACLs — CCNA Deep Dive

CCNA security is mostly about controlling access and understanding why a control works, not
memorizing a product catalog.

## Core vocabulary

- **Threat:** something that could cause harm.
- **Vulnerability:** a weakness a threat can exploit.
- **Exploit:** the technique or code that takes advantage of a vulnerability.
- **Mitigation:** a control that reduces likelihood or impact.
- **Risk:** likelihood times impact.
- **CIA triad:** confidentiality, integrity, availability.
- **Least privilege:** grant only the access needed for the job.
- **Defense in depth:** layer controls so one failure is not fatal.

## Device access

Use SSH, not Telnet. Protect privileged mode with `enable secret`. Create individual local
accounts with `username <name> secret <password>` and use `login local` on the lines.

```text
hostname R1
ip domain-name study.local
crypto key generate rsa modulus 2048
username admin secret S3cur3Pass
line vty 0 15
 login local
 transport input ssh
```

Optional hardening:

```text
service password-encryption
login block-for 120 attempts 3 within 60
exec-timeout 10 0
```

`service password-encryption` is reversible; it is not a substitute for strong secrets.

## ACL fundamentals

ACLs are processed top-down. The first match wins. Every ACL ends with an implicit deny any.
Wildcard masks are inverted subnet masks: 0 means must match, 1 means ignore.

| Type | Number range | Matches | Placement |
|---|---|---|---|
| Standard | 1-99, 1300-1999 | Source IP only | Near the destination |
| Extended | 100-199, 2000-2699 | Source, destination, protocol, ports | Near the source |

Example: permit HTTPS from 10.1.1.0/24 to a server, and deny other traffic:

```text
ip access-list extended WEB-ONLY
 permit tcp 10.1.1.0 0.0.0.255 host 192.0.2.10 eq 443
 deny ip any any
interface GigabitEthernet0/0
 ip access-group WEB-ONLY in
```

Example: standard ACL permitting a management subnet:

```text
access-list 10 permit 10.1.1.0 0.0.0.255
line vty 0 15
 access-class 10 in
```

`access-class` restricts VTY access; `ip access-group` applies an ACL to an interface.

## Layer 2 security

| Feature | What it does | Key detail |
|---|---|---|
| Port security | Limits MAC addresses per port | Modes: protect, restrict, shutdown |
| DHCP snooping | Blocks DHCP server messages on untrusted ports | Trusted ports face the server/uplink |
| Dynamic ARP Inspection | Validates ARP against the DHCP snooping binding table | Requires DHCP snooping |
| BPDU Guard | Err-disables a PortFast port that receives a BPDU | Protects the STP topology |
| Root Guard | Prevents a downstream switch from becoming root | Applied on designated ports |
| 802.1X | Port-based network access control | Supplicant, authenticator, authentication server |

Port security example:

```text
interface FastEthernet0/3
 switchport mode access
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation restrict
```

## AAA

- **Authentication:** who are you?
- **Authorization:** what may you do?
- **Accounting:** what did you do?

| Protocol | Transport | Encryption |
|---|---|---|
| RADIUS | UDP 1812/1813 | Encrypts the password field only |
| TACACS+ | TCP 49 | Encrypts the entire payload |

TACACS+ is often preferred for device administration because it supports granular command
authorization. RADIUS is common for network access (802.1X, VPN).

## VPNs

- **Site-to-site:** gateways build a tunnel; end hosts need no client.
- **Remote-access:** an individual client connects, often with SSL/TLS or IPsec.
- **ESP:** encrypts and authenticates the payload.
- **AH:** authenticates but does not encrypt.
- **IKE:** negotiates the security association.

## Wireless security

| Protocol | Key points |
|---|---|
| WEP | Obsolete; easily cracked |
| WPA | TKIP; deprecated |
| WPA2 | AES-CCMP; Personal PSK or Enterprise 802.1X |
| WPA3 | SAE, mandatory PMF, stronger encryption |

In WPA2-Enterprise, the client (supplicant) authenticates through the AP/switch (authenticator)
to a RADIUS server. Each user has credentials, so there is no shared PSK.

## Troubleshooting ACLs

1. Is the ACL applied in the correct direction and on the correct interface?
2. Is there a permit for the return traffic? ACLs are usually stateless.
3. Is a more specific entry above a broader one causing an unintended match?
4. Is the wildcard mask inverted correctly?
5. Does the implicit deny block traffic you expected to be permitted?
6. For VTY access, use `access-class`, not `ip access-group`.

## Lab exercises

- Write a standard ACL that permits only one management subnet to SSH to a router.
- Write an extended ACL that permits HTTP/HTTPS to a server but blocks everything else.
- Test ACL direction by applying it inbound and outbound and observing the difference.
- Configure port security and trigger each violation mode.
- Enable DHCP snooping and DAI, then send a rogue ARP reply and verify it is dropped.
- Configure WPA2-PSK on a WLC and compare it with WPA2-Enterprise using RADIUS.
