# Switching, VLANs, and Spanning Tree — CCNA Deep Dive

A switch is a Layer 2 forwarding device. It learns source MAC addresses, floods unknown
destinations, and filters frames once it knows the destination port. VLANs divide one physical
switch into multiple logical broadcast domains.

## VLAN behavior

- Every access port belongs to one data VLAN.
- A trunk carries multiple VLANs using 802.1Q tags.
- The native VLAN is sent untagged; both ends should agree.
- A VLAN must exist on every switch that needs to forward it.
- Inter-VLAN traffic needs a Layer 3 device: an SVI on a multilayer switch or a router
  subinterface.

### Access port configuration

```text
vlan 10
 name USERS
interface FastEthernet0/1
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
 spanning-tree bpduguard enable
```

PortFast should only be used toward end devices. BPDU Guard protects the topology by
err-disabling the port if a switch is connected.

### Trunk configuration

```text
interface GigabitEthernet0/1
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,30
```

`show interfaces trunk` verifies mode, native VLAN, and allowed list. A native VLAN mismatch
can cause untagged traffic to land in the wrong VLAN and is a common troubleshooting item.

## Voice VLAN

A Cisco IP phone can tag voice traffic and pass untagged PC data. The switch port is a trunk
with the data VLAN as native and the voice VLAN tagged:

```text
interface FastEthernet0/2
 switchport mode access
 switchport access vlan 10
 switchport voice vlan 20
```

## EtherChannel

EtherChannel bundles links into one logical link. STP sees one link, so no ports are blocked
for being redundant members of the same bundle.

- **LACP:** active/passive. At least one side must be active.
- **PAgP:** desirable/auto. At least one side must be desirable.
- **Static:** `on` on both sides; no negotiation.
- Members must match speed, duplex, and VLAN/trunk configuration.

```text
interface range GigabitEthernet0/1-2
 channel-group 1 mode active
interface Port-channel1
 switchport mode trunk
 switchport trunk allowed vlan 10,20
```

`show etherchannel summary` shows `SU` for a healthy Layer 2 bundle and flags for suspended
or standalone members.

## Spanning Tree

STP prevents Layer 2 loops by blocking redundant ports. RSTP (802.1w) is the modern default on
Cisco switches and converges faster than legacy STP.

### Root bridge election

1. Lowest bridge priority wins (default 32768).
2. If tied, lowest MAC address wins.
3. Per-VLAN PVST+ adds the VLAN ID to the priority value.

Best practice: make the intended core switch root with a low priority:

```text
spanning-tree vlan 10,20 root primary
```

### Port roles

- **Root port:** one per non-root switch, best path to root.
- **Designated port:** forwards on each segment.
- **Alternate port:** blocked backup path in RSTP.

### Port states

RSTP: discarding, learning, forwarding. Legacy STP: blocking, listening, learning, forwarding.

### Protection features

| Feature | Purpose |
|---|---|
| PortFast | Edge port goes to forwarding immediately |
| BPDU Guard | Err-disables a PortFast port that receives a BPDU |
| Root Guard | Prevents a downstream switch from becoming root |
| Loop Guard | Prevents an alternate/root port from becoming designated on lost BPDUs |
| BPDU Filter | Suppresses BPDUs; can be dangerous if misapplied |

## Troubleshooting checklist

1. `show vlan brief` — is the access port in the right VLAN?
2. `show interfaces trunk` — is the trunk up, and are the VLANs allowed?
3. `show spanning-tree` — who is root, and are ports forwarding/blocking as expected?
4. `show mac address-table` — is the destination MAC learned on the expected port?
5. `show etherchannel summary` — are all members bundled?
6. Check native VLAN and allowed VLAN lists on both ends.

## Lab exercises

- Build two switches with VLANs 10 and 20 and a trunk. Verify with `show vlan brief` and
  `show interfaces trunk`.
- Add a router-on-a-stick and route between the VLANs.
- Configure two links as LACP active and verify `SU` in `show etherchannel summary`.
- Set the distribution switch as root primary and confirm with `show spanning-tree`.
- Enable PortFast and BPDU Guard on access ports and intentionally connect a switch to see the
  err-disabled state.
