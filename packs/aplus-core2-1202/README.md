# CompTIA A+ Core 2 (220-1202) — Study Hub

Everything here targets the **current 220-1202 (V15)** exam only — not the retired 220-1102. Core 1 is already passed; this is the last piece for your A+.

## What's in here

| File / folder | What it is | When to use it |
|---|---|---|
| **`index.html`** | This pack's launcher for the generic study engine (`../../engine/`): 350-question balanced practice tests, PBQ-style ordering/matching drills, spaced-repetition flashcards, Windows and Mac/Linux typed-recall trainers, weak-area dashboard, and quick reference. Runs offline; progress saves in your browser. | Daily. |
| **`pack-data.js`** | All of this pack's content (questions, flashcards, PBQs, drill sets, reference material) in the engine's pack format. Edit this to add questions — see `../../engine/PACK_FORMAT.md` for the field reference. | When adding/editing content. |
| **`objectives-map.md`** | The full official objective list + a self-rating tracker. | Weekly, to see coverage. |
| **`coverage-matrix.md`** | Version 4.0 scope boundary, per-objective question counts, metadata policy, and PBQ coverage. | When expanding or auditing content. |
| **`overview.md`** | The readable master overview — the "spine" of all four domains in plaintext. | First read-through + review. |
| **`guides/`** | Deep-dive helper docs for tricky/weak topics *(grows as we find your weak areas).* | When a topic needs depth. |
| **`cheatsheets/`** | One-page rote-memorization references (ordered procedures, commands, Windows editions). | Last-minute cramming + drilling. |

## How to open the study hub

Just double-click **`index.html`** — it opens in any browser, no internet needed. Your quiz history, flashcard schedule, and weak-area stats are stored locally in that browser (via `localStorage`), so use the same browser each time. Nothing is uploaded anywhere.

---

## The study method (why it's built this way)

Core 2 is **memorization-heavy** (Windows editions, command-line tools, macOS/Linux commands, malware types, ordered procedures). Decades of learning-science research say two things beat everything else for this kind of material:

1. **Active recall** — testing yourself, not re-reading. Every wrong answer you get *now* is one you won't get on exam day.
2. **Spaced repetition** — reviewing an item right before you'd forget it. The flashcard engine schedules this for you automatically (SM-2 algorithm).

So the plan front-loads *reading once* and then spends most of the time *testing*.

### The exam itself — things to internalize now

- **PBQs come first.** The exam usually opens with a few performance-based questions (drag-and-drop, "configure this," "put these steps in order"). They're worth more and eat time. If one stalls you, **flag it and move on** — you can return.
- **Answer the question they asked.** Core 2 is heavily situational: "A user reports X — what do you do **FIRST**?" The trap answers are usually valid *later* steps. Watch for **FIRST / NEXT / BEST / MOST likely**.
- **CompTIA's "book answer."** They test the *by-the-book* process (change management, malware removal order, safety), not shortcuts a seasoned tech might take. Answer as the textbook prescribes.
- Passing is **700/900** — roughly 70–75%. You do **not** need perfection.

---

## Suggested schedule — "weeks out, comprehensive" track

Adjust freely; the point is *daily active recall*, not the exact days.

### Phase 1 — Foundation (build the map) · ~Week 1–2
- [ ] Read `overview.md` end to end once. Don't try to memorize — just build the mental map.
- [ ] Skim `objectives-map.md`; note anything that already feels foreign.
- [ ] Start flashcards in the hub — **15–20 min/day**, every day. Consistency > volume.
- [ ] Take **one baseline practice test** in the hub. Ignore the score; the point is to populate your weak-area dashboard.

### Phase 2 — Build & drill · ~Week 3–4
- [ ] Work through domains in weight order: **Security (28%) and OS (28%) first**, then Software Troubleshooting, then Operational Procedures.
- [ ] Keep flashcards daily.
- [ ] 2–3 practice tests/week. After each, open the **Weak Areas** tab and read up on your lowest objectives.
- [ ] Memorize the ordered procedures cold (see `cheatsheets/ordered-procedures.md`): the **10-step malware removal process** and the **CompTIA troubleshooting methodology**. These are near-guaranteed points.

### Phase 3 — Target weaknesses · ~Week 5
- [ ] Use the dashboard data: any objective under ~75% gets a deep-dive session. Tell me which ones and I'll expand the `guides/` for them.
- [ ] Do **domain-filtered** quizzes on weak objectives until they're green.
- [ ] Practice a few PBQ-style ordering/matching drills in the hub.

### Phase 4 — Final review · Last few days
- [ ] Full-length, domain-weighted practice tests until you consistently clear **80%+** (buffer above the 70% pass line).
- [ ] Cheat-sheet drills only — no new material.
- [ ] Rest the day before. Confidence + a clear head beats last-minute cramming.

**Rule of thumb:** don't book the exam until you're consistently scoring **80%+** on full domain-weighted practice tests in the hub.

---

## Iterating on this resource

This is built to grow. As your weak-area data comes in, ask me to:
- **Add more questions** to any objective (the bank is tagged by objective #).
- **Write a deep-dive guide** for a specific weak objective.
- **Add a cheat sheet** for anything that turns out to be pure memorization for you.

*Objective coverage aligned to the official CompTIA A+ Core 2 (220-1202) V15 Exam Objectives, document version 4.0 (reviewed July 2026). Always confirm final details against the current official objectives PDF.*
