# Deep Dive — Routing & Switching (Objectives 2.1, 2.2)

## Switching (Layer 2)

- **VLAN** (Virtual Local Area Network) — logically segments a switch into separate broadcast
  domains. Ports are assigned to a VLAN; hosts in different VLANs need Layer 3 to communicate.
  - **Native VLAN** — carries **untagged** frames on a trunk.
  - **Voice VLAN** — separates VoIP traffic for QoS/security.
  - **Management VLAN** — carries device management traffic.
  - **SVI** (Switch Virtual Interface) — a Layer 3 interface for a VLAN (routing on a switch).
- **802.1Q trunking** — tags frames with a VLAN ID so multiple VLANs traverse one uplink.
- **Spanning Tree Protocol (STP)** — prevents Layer 2 loops by blocking redundant paths;
  **RSTP** provides rapid convergence; **MSTP** maps VLANs to multiple spanning-tree instances and uses rapid convergence mechanisms.
- **STP basics** — the switch with the lowest **bridge ID** (priority, then MAC) becomes the **root bridge**; other switches pick a root port toward it. **PortFast** + **BPDU guard** protect edge ports; **root guard** protects root placement.
- **Link aggregation (LACP/EtherChannel)** — bundles links into one logical link for bandwidth
  and redundancy. Individual flows usually remain on one member link; aggregation increases capacity across flows, not necessarily one transfer.
- **Duplex** — full duplex sends/receives simultaneously; **half duplex** can collide.
- **MTU / jumbo frames** — maximum payload; jumbo frames raise it (typically 9000 bytes).

## Routing (Layer 3)

| Type | Description |
|---|---|
| **Static** | Explicitly configured; no routing-protocol update overhead |
| **Dynamic** | Learned via a routing protocol |

**Routing protocols:**

| Protocol | Type | Notes |
|---|---|---|
| **OSPF** | Link-state **IGP** | Uses cost; common in enterprises |
| **EIGRP** | Advanced distance-vector IGP | Cisco-origin; commonly uses bandwidth/delay |
| **RIP** | Distance-vector IGP | Hop count; legacy |
| **BGP** | Path-vector **EGP** | Between autonomous systems; the Internet's routing protocol |

**Route selection and forwarding:**
1. A routing protocol uses its **metric** to choose paths.
2. For the same prefix offered by different sources, **administrative distance** ranks them on platforms that use it (Cisco defaults: static 1, OSPF 110, RIP 120; configurable).
3. A forwarded packet uses the **longest matching prefix** among installed routes. A more-specific route wins even if another installed, less-specific route has a lower distance.

**Other routing concepts:**
- **NAT / PAT** — translate private ↔ public; **PAT** uses ports to share one public address.
- **FHRP** (HSRP/VRRP/GLBP) — redundant **virtual IP** default gateway.
- **Subinterfaces** — multiple logical L3 interfaces on one physical interface (router-on-a-stick).

## Scenario giveaways

| Clue | Answer |
|---|---|
| "Combine two ports for bandwidth/redundancy" | Link aggregation (LACP) |
| "Prevent Layer 2 loops" | STP |
| "Multiple VLANs over one uplink" | 802.1Q trunk |
| "Redundant default gateway" | FHRP / VRRP |
| "Share one public IP among many hosts" | PAT |
| "Most specific route wins" | Longest prefix match |

## Self-test

Native VLAN purpose? Which protocol is an EGP? What wins between a static and OSPF route to
the same prefix? What does PAT add to NAT?
