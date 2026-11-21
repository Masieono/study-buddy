# Deep Dive — Cabling & Hardware Tools (Objectives 5.2, 5.5)

## Tool reference

| Tool | Use |
|---|---|
| **Cable tester** | Checks continuity, shorts, opens, split pairs, miswires (pinout) on copper |
| **Certifier** | Proves a run meets a category standard (Cat6 etc.) with performance tests |
| **TDR** | Time-Domain Reflectometer: sends pulse down **copper**, locates break/short by reflection distance |
| **OTDR** | Optical TDR: locates fiber breaks, bends, splice/connector loss and length |
| **Tone generator + probe** | Traces a cable through walls/panels (the "fox and hound") |
| **Crimper** | Attaches RJ45 plugs to cable |
| **Punchdown tool** | Seats wires into 110/66 blocks, patch panels, keystone jacks |
| **Cable stripper / snips** | Prepare conductors |
| **Fusion splicer** | Permanently melts two fibers together (lowest loss) |
| **Fiber cleaver / cleaning kit** | Clean flat end-face; dirty connectors are a leading cause of fiber loss |
| **Optical power meter** | Measures received light in **dBm**; with a light source gives loss in dB |
| **Loopback plug** | Returns transmit to receive to test a port/NIC |
| **Wi-Fi analyzer** | Shows SSIDs, channels, signal, interference |
| **Spectrum analyzer** | Sees non-Wi-Fi RF interference |
| **Multimeter** | Voltage/continuity/resistance |
| **PoE tester** | Verifies PoE class and wattage delivered |

## Symptoms -> tool

| Symptom | Tool |
|---|---|
| Link down after new termination | Cable tester |
| Which wall jack is this cable? | Tone generator and probe |
| Break somewhere along a 70 m copper run | TDR |
| Fiber link dark, find where | OTDR (or visual fault locator) |
| Fiber link works but high loss | Clean ends, power meter + source |
| Need to test a switch port or NIC | Loopback plug |
| Slow wireless in one area | Wi-Fi analyzer (channel overlap) |
| PoE camera not powering | PoE tester / check budget |
| Wires pulled loose on a patch panel | Punchdown tool |

## Worked loss budget

10 km single-mode at 1310 nm: fiber 10 x 0.35 dB/km = 3.5 dB; two connectors at 0.5 dB = 1.0 dB;
two splices at 0.1 dB = 0.2 dB. Total = **4.7 dB**. With transmit power of -3 dBm, expected receive
power = -3 - 4.7 = **-7.7 dBm**. If the meter reads -15 dBm, there is ~7.3 dB extra loss: dirty
connector, bad splice, or macrobend.

## Exam traps

- TDR = copper; OTDR = fiber.
- Cable tester says "continuity okay" does not mean it meets Cat6; a certifier does.
- A tone generator needs a **probe** to follow the signal.
- Wi-Fi analyzer shows Wi-Fi only; spectrum analyzer sees any RF.
- Loopback tests the **local** interface, not the path.
- dBm is absolute power; dB is relative loss.

## Quick check

- [ ] Tool to locate a fiber break? (OTDR)
- [ ] Tool to find a cable in a bundle? (tone generator and probe)
- [ ] Terminates wire onto 110 block? (punchdown)
- [ ] Permanent fiber join? (fusion splicer)
- [ ] First fix for high fiber loss? (clean connectors)
- [ ] Split pairs detected by? (cable tester with pair mapping)
