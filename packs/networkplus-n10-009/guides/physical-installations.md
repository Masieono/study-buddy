# Deep Dive — Physical Installations (Objective 2.4)

## Locations and racks

| Term | Meaning |
|---|---|
| **MDF** | Main Distribution Frame: central wiring/equipment room; demarc, core, ISP handoff |
| **IDF** | Intermediate Distribution Frame: satellite closet per floor/area, connects to MDF |
| **Demarc** | Where the provider's responsibility ends and yours begins |
| **Rack unit (U)** | 1U = **1.75 in (44.45 mm)** of height; standard rack width **19 in** |
| **Rack sizes** | A 42U rack = 42 x 1.75 = **73.5 in** of mounting space |
| **Rack types** | 2-post (light gear), 4-post (servers), wall-mount, enclosed cabinet (lockable) |

**Airflow:** use **hot aisle / cold aisle**. Equipment fronts face the cold aisle (intake); rears face the
hot aisle (exhaust). Use blanking panels in empty U slots to stop recirculation. Match device airflow
(front-to-back vs back-to-front) to the aisle design.

## Cabling

| Item | Detail |
|---|---|
| **Patch panel** | Terminates horizontal runs (punchdown on the back, jack on the front); patch cords link to switch |
| **Fiber distribution panel** | Same for fiber; keep bend radius |
| **Horizontal cabling** | Closet to wall jack: max **90 m** permanent link; **100 m** channel including patch cords (10 m total) |
| **Plenum** | CMP, fire-resistant, low smoke; required in air-handling spaces. **Riser** (CMR) between floors |
| **Standards** | **T568A/T568B** pinouts; keep both ends the same for straight-through; different ends = crossover |
| **Cable mgmt** | Labels both ends, velcro not zip ties, separate power and data, avoid EMI sources |
| **Ethernet speed/distance** | Cat5e: 1 Gbps/100 m; Cat6: 10 Gbps to 55 m; Cat6a: 10 Gbps/100 m |

## Power and environment

| Item | Detail |
|---|---|
| **UPS** | Battery bridge for outages; line-interactive or online (double conversion = cleanest power) |
| **PDU** | Distributes power in rack; metered/switched/managed (SNMP) |
| **Redundant power** | Dual PSUs on separate **A/B feeds**, ideally different UPSs; generator for long outages |
| **Environment** | Temp roughly 64-81 F (18-27 C) per ASHRAE, humidity ~40-60% (low = ESD, high = condensation) |
| **Fire** | Clean-agent or pre-action suppression; no water over live gear |
| **Other** | Flood sensors, locks/badges, grounding and bonding |

## Worked math

- **UPS capacity:** 1500 VA at 0.9 power factor = 1500 x 0.9 = **1350 W**. A 1000 W load uses 74% (1000/1350).
- **Circuit:** 120 V x 20 A = 2400 W; continuous load limit of 80% = **1920 W**.
- **Cooling:** 3000 W of gear = 3000 x 3.412 = **10,236 BTU/hr** of heat.
- **Rack space:** 2U switch + 4 x 2U servers + 1U PDU = 11U, leaving 31U of a 42U rack.

## Exam traps

- MDF is the main room; IDFs hang off it.
- VA is not watts; multiply by power factor.
- Plenum cable goes in air-handling spaces, regardless of speed.
- Blanking panels fix hot-air recirculation, not more fans.
- 100 m is the **channel** limit; permanent link is 90 m.

## Quick check

- [ ] 1U in inches? (1.75)
- [ ] Which room holds the demarc and core? (MDF)
- [ ] Which UPS type gives constant inverter power? (online/double conversion)
- [ ] Why two PSUs on different feeds? (redundancy)
- [ ] Faces of racks in hot/cold aisle design? (front to cold, rear to hot)
