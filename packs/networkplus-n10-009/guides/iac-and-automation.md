# Deep Dive — IaC & Automation (Objective 1.8)

## Concepts

| Concept | Detail |
|---|---|
| **IaC** | Define infrastructure in code/text files, apply automatically, repeatable |
| **Playbook** | Ordered tasks (e.g., Ansible YAML) run on many devices |
| **Templates** | Parameterized configs (Jinja) rendered per device |
| **Declarative vs imperative** | Declarative states the desired end result; imperative lists the steps |
| **Idempotent** | Re-running yields the same state with no extra change |
| **Orchestration vs automation** | Automation = a task; orchestration = coordinating many tasks/systems |
| **Config drift** | Live config diverges from approved baseline (manual changes) |
| **Source control (Git)** | Versions, diffs, review, branches, rollback, audit trail |
| **CI/CD** | Test and deploy changes automatically |
| **Static / dynamic** | Static = fixed config; dynamic = adapts (DHCP, routing protocols) |

## Modern network architectures

| Tech | Detail |
|---|---|
| **SDN** | Separates **control plane** (controller) from **data plane** (forwarding); northbound APIs to apps, southbound APIs (OpenFlow, NETCONF) to devices |
| **SD-WAN** | Centralized policy over multiple transports (MPLS, broadband, LTE); app-aware path choice |
| **VXLAN** | Layer 2 over Layer 3 overlay, **UDP 4789**, 24-bit VNI |
| **Underlay / overlay** | Underlay = physical IP network; overlay = virtual network on top |
| **DCI** | Interconnects data centers |

**Worked math:** a VLAN ID is 12 bits (4096 values, 4094 usable). A VNI is 24 bits: 2^24 =
**16,777,216** segments, which is why VXLAN scales for multitenant data centers. VXLAN adds about
50 bytes of overhead, so a 1500-byte inner frame needs underlay MTU of 1550 or larger (jumbo frames).

## Scenario

Fifty branch routers need the same NTP and ACL change. Instead of 50 SSH sessions, commit a playbook
to Git, peer review, run it from a controller. Later a technician manually edits one router; the next
playbook run (or compliance check) detects **config drift** and restores the baseline.

## Exam traps

- Config drift is caused by out-of-band manual changes; IaC prevents it.
- SD-WAN is not SDN in the data center; it targets WAN links.
- VXLAN is an overlay, not a replacement for IP underlay.
- Source control is for configs and code, not only developers.
- Automation without testing and rollback is a risk.

## Quick check

- [ ] Port for VXLAN? (UDP 4789)
- [ ] VNI size? (24 bits)
- [ ] Control plane vs data plane in SDN? (controller decides; devices forward)
- [ ] Term for unauthorized divergence from baseline? (config drift)
- [ ] Same result on repeat runs? (idempotent)
