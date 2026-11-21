# Cheat Sheet — Security Controls & Defense (Objectives 4.1, 4.3)

## Security terminology

| Term | Meaning |
|---|---|
| **Vulnerability** | A weakness that could be exploited |
| **Threat** | A potential cause of harm |
| **Exploit** | The technique/attack that leverages a vulnerability |
| **Risk** | Likelihood × impact |
| **CIA triad** | Confidentiality · Integrity · Availability |

## Logical security (4.1)

- **Data protection:** **in transit** (TLS/IPSec) and **at rest** (full-disk/file encryption).
- **Certificates & PKI** — trust via a **CA**; keys, CSRs, revocation.
- **IAM (identity & access management):** authentication, **MFA**, **SSO**, **RADIUS**,
  **LDAP**, **SAML**, **TACACS+**, time-based authentication.
- **Authorization:** **least privilege**, **RBAC**, geofencing.
- **Deception:** **honeypot** / **honeynet** (decoys to detect attackers).
- **Compliance:** data locality, **PCI DSS**, **GDPR**.

## Segmentation (4.1)

| Segment | Purpose |
|---|---|
| **IoT / IIoT / OT / SCADA / ICS** | Isolate industrial/OT systems from IT |
| **Guest** | Visitor access, isolated |
| **BYOD** | Personal devices, controlled |
| **Screened subnet (DMZ)** | Public-facing services, firewall-isolated |

## Defense features (4.3)

| Control | What it does |
|---|---|
| **Device hardening** | Disable unused ports/services, change default passwords, patch |
| **NAC** | Admits only compliant/authorized devices |
| **Port security / MAC filtering** | Restricts a switch port to known MAC addresses |
| **802.1X** | Port-based auth via **RADIUS** |
| **ACL** | Ordered permit/deny rules |
| **URL / content filtering** | Blocks categories/domains |
| **Zones** | Trusted vs. untrusted separation |
| **Screened subnet (DMZ)** | Isolates public services |

## Attack → defense quick map

| Attack | Mitigation |
|---|---|
| ARP poisoning | Dynamic ARP inspection, port security |
| MAC flooding | Port security |
| VLAN hopping | Disable unused ports, change native VLAN, disable DTP |
| DNS poisoning | DNSSEC, trusted resolvers |
| Evil twin | WPA3/Enterprise, rogue-AP detection |
| DoS/DDoS | Rate limiting, scrubbing, ACLs |
| On-path (MITM) | Encryption (TLS/IPSec), 802.1X |
| Social engineering | User training, verification procedures |

## Self-test

Vulnerability vs. threat vs. exploit? · What does 802.1X need? · What is a screened subnet? ·
Which control restricts a port by MAC? · Confidentiality vs. integrity?
