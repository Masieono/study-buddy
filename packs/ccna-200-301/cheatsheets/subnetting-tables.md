# CCNA Subnetting Tables

## Prefix, mask, and host counts

| Prefix | Mask | Block size | Total addresses | Usable hosts |
|---|---|---:|---:|---:|
| /16 | 255.255.0.0 | 65536 | 65536 | 65534 |
| /17 | 255.255.128.0 | 32768 | 32768 | 32766 |
| /18 | 255.255.192.0 | 16384 | 16384 | 16382 |
| /19 | 255.255.224.0 | 8192 | 8192 | 8190 |
| /20 | 255.255.240.0 | 4096 | 4096 | 4094 |
| /21 | 255.255.248.0 | 2048 | 2048 | 2046 |
| /22 | 255.255.252.0 | 1024 | 1024 | 1022 |
| /23 | 255.255.254.0 | 512 | 512 | 510 |
| /24 | 255.255.255.0 | 256 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 4 | 2 |
| /31 | 255.255.255.254 | 2 | 2 | 2 (RFC 3021) |
| /32 | 255.255.255.255 | 1 | 1 | Host route |

## Last-octet binary values

| Bit value | Cumulative mask |
|---:|---|
| 128 | 128 |
| 64 | 192 |
| 32 | 224 |
| 16 | 240 |
| 8 | 248 |
| 4 | 252 |
| 2 | 254 |
| 1 | 255 |

## Block boundaries by prefix

| Prefix | Boundaries (last octet) |
|---|---|
| /25 | 0, 128 |
| /26 | 0, 64, 128, 192 |
| /27 | 0, 32, 64, 96, 128, 160, 192, 224 |
| /28 | 0, 16, 32, ... 240 |
| /29 | 0, 8, 16, ... 248 |
| /30 | 0, 4, 8, ... 252 |

## Worked examples

**192.168.10.77/26**

- Block size 64; boundaries 0, 64, 128, 192.
- Network 192.168.10.64; broadcast 192.168.10.127.
- Usable 192.168.10.65 - 192.168.10.126 (62 hosts).

**10.20.30.200/28**

- Block size 16; 200 falls in 192-207.
- Network 10.20.30.192; broadcast 10.20.30.207.
- Usable 10.20.30.193 - 10.20.30.206 (14 hosts).

**172.16.5.130/25**

- Block size 128; boundaries 0, 128.
- Network 172.16.5.128; broadcast 172.16.5.255.
- Usable 172.16.5.129 - 172.16.5.254 (126 hosts).

## Requirements-to-prefix

| Need | Borrowed bits | Prefix from /24 | Subnets | Usable per subnet |
|---|---:|---|---:|---:|
| 2 subnets, large hosts | 1 | /25 | 2 | 126 |
| 4 subnets | 2 | /26 | 4 | 62 |
| 8 subnets | 3 | /27 | 8 | 30 |
| 16 subnets | 4 | /28 | 16 | 14 |
| 32 subnets | 5 | /29 | 32 | 6 |
| 64 subnets | 6 | /30 | 64 | 2 |

## VLSM allocation order

1. Sort requirements largest to smallest.
2. Assign the largest block first at the start of the range.
3. Continue with the next block at the next free address.
4. Reserve the smallest blocks (/30 or /31) for point-to-point links.
5. Verify no block overlaps and each block's network/broadcast are excluded from hosts.

## Quick checks

- Mask + wildcard = 255.255.255.255 in each octet.
- A /24 wildcard is 0.0.0.255.
- A host match uses wildcard 0.0.0.0.
- The number of subnets doubles with each borrowed bit.
- The number of usable hosts roughly halves with each borrowed bit.
- A gateway must be in the same subnet as the host.
- The default route is 0.0.0.0/0.
