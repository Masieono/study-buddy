# Deep Dive — Documentation & Monitoring (Objectives 3.1, 3.2)

## Documentation

| Item | Detail |
|---|---|
| **Physical diagram** | Rooms, racks, cable runs, ports |
| **Logical diagram** | IPs, VLANs, subnets, routing, flows |
| **Wiring/floor plan** | Jacks, closets, AP placement |
| **Rack diagram** | Equipment by U position |
| **IPAM** | IP Address Management: tracks subnets, DHCP scopes, static assignments, conflicts |
| **SLA** | Contract with measurable targets (uptime, response, latency) |
| **Baseline** | Normal performance, recorded when healthy; compare to spot anomalies |
| **Inventory / labeling** | Assets, serials, lifecycle (EOL/EOS) |

## Monitoring protocols

| Tool | Detail |
|---|---|
| **SNMP** | UDP 161 (poll), 162 (trap); MIB/OID; **v3** adds auth and encryption; v1/v2c use community strings in clear |
| **NetFlow/IPFIX** | Flow records (src/dst, ports, bytes) for **who is using bandwidth**; NetFlow commonly UDP 2055 |
| **Syslog** | UDP 514; severity 0 Emergency to 7 Debug (lower = worse) |
| **SIEM** | Aggregates and correlates logs, alerts, retention |
| **Packet capture** | Full detail, most storage; **port mirror/SPAN** or TAP |
| **Interface stats** | Errors, discards, CRC, utilization, **link state** |
| **Environmental** | Temperature, humidity, power sensors |

**Anomaly alerting:** alert on deviation from baseline (thresholds, trends, sudden traffic spike),
not only on up/down.

## Change and configuration management

Change request -> risk/impact review -> approval (CAB) -> maintenance window -> implement -> test ->
**rollback plan** -> document. **Configuration management** keeps **golden/standard configs**, backups
and version history so drift is detectable.

## Worked scenarios

1. **SLA 99.99% uptime** allows 0.0001 x 525,600 min/yr = **52.56 min/yr** (~4.32 min per 30-day month).
   99.9% = 525.6 min = **8.76 h/yr**; 99.999% = **5.256 min/yr**.
2. **Availability** = MTBF / (MTBF + MTTR) = 1000 / (1000 + 2) = **99.80%**.
3. **Utilization:** 400 Mbps average on a 1 Gbps link = 40%.
4. **Who is saturating the WAN?** NetFlow. **Why is the router rebooting?** syslog/SNMP trap.
5. Syslog message "severity 3" = Error; it is more urgent than severity 6 (Informational).

## Exam traps

- SNMPv1/v2c are not secure; **v3** is.
- Traps are sent by the agent unsolicited; polls are by the manager.
- NetFlow is statistics about flows, not payload.
- Baseline must be taken during normal operations, not during an outage.
- Skipping a rollback plan or approval is a change-management failure.

## Quick check

- [ ] Port for SNMP traps? (UDP 162)
- [ ] Which syslog level is most severe? (0)
- [ ] What tracks DHCP/static assignments? (IPAM)
- [ ] Downtime at 99.9%? (8.76 h/yr)
- [ ] Which tool correlates logs? (SIEM)
