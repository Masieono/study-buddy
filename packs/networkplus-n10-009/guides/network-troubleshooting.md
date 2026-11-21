# Deep Dive — Network Troubleshooting (Objectives 5.1–5.5)

## Methodology (5.1) — the 7 steps, in order

1. **Identify the problem** — gather info, question users, identify symptoms, note recent changes.
2. **Establish a theory of probable cause** — question the obvious; consider multiple approaches
   (top-to-bottom / bottom-to-top OSI, divide and conquer).
3. **Test the theory** — if confirmed, plan next steps; if **not** confirmed, form a new theory
   or **escalate**.
4. **Establish a plan of action** to resolve the problem and identify potential effects.
5. **Implement the solution** or escalate as necessary.
6. **Verify full functionality** and implement **preventive measures**.
7. **Document** findings, actions, and outcomes.

## Cabling & physical interface issues (5.2)

| Symptom | Cause |
|---|---|
| Link never comes up | **TX/RX transposed**, improper termination, wrong cable |
| Weak/corrupt signal over distance | **Attenuation**, EMI/RFI |
| Errors between pairs | **Crosstalk** |
| Increasing **CRC** counters | Check cabling, connectors, interference, and duplex; drops alone may indicate congestion |
| Port **error disabled** | Switch shut it (e.g., port-security violation, loop) |
| Port **administratively down** | Manually disabled in config |
| PoE device won't power | **Power budget exceeded**, wrong PoE standard |
| Transceiver issues | Mismatch / low signal strength |

## Network services issues (5.3)

| Symptom | Cause |
|---|---|
| No IP / APIPA address | DHCP unreachable or **pool exhausted** |
| IPs work, names fail | **DNS** misconfigured |
| One VLAN can't reach others | Missing/incorrect **routing** (no SVI/routes) |
| Intermittent broadcast storm | Layer 2 loop / missing or ineffective STP protection |
| Wrong subnet behavior | Incorrect **subnet mask** / gateway |

## Performance issues (5.4)

- **Congestion** — demand exceeds capacity.
- **Latency** — delay; **jitter** — delay variation (hurts voice/video).
- **Packet loss** — dropped frames.
- **Wireless interference** — co-channel/adjacent-channel; area- and time-specific symptoms.

## Tools (5.5)

`ping` (reachability) · `tracert`/`traceroute`/`mtr` (path) · `ipconfig`/`ip` (addresses) ·
`nslookup`/`dig` (DNS) · `netstat`/`ss` (connections) · `arp` (L2 map) · `tcpdump`/Wireshark
(capture) · `nmap` (ports) · `iperf` (throughput) · cable tester / toner probe / loopback plug /
Wi-Fi analyzer / OTDR (hardware).

## Fast symptom → tool/answer

| "What do I do FIRST?" | Answer |
|---|---|
| User reports a problem | Identify the problem (gather info) |
| Reaches gateway but not remote subnet | Check mask/gateway/routing |
| Names fail, IPs work | DNS |
| Port shows errors | Cable/connector; check counters |
| Voice choppy, data fine | Jitter/latency |

## Self-test

Recite the 7 steps. IP works but names fail — what's broken? What causes CRC errors? Which tool
traces a path? What's the FIRST troubleshooting step?
