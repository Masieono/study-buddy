# Study Buddy

A subject-agnostic study hub for certification exams and coursework. Domain-weighted practice
tests, spaced-repetition flashcards (SM-2), PBQ-style ordering/matching drills, typed-recall
trainers, a weak-area dashboard, and a reference tab. There is no server logic, no build step,
and no account system: the app is static HTML/JS, and progress is saved in the browser.

The engine (`engine/`) has no built-in knowledge of any exam. All content lives in a **pack**:
a folder of data that the engine renders. CompTIA A+ and Network+ are the first packs, and CCNA
is the initial multi-vendor pack.

**Repository:** <https://github.com/Masieono/study-buddy>

## Available packs

| Pack | Subject | Status |
|---|---|---|
| [`packs/aplus-core2-1202/`](packs/aplus-core2-1202/) | CompTIA A+ Core 2, exam 220-1202 (V15) | Complete; no further development planned |
| [`packs/networkplus-n10-009/`](packs/networkplus-n10-009/) | CompTIA Network+, exam N10-009 (V9) | Active; expanded and validated (1,621 questions, 95 cards, 18 PBQs) |
| [`packs/ccna-200-301/`](packs/ccna-200-301/) | Cisco CCNA, exam 200-301 v1.1 | Initial build (276 questions, 110 cards, 15 PBQs, 4 trainers) |

Open the root [`index.html`](index.html) to choose a pack, or open a pack's own `index.html`
directly. Each pack keeps separate progress because `localStorage` keys are namespaced by pack
id. The pack list comes from `packs/manifest.js`; regenerate it with
`node tools/build-manifest.js` after adding or removing a pack.

## Quick start

### Option 1 — open the file

Double-click [`index.html`](index.html) or any pack's `index.html`. Everything runs over
`file://` with no internet connection. Use the same browser each time so your saved progress
is available.

### Option 2 — run the container

```bash
./update.sh
```

Then browse to <http://localhost:8003/>. The first run builds the image and starts the
container. `8003` is the default to avoid the common `8080` conflict on shared test hosts.
Later runs pull the newest revision, rebuild, and restart. Set a different host
port with `STUDY_BUDDY_PORT=8004 ./update.sh`.

Manual equivalents:

```bash
docker compose up -d --build
# or
docker build -t study-buddy .
docker run -d --name study-buddy -p 8003:80 --restart unless-stopped study-buddy
```

The image is nginx + static files. Study progress lives in your browser, not in the container,
so rebuilding the container never erases it.

### Updating

| Command | What it does |
|---|---|
| `./update.sh` | `git pull --ff-only`, rebuild the image, restart the container |
| `./update.sh --no-pull` | Rebuild and restart the current checkout |
| `./update.sh --no-start` | Pull only; leave the running container alone |
| `./update.sh --help` | Show usage |

If the pull cannot fast-forward, commit or stash your local changes first:
`git stash && ./update.sh`.

## Layout

```text
index.html                  pack chooser / landing page
Dockerfile                  nginx image for the static app
docker-compose.yml          one-service stack (port 8003 by default)
nginx.conf                  static-file server configuration
update.sh                   pull + rebuild + restart helper
engine/
  engine.js, engine.css     the generic app — no subject-specific content
  PACK_FORMAT.md            full spec for what a pack must define
  pack-template/            copy this to start a new pack
packs/
  manifest.js               generated pack list
  <pack-id>/
    index.html              copied verbatim from pack-template — the launcher
    pack-data.js            this pack's questions/flashcards/drills/reference
    README.md, guides/, cheatsheets/   supporting study material
tools/                      manifest builder, pack validator, import/provenance scripts
```

## Adding a new pack

See [`engine/PACK_FORMAT.md`](engine/PACK_FORMAT.md) for the full data contract. In short:

1. Copy `engine/pack-template/` to `packs/<your-pack-id>/`.
2. Fill in `pack-data.js` (objectives, domains, questions, flashcards, PBQs, drills, reference).
3. Copy `index.html` unchanged.
4. Run `node tools/build-manifest.js`.
5. Validate with `node tools/validate-pack.js packs/<your-pack-id> --render`.

## Trust and security

A pack is a `pack-data.js` file loaded as a script, so like any JavaScript you run,
a pack can execute code in the page. Only add packs from sources you trust, and
treat the `tools/` scripts the same way: they load pack data to validate and
index it, which runs that code on your machine too. Study progress never leaves
the browser; it is stored in `localStorage`, namespaced per pack, with no network
calls anywhere in the engine.

## Validation and CI

```bash
node tools/build-manifest.js
node tools/validate-pack.js packs/aplus-core2-1202 --render
node tools/validate-pack.js packs/networkplus-n10-009 --render
node tools/validate-pack.js packs/ccna-200-301 --render
node tools/test-networkplus-content.js
node tools/test-engine-robustness.js
```

GitHub Actions runs the same checks on every push and pull request, plus a container build.
Raw publisher source books and ingest drafts under `Helper Docs/` are intentionally excluded
from the public repository (see `.gitignore`); the Network+ regression suite skips the source
hash check when those local-only files are absent but still verifies IDs and ledger counts.

## Content and licensing notes

- Pack questions are original or adapted study material. The raw textbooks/PDFs used for
  private study are not distributed here.
- CompTIA and Cisco exam objectives are referenced for alignment only. This project is not
  affiliated with or endorsed by CompTIA or Cisco. Always confirm exam logistics and current
  objectives against the official vendor documents.

