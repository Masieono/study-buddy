# Network+ Pack — Validation and Depth Audit (2026-11)

This audit answers a simple question: does the Network+ pack meet or exceed the depth of the
completed A+ Core 2 pack, and does it pass its own regression suite? Metrics are from the live
`pack-data.js` files, not from prose counts.

## A+ Core 2 vs Network+ N10-009

| Metric | A+ Core 2 (done) | Network+ (this pack) | Result |
|---|---:|---:|---|
| Objectives | 36 | 25 | Fewer objectives, but each is broader |
| Questions (all scored) | 1,046 | 1,521 (100 more supplemental) | Net+ has 45% more scored questions |
| Questions per objective | ~29 | ~61 | Net+ has roughly 2x depth per objective |
| Challenge-difficulty items | 0 | 97 | Net+ has a real challenge tier |
| Flashcards | 70 | 95 | Net+ deeper |
| PBQs | 15 | 18 | Net+ broader |
| Typed-recall trainers | 2 (94 items) | 4 (95 items) | Net+ now adds subnetting math |
| Reference sections | 8 | 8 | Equal |
| Guides | 3 (~3,100 words) | 15 (~8,000 words) | Net+ deeper |
| Cheat sheets | 3 (~1,700 words) | 8 (~5,700 words) | Net+ deeper |

**Conclusion:** the Network+ pack already exceeded the A+ pack in question, flashcard, PBQ,
challenge, guide, and cheat-sheet depth before this pass. The pass closed the remaining
trainer gap by adding a 21-item subnetting math trainer and fixed validation defects.

## Defects found and fixed in this pass

1. **Over-length question.** `n10-c5-q18` had 9 choices, violating the pack's own 2–8 choice
   rule enforced by the regression suite. One valid troubleshooting step was removed from the
   choice list; the explanation now states the full seven-step methodology.
2. **24 source-record objective mismatches.** The live bank and `content-review.json` disagreed
   on 24 objective tags. Each item was reviewed against the N10-009 blueprint:
   - 14 live tags were correct; the ledger rows were updated.
   - 10 live tags were wrong; the live questions were retagged (cellular/5G and PoE to 1.5,
     SAN to 1.2, rollover cable to 1.5, media converter to 1.2, filesystem ACL to 4.1).
3. **Stale regression expectations.** `tools/test-networkplus-content.js` hard-coded
   1,213 + 150 IDs; the ledger now records 1,213 source + 453 authored records. The test now
   derives the expected total from the ledger.
4. **Stale empty-PBQ assertion.** The suite assumed domain 2 had no PBQs. It now probes an
   out-of-range domain to exercise the same empty-set guard without relying on content drift.
5. **Coverage drift.** `coverage-matrix.md` was regenerated from the corrected live bank.

## Commands run

```bash
node tools/build-manifest.js
node tools/validate-pack.js packs/networkplus-n10-009 --render
node tools/test-networkplus-content.js
```

Results:

- Validator: **all checks passed** — 25 objectives, 1,621 questions (1,521 scored / 100
  supplemental), 95 cards, 18 PBQs, 4 drill sets, 8 reference sections, render smoke test OK.
- Regression suite: **both suites passed** — content structure/source accounting and runtime
  scoring/scope/progress behavior.
- Source hash: verified locally; automatically skipped in public checkouts because the raw
  publisher source is intentionally not distributed.

## Remaining depth work (not validation failures)

1. **More configuration/interpretation PBQs.** The 18 PBQs are ordering/matching drills, not a
   full simulation of exam performance-based tasks.
2. **Applied troubleshooting scenarios.** The bank is broad, but the next gain is multi-step
   exhibits with show-command output and a single best next action.
3. **Independent factual review.** Structural and objective validation is complete; a
   second-person technical accuracy review is still worthwhile, especially for cloud, SD-WAN,
   and newer wireless items.
4. **Subnetting trainer expansion.** The new 21-item trainer covers masks, host counts, and
   network/broadcast basics; add VLSM and multi-subnet allocation drills next.
