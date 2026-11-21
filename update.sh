#!/usr/bin/env bash
# =============================================================================
# Study Buddy updater
#   Pulls the newest revision from GitHub, rebuilds the image, and restarts the
#   container. Study progress lives in your browser's localStorage, so a
#   rebuild never touches it.
#
# Usage:
#   ./update.sh                 pull + rebuild + restart (default)
#   ./update.sh --no-pull       rebuild/restart the current checkout
#   ./update.sh --no-start      pull only, leave the running container alone
#   STUDY_BUDDY_PORT=8004 ./update.sh
#
# First run also works: it builds and starts the container.
# =============================================================================
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

PORT="${STUDY_BUDDY_PORT:-8003}"
DO_PULL=1
DO_START=1

for arg in "$@"; do
  case "$arg" in
    --no-pull)  DO_PULL=0 ;;
    --no-start) DO_START=0 ;;
    -h|--help)
      cat <<'EOF'
Study Buddy updater

  ./update.sh                 pull + rebuild + restart (default)
  ./update.sh --no-pull       rebuild/restart the current checkout
  ./update.sh --no-start      pull only, leave the running container alone
  STUDY_BUDDY_PORT=8004 ./update.sh

First run also works: it builds and starts the container.
Progress is stored in your browser, not in the container.
EOF
      exit 0
      ;;
    *) echo "Unknown option: $arg (try --help)" >&2; exit 2 ;;
  esac
done

if [ "$DO_PULL" -eq 1 ]; then
  if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    echo "==> Fetching latest changes"
    git fetch --prune
    if ! git pull --ff-only; then
      echo "" >&2
      echo "Could not fast-forward. Commit or stash local changes, then re-run:" >&2
      echo "  git stash && ./update.sh" >&2
      exit 1
    fi
  else
    echo "!! Not a git checkout; skipping pull. Use --no-pull to silence this." >&2
  fi
fi

if [ "$DO_START" -eq 0 ]; then
  echo "==> Pull complete; container left unchanged (--no-start)."
  exit 0
fi

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is required to run the containerized app." >&2
  echo "Install Docker Engine/Desktop, or serve this folder with any static web server." >&2
  exit 1
fi

echo "==> Building and starting Study Buddy on port ${PORT}"
if docker compose version >/dev/null 2>&1; then
  STUDY_BUDDY_PORT="$PORT" docker compose up -d --build --remove-orphans
elif command -v docker-compose >/dev/null 2>&1; then
  STUDY_BUDDY_PORT="$PORT" docker-compose up -d --build --remove-orphans
else
  docker build -t study-buddy:latest .
  docker rm -f study-buddy >/dev/null 2>&1 || true
  docker run -d --name study-buddy --restart unless-stopped -p "${PORT}:80" study-buddy:latest
fi

echo ""
echo "Study Buddy is running: http://localhost:${PORT}/"
echo "Packs:                  http://localhost:${PORT}/#packs"
echo "Progress is saved in your browser and survives updates."
