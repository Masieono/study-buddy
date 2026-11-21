# Deep Dive — Network Security (Objectives 4.1, 4.2, 4.3)

## Core terminology

| Term | Meaning |
|---|---|
| **Vulnerability** | A weakness that could be exploited |
| **Threat** | A potential cause of harm |
| **Exploit** | The technique that leverages a vulnerability |
| **Risk** | Likelihood × impact |
| **CIA triad** | Confidentiality · Integrity · Availability |
| **Risk assessments** | Threat, vulnerability, penetration testing, posture assessment |

## Logical security (4.1)

- **Data protection:** **in transit** (TLS/IPSec) and **at rest** (disk/file encryption).
- **PKI / certificates** — trust anchored in a **CA**; includes keys, CSRs, and revocation.
- **IAM** — identity & access management: authentication, **MFA**, **SSO**, **RADIUS**,
  **LDAP**, **SAML**, **TACACS+**, time-based authentication.
- **Authorization** — **least privilege**, **RBAC**, geofencing.

## Physical security, deception & compliance

- **Physical:** cameras, locks.
- **Deception:** **honeypot** / **honeynet** — decoys that detect and study attackers.
- **Compliance:** data locality, **PCI DSS** (card data), **GDPR** (personal data).

## Segmentation (4.1)

| Segment | Why |
|---|---|
| **IoT / IIoT / OT / SCADA / ICS** | Keep industrial/OT systems off the IT network |
| **Guest** | Isolate visitors |
| **BYOD** | Control personal devices |
| **Screened subnet (DMZ)** | Host public services away from the internal network |

## Attacks (4.2)

| Attack | What happens |
|---|---|
| **DoS / DDoS** | Flood a target to deny service (single vs. distributed) |
| **MAC flooding** | Overflow the switch MAC table → frames flood everywhere |
| **ARP poisoning** | Forge ARP replies to redirect local traffic |
| **DNS poisoning** | Corrupt name resolution to redirect victims |
| **VLAN hopping** | Escape VLAN segmentation (switch spoofing / double tagging) |
| **Rogue devices/services** | Unauthorized APs, DHCP servers, etc. |
| **Evil twin** | Rogue AP impersonating a legitimate SSID |
| **On-path (MITM)** | Insert between two hosts to intercept/alter traffic |
| **Social engineering** | Phishing, dumpster diving, shoulder surfing, tailgating |
| **Malware** | Malicious software (ransomware, trojans, worms) that disrupts or steals |

## Defense (4.3)

| Control | Purpose |
|---|---|
| **Device hardening** | Disable unused ports/services; change defaults; patch |
| **NAC** | Admit only authorized/compliant devices |
| **Port security / MAC filtering** | Restrict a port to known MAC addresses |
| **802.1X** | Port-based authentication via **RADIUS** |
| **Key management** | Generate, store, rotate, and revoke cryptographic keys securely |
| **ACL** | Ordered permit/deny rules |
| **URL / content filtering** | Block categories/domains |
| **Zones** | Trusted vs. untrusted separation |
| **Screened subnet (DMZ)** | Isolate public-facing services |

## Attack → defense map

| Attack | Mitigation |
|---|---|
| ARP poisoning | Dynamic ARP inspection (with DHCP snooping), port security |
| MAC flooding | Port security |
| VLAN hopping | Disable unused ports, change native VLAN, disable DTP |
| DNS poisoning | DNSSEC, trusted resolvers |
| Evil twin | WPA3/Enterprise, rogue-AP detection |
| DoS/DDoS | Rate limiting, scrubbing, ACLs |
| On-path | Encryption (TLS/IPSec), 802.1X |

## Self-test

Vulnerability vs. threat vs. exploit? What does 802.1X require? What is a screened subnet?
Which control restricts a port by MAC? Which attack uses a fake SSID?
