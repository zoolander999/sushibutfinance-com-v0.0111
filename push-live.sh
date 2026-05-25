#!/bin/sh
# Push to GitHub — run as a user with write access to MEMELANDMEMELAND/superbstarlings-com-1.25
set -e
cd "$(dirname "$0")"
echo "Commits to push:"
git log origin/main..HEAD --oneline 2>/dev/null || git log -5 --oneline
git push origin main
echo ""
echo "✓ Pushed. Next: import repo at https://vercel.com/new (see DEPLOY.md)"
