# Authoring guide — Network+ (N10-009) pack

## Source of truth

Edit [pack-data.js](pack-data.js) directly. The content repair pass supersedes the historical files under Helper Docs/Practice-Questions; those drafts contain damaged parsing and keyword-based objective assignments. Do not merge them back into the live bank. The old merge tool now refuses to overwrite a curated revision. Raw sources remain unchanged for traceability.

[content-review.json](content-review.json) records the source hash, all 1,213 source question IDs/line numbers, substantive revisions, duplicate destinations, and scope decisions. A reconstructed question is an editorial adaptation of the source concept, not a claim to reproduce a missing exhibit.

## Required question metadata

| Field | Rule |
|---|---|
| id | Stable unique ID; preserve it when correcting the same item |
| obj | Current objective that the item tests; use the blueprint, not keywords |
| q / c / a / e | Self-contained prompt, 2–8 distinct choices, valid zero-based answer index or index array, and a teaching explanation |
| difficulty | foundation / exam / challenge, based on reasoning demanded rather than a quota |
| kind | recall / scenario / procedure / command / interpretation |
| source | authored, or source file plus chapter/question reference |
| alsoFrom | IDs and sources consolidated into this item |
| review | repaired, structure_and_objective_reviewed, or independently verified with a documented review |
| practice / scopeNote | Set practice:false and explain uncertain or supplemental scope; closest objective is contextual only |

For multiple answers, say exactly how many to select. Explain the correct set and important distractors. Never refer to source answer letters, because the engine shuffles choices. Include every necessary command, table, diagram description, or address in the prompt. Expand unfamiliar acronyms where they are introduced; keep definitions consistent with the glossary.

The review statuses distinguish repair/structure work from independent factual verification. Use authoritative technical references to resolve contradictions in source material. Do not infer that an imported key is correct merely because it parses.

## Validation

Run:

```bash
node tools/validate-pack.js packs/networkplus-n10-009 --render
node tools/test-networkplus-content.js
```

The 2026-11 pass corrected one over-length question and reconciled 24 source-record objective
tags with the live bank. Update [coverage-matrix.md](coverage-matrix.md) and the review ledger
when adding, removing, reclassifying, or materially changing items. The validator checks data
contracts and renderability; regression tests cover repaired content invariants, source
accounting, scope gating, port-answer distinctions, and interactive scoring. Neither replaces
an independent factual review.

## Progress compatibility

This repair uses PACK_META.progressRevision = content-v2. The engine preserves old browser storage under the old namespace and starts corrected scoring separately. Do not bump this for routine additions; use a new revision only when old aggregate scores cannot be interpreted against corrected answers/objectives.

## Further authoring

The next phase begins after the user's validation scan. Add depth according to objective gaps, including realistic scenarios and practical interpretation. Historical import machinery is not the current maintenance workflow.
