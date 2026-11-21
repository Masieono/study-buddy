# Deep Dive — Zero Trust & Security Concepts (Objectives 1.8, 4.1)

## Core concepts

| Concept | Meaning |
|---|---|
| **Zero trust** | "Never trust, always verify"; every request authenticated, authorized and encrypted regardless of location |
| **Policy engine / enforcement point** | Decide and enforce per-request access; **policy decision** vs **policy enforcement** |
| **Least privilege** | Minimum rights needed for the job |
| **Microsegmentation** | Fine-grained isolation of workloads to limit lateral movement |
| **Defense in depth** | Layered controls (physical, network, host, app, data, people) so one failure is not fatal |
| **SASE** | Cloud-delivered WAN networking **plus** security (SWG, CASB, ZTNA, FWaaS) |
| **SSE** | The security half only of SASE, without the SD-WAN piece |
| **ZTNA** | Per-app access replacing broad VPN access |

## AAA and IAM

| Item | Detail |
|---|---|
| **Authentication** | Who are you? Factors: knowledge, possession, inherence, location |
| **Authorization** | What may you do? RBAC, ABAC, rule-based |
| **Accounting** | What did you do? Logs/audit |
| **RADIUS** | UDP 1812/1813; encrypts only the password; common for Wi-Fi/802.1X |
| **TACACS+** | TCP 49; encrypts entire payload; separates AAA; common for device admin |
| **IAM** | Lifecycle of identities, roles, SSO, MFA, provisioning |
| **SAML / OAuth / OIDC** | Federation: SAML (SSO, XML), OAuth (authorization), OIDC (identity layer on OAuth) |

## Risk and vulnerability management

| Term | Detail |
|---|---|
| **Risk assessment** | Identify assets, threats, vulnerabilities; evaluate likelihood and impact |
| **Responses** | Mitigate, transfer (insurance), accept, avoid |
| **Vulnerability scan** | Automated find of known weaknesses; **pen test** actively exploits them |
| **Posture assessment** | Checks device compliance (patch, AV) before access (NAC) |
| **Business risk** | Compare vulnerability severity (CVSS 0-10) to asset value |

**Worked math:** SLE = $20,000 loss per incident, ARO = 0.5 (once every two years).
ALE = SLE x ARO = 20,000 x 0.5 = **$10,000/year**. A control that costs $12,000/year to prevent that
loss is not cost-effective.

## Scenario

A contractor needs one internal web app. Zero trust gives ZTNA access to that app only, after
identity, MFA and device posture checks, not VLAN-wide VPN access. If the contractor's laptop is
compromised, microsegmentation limits lateral movement.

## Exam traps

- Zero trust is a model, not a product; "trusted internal network" is the opposite idea.
- SSE is **not** SASE; SSE has no WAN component.
- RADIUS encrypts password only; TACACS+ encrypts everything.
- Vulnerability scan does not exploit; pen test does.
- Defense in depth = **layers**, not a single strong firewall.
- Authentication is not authorization.

## Quick check

- [ ] Which port does TACACS+ use? (TCP 49)
- [ ] SASE minus WAN? (SSE)
- [ ] ALE formula? (SLE x ARO)
- [ ] Control limiting lateral movement? (microsegmentation)
- [ ] Insurance is which risk response? (transfer)
