#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
npm run build
cp dist/index.html dist/404.html
git add -A
git commit -m "chore: monthly pulse update $(date +%Y-%m-%d)" || true
git push origin main
rm -rf /tmp/luv-gh-pages
git worktree add /tmp/luv-gh-pages gh-pages
find /tmp/luv-gh-pages -mindepth 1 -maxdepth 1 ! -name '.git' -exec rm -rf {} +
cp -R dist/. /tmp/luv-gh-pages/
git -C /tmp/luv-gh-pages add -A
git -C /tmp/luv-gh-pages commit -m "deploy: update luv.geta.house $(date +%Y-%m-%d)" || true
git -C /tmp/luv-gh-pages push origin gh-pages
git worktree remove /tmp/luv-gh-pages
echo "Deployed to https://luv.geta.house"
