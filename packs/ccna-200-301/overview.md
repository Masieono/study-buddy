# CCNA 200-301 v1.1 — Master Overview

This is the readable spine of the exam. Read it once to build the map, then use the
interactive pack to test yourself. Configuration details belong in the CLI; this document
keeps the mental model.

## 1.0 Network Fundamentals (20%)

A network is a set of devices that forward data between endpoints. **Routers** move packets
between IP networks. **Layer 2 switches** move frames inside a VLAN using MAC addresses.
**Multilayer switches** do both, often with switch virtual interfaces (SVIs). **Firewalls**
enforce policy between zones; **IPS** sits inline and can block; **IDS** monitors and alerts.
**Access points** bridge Wi-Fi clients to the wired network, and a **WLC** centralizes
lightweight AP management.

Campus designs use two tiers (collapsed core plus access) or three tiers (core, distribution,
access). Data centers commonly use **spine-and-leaf**, where every leaf connects to every
spine, giving predictable latency and supporting east-west traffic.

Physical media: **single-mode fiber** for long distances, **multimode fiber** for shorter
runs, and copper UTP for the access layer. Know Cat 5e/6/6a distance and speed limits, the
100-meter channel limit, PoE (802.3af/at/bt), and the signs of a duplex mismatch: late
collisions, CRC errors, and runts.

At Layer 3, know IPv4 subnetting cold and understand IPv6 addressing: 128 bits, /64 LANs,
global unicast (2000::/3), link-local (fe80::/10), unique local (fc00::/7), multicast
(ff00::/8), SLAAC, and Neighbor Discovery instead of ARP.

Wireless principles: 2.4 GHz channels 1/6/11, 5 GHz capacity, SSID versus BSSID, RF
attenuation, and WPA2/WPA3. Virtualization adds Type 1/2 hypervisors, containers, and VRFs.
Switching concepts: MAC learning, aging, unknown-unicast flooding, and broadcast domains.

## 2.0 Network Access (20%)

VLANs create separate broadcast domains. Access ports carry one VLAN; **802.1Q trunks** carry
many, with the native VLAN untagged. Configure VLANs on every switch that must forward them.
A router-on-a-stick uses subinterfaces with `encapsulation dot1Q`.

Discovery: **CDP** is Cisco proprietary and on by default; **LLDP** is IEEE 802.1AB.
EtherChannel bundles links for bandwidth and redundancy; use **LACP** (active/passive) for
multivendor, PAgP (desirable/auto) for Cisco, or static `on`. Member links must match speed,
duplex, and VLAN settings.

**RSTP** prevents Layer 2 loops. The root bridge has the lowest bridge ID (priority + MAC).
Root ports face the root; designated ports forward on each segment; alternate ports are
blocked backups. RSTP states are discarding, learning, forwarding. PortFast is for edge
ports; BPDU Guard err-disables a PortFast port that receives a BPDU, while Root Guard, Loop
Guard, and BPDU filter protect the topology in different ways.

Wireless architectures: autonomous APs are configured individually; lightweight APs use
CAPWAP (UDP 5246/5247) to a WLC. AP modes include local, FlexConnect, monitor, sniffer, and
bridge. The WLC connects through a trunk when it carries multiple client VLANs. The GUI is
used to create WLANs, map interfaces/VLANs, set security and QoS profiles, and review advanced
settings. Management access options include console (out-of-band), Telnet (insecure), SSH,
HTTPS, TACACS+/RADIUS-backed AAA, and cloud-managed platforms.

## 3.0 IP Connectivity (25%)

The routing table contains codes, prefixes, masks, next hops, administrative distance (AD),
metrics, and the gateway of last resort. Route selection is **longest prefix first**, then
lowest AD, then lowest metric. Equal-cost paths can be installed together (ECMP).

Static routes: default (`0.0.0.0/0`), network, host (`/32`), and floating static (higher AD).
OSPFv2 is a link-state protocol. Neighbors must match area, subnet, timers, authentication,
and MTU; Ethernet defaults are 10 s hello / 40 s dead. The router ID is the highest loopback,
then highest active interface. DR/BDR election uses priority, then router ID, and priority 0
never becomes DR. Cost is reference bandwidth divided by interface bandwidth. Use passive
interfaces on LANs and loopbacks.

FHRP provides a virtual default gateway: HSRP (Cisco active/standby), VRRP (standards
master/backup), and GLBP (Cisco load-balancing gateways).

## 4.0 IP Services (10%)

NAT translates private addresses to public ones. Static NAT is one-to-one; PAT overload
multiplexes many sessions over one address using source ports. Know inside local/global
terminology and `show ip nat translations`.

NTP (UDP 123) keeps clocks accurate for logs, certificates, and authentication. DHCP uses
DORA (Discover, Offer, Request, Acknowledge) on UDP 67/68; `ip helper-address` relays
broadcasts across subnets. DNS resolves names with A, AAAA, CNAME, MX, and PTR records.
SNMP uses UDP 161/162 with managers, agents, and MIBs; v3 adds authentication and privacy.

Syslog severities run 0 (emergency) to 7 (debugging). QoS classifies and marks traffic
(DSCP at Layer 3, CoS at Layer 2), then queues, polices, or shapes it. Voice is commonly
marked EF. SSH replaces Telnet for encrypted CLI access. TFTP (UDP 69) is simple and
unauthenticated; FTP (TCP 20/21) adds authentication and features.

## 5.0 Security Fundamentals (15%)

Security starts with the CIA triad and least privilege. Threats exploit vulnerabilities;
mitigations reduce risk. Program elements include user awareness, physical access control,
policies, and incident response. Protect device access with `enable secret`, local users,
`login local`, SSH, and AAA (RADIUS or TACACS+).

VPNs: site-to-site connects gateways; remote-access connects clients. IPsec ESP encrypts,
AH authenticates, and IKE negotiates security associations.

ACLs: standard ACLs filter source only and go near the destination; extended ACLs filter
source, destination, protocol, and ports and go near the source. Every ACL has an implicit
deny. Wildcard masks are inverse subnet masks.

Layer 2 security: port security (protect/restrict/shutdown), DHCP snooping, Dynamic ARP
Inspection, BPDU Guard, and Root Guard. Wireless security: WPA2 uses AES-CCMP with PSK or
802.1X; WPA3 adds SAE and mandatory PMF. WEP is obsolete.

## 6.0 Automation and Programmability (10%)

Automation improves consistency and speed but scales mistakes too. Infrastructure as code
keeps configurations in version control. Traditional networks run control planes locally;
controller-based networking centralizes control-plane policy while forwarding stays in the
data plane. Northbound APIs face applications; southbound APIs program devices.

Cisco's controller platform is **Catalyst Center** (formerly DNA Center), providing
templates, discovery, Plug and Play, fabric management, and assurance. SD-Access fabric
nodes are control plane, edge, and border. VXLAN builds overlays over a routed underlay.

REST uses CRUD: POST create, GET read, PUT/PATCH update, DELETE. Know 200/201/400/401/404/500 and
token/basic authentication. JSON uses objects (braces), arrays (brackets), and double-quoted
strings. Ansible is agentless with SSH and YAML; Terraform is agentless with HCL and declarative
provisioning. Idempotency means repeating a change converges to the same state. Predictive AI
forecasts trends, machine learning baselines and flags anomalies, and generative AI drafts
content that still requires human validation.

## Lab habits that carry the exam

1. Build the topology before memorizing commands.
2. Predict the `show` output, then verify it.
3. Break something on purpose: wrong native VLAN, passive/active LACP mismatch, duplicate
   OSPF router ID, ACL in the wrong direction.
4. Read the routing table after every change.
5. Time yourself on subnetting until the mask, block size, network, and broadcast are quick.
