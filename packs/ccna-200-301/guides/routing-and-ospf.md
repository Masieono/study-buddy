# Routing and OSPF — CCNA Deep Dive

A router forwards packets by comparing the destination IP to the routing table. The most
specific matching prefix wins; for the same prefix, administrative distance (AD) breaks ties
between sources; within the same protocol, the lowest metric wins.

## Reading the routing table

```text
O    10.2.0.0/16 [110/20] via 10.1.1.2, 00:12:44, GigabitEthernet0/1
C    10.1.1.0/24 is directly connected, GigabitEthernet0/1
L    10.1.1.1/32 is directly connected, GigabitEthernet0/1
S*   0.0.0.0/0 [1/0] via 203.0.113.1
```

- `O` = OSPF, `C` = connected, `L` = local /32, `S` = static, `S*` = default.
- `[110/20]` = AD 110, metric 20.
- `via` = next hop.
- `S*` means the static route is a candidate default.

## Static routing

```text
ip route 192.168.2.0 255.255.255.0 10.1.1.2
ip route 0.0.0.0 0.0.0.0 203.0.113.1
ip route 10.2.0.0 255.255.0.0 10.1.1.2 200
ipv6 route ::/0 2001:db8::1
```

- **Default route:** `0.0.0.0/0` (IPv6 `::/0`).
- **Host route:** `/32` (IPv6 `/128`).
- **Floating static:** a higher AD than the primary route, e.g. 200, so it is installed only
  when the primary route disappears.

A static route requires a resolvable next hop or an up outgoing interface. If the interface
goes down, the route is removed.

## OSPFv2 fundamentals

OSPF is a link-state protocol. Each router builds a topology database and runs shortest-path
first (SPF). Cisco uses OSPFv2 for IPv4; OSPFv3 is used for IPv6.

### Neighbor requirements

- Same area
- Same subnet and mask on the link
- Matching hello and dead timers (10/40 on Ethernet)
- Matching authentication
- Compatible MTU for database exchange
- Unique router IDs

### Neighbor states

`Down -> Init -> 2-Way -> ExStart -> Exchange -> Loading -> Full`

On a broadcast network, DROTHER routers stay in 2-Way with each other by design. They reach
Full with the DR and BDR. If two routers are stuck in 2-Way on a point-to-point link, treat it
as a problem.

### Router ID and DR/BDR

- Router ID: highest loopback IP, then highest active physical interface IP, or explicit
  `router-id`.
- DR/BDR: highest OSPF priority wins; ties go to highest router ID. Priority 0 is ineligible.
- Multicast: 224.0.0.5 all OSPF routers; 224.0.0.6 DR/BDR.

### Cost

`cost = reference bandwidth / interface bandwidth`

Default reference bandwidth is 100 Mbps, so a 100 Mbps interface has cost 1. Gigabit and
faster interfaces also default to cost 1 unless `auto-cost reference-bandwidth` is raised.
That can make path selection misleading on modern networks; set a higher reference bandwidth
consistently on all routers.

### Basic configuration

```text
router ospf 1
 router-id 1.1.1.1
 network 10.1.1.0 0.0.0.255 area 0
 network 10.2.0.0 0.0.0.255 area 0
 passive-interface GigabitEthernet0/1
```

`passive-interface` advertises the connected network but stops hellos, which is appropriate
for LANs and loopbacks. It does not disable the interface.

### Verification

```text
show ip ospf neighbor
show ip ospf interface
show ip route ospf
show ip protocols
```

## FHRP

First hop redundancy protocols give hosts a virtual default gateway:

| Protocol | Standard | Roles |
|---|---|---|
| HSRP | Cisco | Active/standby, virtual IP/MAC, priority and preemption |
| VRRP | RFC | Master/backup, virtual IP |
| GLBP | Cisco | Active virtual gateway plus multiple forwarders for load sharing |

Hosts point at the virtual IP, not at either physical router address. If the active router
fails, the standby takes over the virtual IP and MAC.

## Troubleshooting order

1. Is the prefix in `show ip route`? If not, is the source advertising it?
2. Is a more specific prefix overriding it?
3. For dynamic routes, is the neighbor Full?
4. Are timers, area, subnet, authentication, and MTU consistent?
5. Is the return path present? Routing must work in both directions.
6. Is an ACL or NAT policy changing the source/destination?

## Lab exercises

- Configure two routers with a static route and a floating static backup.
- Build a three-router OSPF triangle and verify Full adjacencies.
- Change one router's hello timer and observe the adjacency fail.
- Set a loopback as router ID and make the LAN interface passive.
- Raise the reference bandwidth and compare OSPF costs before and after.
- Configure HSRP or VRRP and test failover by shutting the active interface.
