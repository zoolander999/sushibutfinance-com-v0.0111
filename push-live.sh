#!/bin/sh
# Push to GitHub — run from repo root after logging in as MEMELANDMEMELAND
set -e
cd "$(dirname "$0")"
git status
git push origin main
echo "Done. Enable GitHub Pages: Settings → Pages → Source: GitHub Actions"
