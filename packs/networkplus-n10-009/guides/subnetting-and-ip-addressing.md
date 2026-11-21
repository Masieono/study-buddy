# Deep Dive — Subnetting & IPv4 Addressing

Objectives **1.7** (use appropriate IPv4 network addressing), with supporting background for
**3.4** (IPv4/IPv6 network services) and **5.3** (troubleshooting address issues).

> **Exam-depth note:** Network+ expects you to **compute** subnet values (network address,
> broadcast, usable host range, host counts) and to recognize private/APIPA/loopback
> addressing. You do not need to design a production addressing plan from scratch.

---

## 1. The building blocks

An IPv4 address is **32 bits**, written as four **octets** (0–255). A **subnet mask** splits
the address into a **network** portion (the prefix) and a **host** portion.

- **CIDR notation** — a `/n` suffix states how many leading bits are the network. `/24` = 24
  network bits, 8 host bits.
- **Classful vs. classless** — the old classes (A/B/C) are historical; modern networks use
  **CIDR** and **VLSM** (variable-length subnet masks) to size subnets freely.
- **Key addresses in a conventional IPv4 subnet (/30 or shorter)**
  - **Network address** — all host bits `0` (identifies the subnet; not assignable)
  - **Broadcast address** — all host bits `1` (reaches every host; not assignable)
  - **Usable hosts** = `2^hostbits − 2` (subtract network + broadcast)
  - **First usable** = network address + 1 · **Last usable** = broadcast − 1

> **IPv6 note:** there is no broadcast in IPv6 (multicast replaces it), and a `/64` is the
> standard host subnet. SLAAC lets hosts build their own addresses from router advertisements.

---

## 2. Host counts by prefix (memorize this table)

| CIDR | Mask | Total addrs | Usable hosts | Typical use |
|---|---|---:|---:|---|
| /30 | 255.255.255.252 | 4 | **2** | Point-to-point links |
| /29 | 255.255.255.248 | 8 | **6** | Small segment |
| /28 | 255.255.255.240 | 16 | **14** | Small subnet |
| /27 | 255.255.255.224 | 32 | **30** | Small subnet |
| /26 | 255.255.255.192 | 64 | **62** | Medium subnet |
| /25 | 255.255.255.128 | 128 | **126** | Half a /24 |
| /24 | 255.255.255.0 | 256 | **254** | Classic LAN |
| /23 | 255.255.254.0 | 512 | **510** | Two /24s |
| /22 | 255.255.252.0 | 1,024 | **1,022** | Larger LAN |
| /16 | 255.255.0.0 | 65,536 | **65,534** | Large network |

**Fast rule for these prefixes:** usable hosts = `2^(32 − prefix) − 2`. A /31 point-to-point link can use both addresses; /32 identifies one address or host route.

---

## 3. Special-use IPv4 ranges (high-yield)

| Range | Name | Notes |
|---|---|---|
| `10.0.0.0/8` | RFC1918 private | Class A private |
| `172.16.0.0/12` | RFC1918 private | `172.16.0.0`–`172.31.255.255` |
| `192.168.0.0/16` | RFC1918 private | Common home/SOHO |
| `169.254.0.0/16` | APIPA | Self-assigned when DHCP fails |
| `127.0.0.0/8` | Loopback | `127.0.0.1` = localhost |
| `224.0.0.0/4` | Multicast | Class D |
| `240.0.0.0/4` | Reserved/experimental | Class E |

---

## 4. How to subnet — a repeatable method

Given a prefix, the **block size** in the interesting octet is `256 − mask_octet_value`.

**Worked example — split `192.168.10.0/24` into four `/26` subnets:**

1. `/26` → mask `255.255.255.192`. Interesting octet = 4th; block size = `256 − 192 = 64`.
2. Subnets step by 64: `.0`, `.64`, `.128`, `.192`.
3. For each, the network is the step value, broadcast is the next step − 1:

| Subnet | Network | Usable hosts | Broadcast |
|---|---|---|---|
| 1 | 192.168.10.0 | .1 – .62 | 192.168.10.63 |
| 2 | 192.168.10.64 | .65 – .126 | 192.168.10.127 |
| 3 | 192.168.10.128 | .129 – .190 | 192.168.10.191 |
| 4 | 192.168.10.192 | .193 – .254 | 192.168.10.255 |

## 5. Worked examples (drill these)

**A. Host `192.168.1.130` with mask `/26` (255.255.255.192)**
- Block size 64 → the host falls in the `.128` block.
- Network **192.168.1.128**, broadcast **192.168.1.191**, usable **.129–.190**.

**B. How many `/27` subnets fit in one `/24`?**
- `/27` mask 255.255.255.224 → block size 32 → `256 / 32 = ` **8 subnets**, 30 usable hosts each.

**C. What prefix gives 100 hosts?**
- `2^7 − 2 = 126` (enough); `2^6 − 2 = 62` (too few) → use **/25**.

**D. A point-to-point WAN link needs two addresses.**
- `/30` gives 2 usable hosts (`2^2 − 2`). `/31` also exists but is a special case.

## 6. VLSM in one picture

VLSM = allocate the **largest** subnet first, then carve the remainder:

```
192.168.0.0/24
 ├─ /26  → 192.168.0.0/26    (62 hosts)   sales
 ├─ /27  → 192.168.0.64/27   (30 hosts)   support
 ├─ /28  → 192.168.0.96/28   (14 hosts)   servers
 └─ /30  → 192.168.0.112/30  (2 hosts)    router link
```

## 7. Common exam traps

- **Forgetting to subtract 2** for the network and broadcast addresses.
- **APIPA vs. private** — `169.254.x.x` is *not* a normal private address; a DHCP-configured client may self-assign it when no lease is available. Automatic selection uses `169.254.1.0`–`169.254.254.255`; these addresses stay on the local link.
- **`172.16.0.0/12` ends at `172.31.255.255`** — `172.32.x.x` is public.
- **Loopback is `127.0.0.0/8`**, not a "local private LAN" range.
- **/31 and /32** are special (point-to-point / single host) and don't follow the −2 rule.

## 8. Self-test

1. Usable hosts in a `/28`? · 2. Network/broadcast for `10.0.0.70/30`? ·
3. Is `172.31.4.4` private? · 4. Conventional subnet prefix for 2 usable hosts (excluding /31 point-to-point)? ·
5. How many `/30` subnets in a `/24`?

*(Answers: 14 · 10.0.0.68 / 10.0.0.71 · yes · /30 · 64.)*

