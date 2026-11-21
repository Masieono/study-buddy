# CompTIA Network+ (N10-009) — Study Hub

Scored practice targets **N10-009**. Supplemental material is flagged separately and is excluded from scoring.

> **Status:** Accuracy and completeness pass complete (2026-10): every existing question re-reviewed and corrected, 303 new questions, 55 flashcards, 10 PBQs and 6 guides added. A 2026-11 validation pass fixed the one 9-choice item that exceeded the choice limit and reconciled 24 source-record objective tags with the live bank; the regression suite now passes.
> **1,521 scored questions + 100 flagged supplemental questions**, 95 flashcards, 18 PBQs,
> 4 trainers (95 items), and corrected existing references/guides. Source structure and
> objective tags have been reviewed; this is not a claim that every source statement has
> received independent factual verification. See [content-review.json](content-review.json),
> [coverage-matrix.md](coverage-matrix.md), and [AUTHORING.md](AUTHORING.md).

## What's in here

| File / folder | What it is | When to use it |
|---|---|---|
| **`index.html`** | This pack's launcher for the generic study engine (`../../engine/`): weighted practice tests, PBQ-style ordering/matching drills, spaced-repetition flashcards, typed-recall trainers, weak-area dashboard, and quick reference. Runs offline; progress saves in your browser. | Daily. |
| **`pack-data.js`** | All of this pack's content (objective map, domains/weights, questions, flashcards, PBQs, drill sets, reference material) in the engine's pack format. Edit this to add content; see `../../engine/PACK_FORMAT.md` for the field reference. | When adding/editing content. |
| **`AUTHORING.md`** | Live-content editing, provenance, scope flags, and validation. | Before authoring/importing content. |
| **`objectives-map.md`** | Objective summaries and key-topic clusters with a self-rating tracker. | Weekly, to see coverage. |
| **`coverage-matrix.md`** | Scope boundary, per-objective question counts, metadata policy, and the target shape. | When expanding or auditing content. |
| **`overview.md`** | Readable overview of the five domains. | First read-through and review. |
| **`guides/`** | Deep-dive helper docs (e.g. `subnetting-and-ip-addressing.md`). | When a topic needs depth. |
| **`cheatsheets/`** | Rote-memorization references, including `acronyms-glossary.md`. | Last-minute cramming + drilling. |
| **`Helper Docs/`** | Raw sources (`Sources/`) and historical import drafts (`Practice-Questions/`). | For provenance and source review; edit the live pack directly. |

## How to open the study hub

Double-click **`index.html`** — it opens in any browser, no internet needed. Your quiz
history, flashcard schedule, and weak-area stats are stored locally in that browser (via
`localStorage`), so use the same browser each time. Nothing is uploaded anywhere. This corrected edition uses a new progress namespace so old
mis-tagged answers do not distort the dashboard. Earlier browser scores/schedules are retained
under the previous storage keys; they are not deleted or mixed into the corrected edition.

## The exam itself — things to internalize now

- **Budget time for PBQs.** Practice reading the scenario and checking the requested outcome.
  Use the exam interface's review features where available; do not assume fixed question
  order or publicly known per-question scoring weights.
- **Answer the question they asked.** Network+ is heavily situational: "A user reports X —
  what do you do **FIRST**?" Trap answers are usually valid *later* steps. Watch for
  **FIRST / NEXT / BEST / MOST likely**.
- **Use the stated evidence and scope.** Apply the N10-009 methodology and choose the
  defensible answer for the scenario; source-book keys can contain errors.
- **Passing is a scaled 720/900.** A practice percentage cannot be converted directly to
  the certification score.

## Domain weights (plan your time)

| # | Domain | Weight |
|---|--------|-------:|
| 1.0 | Networking Concepts | 23% |
| 2.0 | Network Implementation | 20% |
| 3.0 | Network Operations | 19% |
| 4.0 | Network Security | 14% |
| 5.0 | Network Troubleshooting | 24% |

## Iterating on this resource

This pack is built to grow. the study hub tracks your weak-area data —
use it to decide what to add next:

- **Add questions** to any objective (the bank is tagged by objective #).
- **Write a deep-dive guide** in `guides/` for a specific weak objective.
- **Add a cheat sheet** in `cheatsheets/` for anything that turns out to be pure memorization.
- **Add a typed-recall drill set** in `DRILL_SETS` for command/protocol memorization.

See [`../../engine/PACK_FORMAT.md`](../../engine/PACK_FORMAT.md) for the full data contract.

---

*Objective coverage aligned to the official CompTIA Network+ N10-009 Exam Objectives,
document version 4.0 (exam version V9). Always confirm final details against the current
official objectives PDF.*
