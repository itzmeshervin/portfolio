#!/bin/bash
# Commit and push changes to GitHub. GitHub Actions builds and deploys to https://me.sherver.in
set -e

MSG="${1:-Update site $(date '+%Y-%m-%d %H:%M')}"

echo "=== 1. Test build ==="
npm run build

echo "=== 2. Commit changes ==="
git add -A
if git diff --cached --quiet; then
  echo "No changes to commit."
else
  git commit -m "$MSG"
fi

echo "=== 3. Push to GitHub ==="
git push origin main

echo "=== Pushed! Deploy progress: https://github.com/itzmeshervin/portfolio/actions ==="
