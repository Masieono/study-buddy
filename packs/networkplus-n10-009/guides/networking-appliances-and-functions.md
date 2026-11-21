# Deep Dive — Networking Appliances & Functions (Objective 1.2)

## Device roles

| Device | Layer | Job | Key detail |
|---|---|---|---|
| **Router** | 3 | Forwards between networks using the routing table | Separates broadcast domains; performs NAT |
| **Switch** | 2 (L3 if multilayer) | Forwards frames by MAC table | Managed = VLANs, STP, SNMP, port security; unmanaged = plug and play |
| **PoE switch** | 2 | Sends power over Ethernet | 802.3af 15.4 W, 802.3at 30 W, 802.3bt 60 W / 100 W at the PSE |
| **Firewall** | 3-7 | Permits/denies by rule | **NGFW** adds Layer 7 app awareness, IPS, TLS inspection |
| **IDS** | - | Detects and alerts; **out of band** (copy of traffic via SPAN/TAP) | Passive |
| **IPS** | - | Detects and blocks; **inline** | Can drop traffic; a failure can break the link |
| **Load balancer** | 4 or 7 | Spreads sessions over a server pool, health checks | Provides HA and scalability |
| **Forward proxy** | 7 | Clients go out through it (filtering, caching, anonymity) | Protects/controls **clients** |
| **Reverse proxy** | 7 | Sits in front of servers (TLS offload, WAF, caching) | Protects/hides **servers** |
| **AP** | 1-2 | Bridges wireless clients to wired LAN | Lightweight APs are managed by a **WLC** |
| **WLC** | - | Central config, channel/power, roaming for APs | Uses CAPWAP tunnels |
| **NAS** | file | File-level storage over the LAN (SMB, NFS) | Appears as a shared folder |
| **SAN** | block | Block-level storage over dedicated network (Fibre Channel, iSCSI) | Appears as a local disk |

## Other functions

| Function | What to know |
|---|---|
| **CDN** | Geographically distributed caches serve content from the node nearest the user; lower latency, offloads origin |
| **VPN** | Encrypted tunnel (site-to-site, client-to-site, clientless via browser/TLS); **headend** terminates it |
| **QoS** | Classify and mark (DSCP/CoS), then queue/police/shape; protects voice and video (latency, jitter, loss) |
| **TTL** | 8-bit IP field (max **255**), decremented by each router; at 0 the packet is dropped and ICMP Time Exceeded is sent. Basis of traceroute |

**Physical vs virtual:** virtual appliances (vSwitch, virtual firewall, virtual router, NFV) run as VMs
on a hypervisor: quick to deploy, easy to clone, but share host resources. Physical appliances have
dedicated hardware (ASICs) and predictable throughput.

## Worked scenarios

1. **Three web servers, one public IP, if one fails users must not notice** - load balancer with health checks.
2. **Block malicious packets automatically** - IPS inline. If it only "alerts the SOC", IDS.
3. **Filter employee web browsing and cache** - forward proxy. **Shield web servers and offload TLS** - reverse proxy.
4. **Database server needs raw disk, not a share** - SAN (block). **Team file share** - NAS.
5. **Packet captured with TTL 1 at a router** - the router drops it and returns Time Exceeded.
   A host sending TTL 64 over a 6-router path arrives with TTL 58.

## Exam traps

- IDS = out of band, passive; IPS = **inline**, active. Do not swap.
- Forward proxy protects clients; reverse proxy protects servers.
- NAS = file-level over Ethernet; SAN = block-level. iSCSI SAN runs over Ethernet but is still SAN.
- A WLC manages **lightweight** APs; autonomous APs are standalone.
- A hub and a repeater are Layer 1; they do not filter or segment.
- QoS does not add bandwidth; it prioritizes.

## Quick check

- [ ] Which device is inline and drops packets? (IPS)
- [ ] What protects web servers and terminates TLS? (reverse proxy)
- [ ] File-level vs block-level storage? (NAS vs SAN)
- [ ] What does a CDN reduce? (latency/origin load)
- [ ] What happens when TTL reaches 0? (drop + ICMP Time Exceeded)
- [ ] Which markings does QoS use? (DSCP at L3, CoS at L2)
