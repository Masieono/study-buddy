# Subnetting and IPv4 — CCNA Deep Dive

Subnetting is arithmetic plus a repeatable process. If you can answer four questions for any
prefix — mask, block size, network address, broadcast address — you can handle almost every
CCNA subnetting item.

## The four facts

For a prefix length `p` in the last octet:

| Prefix | Mask | Block size | Addresses | Usable hosts |
|---|---|---:|---:|---:|
| /24 | 255.255.255.0 | 256 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 4 | 2 |

**Block size = 256 - last mask octet.** For /26, 256 - 192 = 64. **Usable hosts = block size
- 2** (network and broadcast). For /26, 64 - 2 = 62.

## Find the subnet for an address

Example: `192.168.1.100/26`.

1. Block size is 64.
2. Subnet boundaries are multiples of 64: 0, 64, 128, 192, 256.
3. 100 falls between 64 and 128.
4. Network = 192.168.1.64; broadcast = 192.168.1.127; usable = .65-.126.

Example: `172.16.5.130/25`.

1. Block size 128, boundaries 0, 128, 256.
2. Network 172.16.5.128; broadcast 172.16.5.255; usable .129-.254.

## Going the other way: requirements to prefix

**How many subnets?** Borrow enough bits so `2^n >= subnets`.

**How many hosts?** Leave enough host bits so `2^h - 2 >= hosts`.

Example: 6 subnets, maximize hosts per subnet from a /24. Borrow 3 bits (8 subnets), leaving
5 host bits = 30 usable hosts. Prefix /27.

Example: 50 hosts per subnet. 2^6 - 2 = 62, so 6 host bits are needed. From a /24, the prefix
becomes /26.

## VLSM

Allocate the largest requirement first, then the next largest. This keeps remaining space
contiguous and large enough for later subnets.

Example: one /26 (60 hosts), one /27 (30 hosts), one /30 (2 hosts), starting at 10.0.0.0/24.

- /26: 10.0.0.0 - 10.0.0.63
- /27: 10.0.0.64 - 10.0.0.95
- /30: 10.0.0.96 - 10.0.0.99

Wasting a /27 by assigning it before the /26 can leave a gap too small for the /26, forcing a
less efficient layout.

## Special addresses and private ranges

| Range | Meaning |
|---|---|
| 10.0.0.0/8 | RFC 1918 private |
| 172.16.0.0/12 | RFC 1918 private (172.16-172.31) |
| 192.168.0.0/16 | RFC 1918 private |
| 169.254.0.0/16 | Link-local / APIPA |
| 127.0.0.0/8 | Loopback |
| 224.0.0.0/4 | Multicast |
| 0.0.0.0/0 | Default route |

The network address is not assignable to a host. The broadcast address is not assignable
either. A /31 can be used on point-to-point links with RFC 3021 support, and a /32 is a host
route or loopback.

## Common CCNA traps

- **Longest prefix wins before AD.** A /24 static route beats a /16 OSPF route for a matching
  destination.
- **A gateway must be in the same subnet as the host.** `10.10.10.50/24` with gateway
  `10.10.11.1` cannot reach the gateway.
- **Subnet mask versus wildcard mask.** The wildcard is the inverse: /24 -> 0.0.0.255.
- **Host count includes the network and broadcast in the block size**, but usable hosts do not.
- **Do not assume classful boundaries.** CIDR ignores class A/B/C defaults.

## Speed drill

For 10 random prefixes, write the mask, block size, usable hosts, and the network/broadcast
for a random address in the block. Repeat until it takes under 30 seconds per item. Then use
the pack's **Subnetting** trainer to add typed recall.
