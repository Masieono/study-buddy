# Deep Dive — Network Operations (Objectives 3.1, 3.2, 3.3, 3.5)

## Documentation & processes (3.1)

| Artifact | Shows |
|---|---|
| **Physical diagram** | Actual cabling and port connections |
| **Logical diagram** | Addressing, VLANs, traffic flows |
| **Rack diagram** | Equipment placement in racks |
| **Cable map** | Cable runs and terminations |
| **Asset inventory** | Hardware, software, licensing, warranty |
| **IPAM** | IP allocations and subnets |
| **SLA** | Agreed service expectations (uptime, response time) |
| **Wireless survey / heat map** | Coverage and signal strength |

- **Life-cycle management** — EOL/EOS tracking, software/OS/firmware patching, decommissioning.
- **Change management** — request → risk assessment → approval → implementation → verification.
- **Configuration management** — maintain **production / backup / baseline (golden)** configs.

## Monitoring (3.2)

| Technology | What it gives you |
|---|---|
| **SNMP** | Device metrics; **traps** push alerts (MIB/OIDs). v1/v2c use clear-text community strings; **v3** adds authentication + encryption |
| **Flow data** (NetFlow/sFlow/IPFIX) | Traffic-flow metadata |
| **Packet capture** | Full frames for deep analysis |
| **Log aggregation** | Syslog collector / **SIEM** correlation |
| **API integration** | Programmatic monitoring/automation |
| **Port mirroring (SPAN)** | Copy traffic to a monitoring port |

Also: network discovery, traffic analysis, and performance/availability/configuration monitoring.

## Disaster recovery (3.3)

| Metric | Meaning |
|---|---|
| **RPO** | Max tolerable **data loss** (time) |
| **RTO** | Target **restore time** |
| **MTTR** | Mean time to repair |
| **MTBF** | Mean time between failures |

| Site | Readiness |
|---|---|
| **Cold** | Space/power only |
| **Warm** | Hardware ready; data restore needed |
| **Hot** | Ready with near-real-time data |

- **HA approaches:** **active-active** (both handle traffic) vs. **active-passive** (standby).
- **Testing:** tabletop exercises (discussion) and failover tests (real).

## Access & management (3.5)

| Method | Notes |
|---|---|
| **Console** | Local, out-of-band (works when the network is down) |
| **SSH** | Encrypted remote CLI |
| **GUI** | Web-based graphical management |
| **API** | Programmatic/automated management |
| **VPN** | Secures management traffic over untrusted networks (site-to-site, client-to-site; split vs. full tunnel) |

## Self-test

Physical vs. logical diagram? Which metric is data loss vs. restore time? Warm vs. hot site?
Which access method works when the network is down? What does SNMP use for alerts?
