# Deep Dive — Cloud & Modern Networking (Objectives 1.3, 1.8)

## Cloud fundamentals (1.3)

**Deployment models**

| Model | Description |
|---|---|
| **Public** | Shared provider infrastructure |
| **Private** | Dedicated to one organization |
| **Hybrid** | Integration of distinct private and public cloud environments |

**Service models**

| Model | You manage | Provider manages | Example |
|---|---|---|---|
| **IaaS** | OS, apps, data | Compute, storage, network | VMs |
| **PaaS** | Apps, data | OS + platform | App runtimes |
| **SaaS** | Users, access, data governance, tenant settings | Application and underlying platform | Web email |

**Cloud networking concepts**

- **VPC (Virtual Private Cloud)** — an isolated virtual network inside a public cloud, with its
  own subnets, **security groups**, and **network security lists**.
- **Cloud gateways** — **internet gateway**, **NAT gateway**.
- **Dedicated interconnect** (AWS Direct Connect / Azure ExpressRoute) — private link from
  on-premises to cloud, bypassing the public Internet.
- **Elasticity** — automatic scaling with demand. **Multitenancy** — shared infrastructure.

## Modern architectures (1.8)

| Concept | What it is |
|---|---|
| **SDN** | Software-Defined Networking — control plane separated from data plane; centrally programmed |
| **SD-WAN** | SDN principles applied across WAN links (policy-driven, transport-agnostic) |
| **NFV** (objective 1.3) | Network Functions Virtualization — run firewalls/load balancers as software |
| **VXLAN** | Layer 2 overlay over Layer 3; scales large data centers |
| **DCI** | Data Center Interconnect — link data centers into one fabric |
| **Zero trust (ZTA)** | "Never trust, always verify"; least-privilege access |
| **SASE** | Converges WAN networking and cloud-delivered security |
| **SSE** | Cloud-delivered security services; the security subset of SASE, without its WAN networking component |
| **IaC** | Infrastructure as Code — version-controlled, automated provisioning |

## IPv6 addressing (1.8)

- **128-bit** addresses; a **/64** is the standard host subnet.
- **No broadcast** — **multicast** replaces it.
- **Compatibility options:** **dual stack** (run IPv4 + IPv6), **tunneling** (carry IPv6 over
  IPv4), **NAT64** (translate IPv6 ↔ IPv4).
- **SLAAC** lets hosts self-configure from router advertisements.

## Scenario giveaways

| Clue | Answer |
|---|---|
| "Logically isolated section of a public cloud" | VPC |
| "Managed app over the Internet (webmail)" | SaaS |
| "Automate infrastructure with version-controlled code" | IaC |
| "Never trust, always verify" | Zero trust |
| "Centralized, programmable network control" | SDN |

## Self-test

IaaS vs. PaaS vs. SaaS — who manages the OS? What is a VPC? Which approach virtualizes network
functions? What are the three IPv6 coexistence methods?
