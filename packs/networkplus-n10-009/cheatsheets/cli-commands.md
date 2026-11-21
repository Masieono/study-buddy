# Cheat Sheet — Network Command-Line Tools (Objective 5.5)

Know **what each tool does and when to reach for it**. Platform differences matter: Windows vs.
Linux/macOS.

| Command | Platform | What it does |
|---|---|---|
| `ping` | all | Tests reachability with ICMP echo and shows round-trip time |
| `tracert` / `traceroute` | Win / *nix | Lists each hop to a destination |
| `pathping` | Windows | ping + tracert with per-hop packet-loss sampling |
| `mtr` | *nix | Continuous traceroute with latency/loss per hop |
| `ipconfig` | Windows | Shows IP config (`/all` = full, `/release`+`/renew` = DHCP, `/flushdns` = clear cache) |
| `ifconfig` | legacy *nix | Views/configures interfaces (older systems) |
| `ip` | Linux | Modern: `ip addr` (addresses), `ip route` (routing table) |
| `nslookup` | all | Queries DNS servers for name resolution |
| `dig` | *nix | Detailed DNS queries and record inspection |
| `netstat` / `ss` | all / *nix | Active connections and listening ports |
| `arp` | all | Shows/edits the IP-to-MAC (ARP) cache |
| `tcpdump` | *nix | Command-line packet capture |
| `nmap` | all | Host discovery and port scanning |
| `route` / `route print` | Win / *nix | Views or edits the routing table (`netstat -r` also works) |
| `hostname` | all | Shows the local host name |
| `telnet` | all | Quick TCP port-connect test (insecure for management) |
| `show interface` / `show ip route` / `show running-config` | network OS | Platform commands for interface counters, routing table, and configuration |
| `curl` | all | HTTP(S) client — test endpoints from the CLI |
| `iperf` / `iperf3` | all | Measures throughput between two hosts |
| `ssh` | all | Encrypted remote management session |

> GUI tools: **Wireshark** (protocol analyzer). Hardware: **cable tester** (wiremap),
> **toner probe** (trace a cable), **loopback plug** (test a port), **Wi-Fi analyzer**
> (signal/channel survey), **OTDR** (fiber faults), **TDR** (copper faults).

---

## Symptom → tool

| Symptom | Reach for |
|---|---|
| "Can't reach a host at all" | `ping` |
| "Reaches some hops then stops" | `tracert` / `traceroute` / `mtr` |
| "Names fail but IPs work" | `nslookup` / `dig` (DNS) |
| "Did the client get a DHCP address?" | `ipconfig /all` (look for APIPA) |
| "Which port is a service listening on?" | `netstat` / `ss` / `nmap` |
| "What's on the wire?" | Wireshark / `tcpdump` |
| "Link won't come up / errors" | cable tester, then check interface counters |
| "Wi-Fi is slow or dropping" | Wi-Fi analyzer (channel/interference) |

## Self-test

`tracert` → ? · `nslookup` → ? · `netstat` → ? · `ip route` → ? · `nmap` → ? · `iperf` → ?
