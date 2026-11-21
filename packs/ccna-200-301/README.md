# Cisco CCNA (200-301 v1.1) — Study Hub

An initial, exam-aligned CCNA pack for the generic Study Buddy engine: weighted practice
tests, spaced-repetition flashcards, PBQ-style ordering/matching drills, typed-recall
trainers, a weak-area dashboard, and a quick-reference tab.

> **Blueprint:** Cisco CCNA 200-301 **v1.1** (Implementing and Administering Cisco Solutions).
> 120 minutes, US$300, multiple choice + drag-and-drop + performance-based questions,
> valid for 3 years. **v1.1 is testable through 2 February 2027.** Cisco's v2.0 blueprint
> starts 3 February 2027; confirm the current blueprint before booking. Official v1.1 PDF:
> <https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf>.

## What's in here

| File / folder | What it is | When to use it |
|---|---|---|
| **`index.html`** | This pack's launcher for the generic engine (`../../engine/`). Runs offline; progress saves in your browser. | Daily. |
| **`pack-data.js`** | All pack content: 53 objectives, 276 questions (117 foundation, 142 exam-style, 17 challenge), 110 flashcards, 15 PBQs, 4 trainers (122 items), and 12 reference sections. | When adding/editing content. |
| **`objectives-map.md`** | Every 200-301 v1.1 objective with key topics and a self-rating tracker. | Weekly, to see coverage. |
| **`coverage-matrix.md`** | Per-domain and per-objective counts plus the current content limits. | When expanding or auditing. |
| **`overview.md`** | Readable walkthrough of the six domains and the lab skills to pair with them. | First read-through. |
| **`guides/`** | Deep dives for subnetting, switching, routing/OSPF, security/ACLs, and automation. | When a topic needs depth. |
| **`cheatsheets/`** | IOS commands, ports/protocols, acronyms, and subnetting tables. | Last-minute review and drilling. |

## How to use the pack

Open **`index.html`** directly, or launch the whole app with `./update.sh` from the repo root
and choose CCNA from the pack list. Progress is stored in `localStorage` under the
`ccna-200-301` namespace, so it does not collide with the CompTIA packs.

Suggested loop:

1. Take a **20-question balanced** practice test to populate the dashboard.
2. Study the weakest objectives with the guides and flashcards.
3. Drill **IOS Commands**, **Ports**, **Acronyms**, and **Subnetting** daily for 10–15 minutes.
4. Do the 15 PBQ ordering/matching drills until the sequences and tables are automatic.
5. Finish with **90-question domain-weighted** sets and aim for a comfortable buffer above
   the exam's pass threshold. Practice percentages are not a scaled Cisco score.

## Domain weights

| # | Domain | Weight |
|---|---|---:|
| 1.0 | Network Fundamentals | 20% |
| 2.0 | Network Access | 20% |
| 3.0 | IP Connectivity | 25% |
| 4.0 | IP Services | 10% |
| 5.0 | Security Fundamentals | 15% |
| 6.0 | Automation and Programmability | 10% |

IP Connectivity is the single heaviest domain. Do not let the small weight of IP Services
and Automation tempt you into skipping them; they are predictable points.

## Hands-on lab checklist

This pack teaches the facts, but CCNA configuration questions reward muscle memory. In
Packet Tracer, CML, or real gear, practise:

- [ ] Build a two-switch topology with VLANs 10/20, a trunk, and router-on-a-stick.
- [ ] Configure Rapid PVST+ root priority, PortFast, and BPDU Guard.
- [ ] Bundle two links with LACP and verify `show etherchannel summary`.
- [ ] Configure single-area OSPFv2, set a router ID, and make LAN interfaces passive.
- [ ] Add static and floating static routes and read `show ip route` output.
- [ ] Configure PAT overload, DHCP relay, NTP, syslog, and SSH.
- [ ] Write standard and extended ACLs and test them with `ping`/`traceroute`.
- [ ] Configure port security, DHCP snooping, and Dynamic ARP Inspection.
- [ ] Trace a JSON REST response and identify the objects, keys, and arrays.

## Validation

```bash
node tools/validate-pack.js packs/ccna-200-301 --render
```

The validator checks the data contract, objective references, answer indices, duplicate
question text, flashcard key collisions, PBQ structure, drill items, reference sections, and
a headless render of the engine.

## Notes and limits

- The pack targets **200-301 v1.1**. If you sit v2.0 (from 3 February 2027), the domain
  structure changes; re-map the objectives before relying on the coverage numbers.
- Question counts are a baseline, not proof of mastery. Add scenarios for your weakest
  objectives as the dashboard reveals them.
- This is an independent study aid, not affiliated with or endorsed by Cisco. Always confirm
  exam logistics and objectives against Cisco's official exam topics.
