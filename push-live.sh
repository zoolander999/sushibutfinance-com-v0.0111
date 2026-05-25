#!/bin/sh
# Push to GitHub — zoolander999/superbstarlings-com-1.25 (create empty repo on github.com/new first)
set -e
cd "$(dirname "$0")"
git remote set-url origin git@github.com:zoolander999/superbstarlings-com-1.25.git
echo "Remote: $(git remote get-url origin)"
echo "Commits to push:"
git log origin/main..HEAD --oneline 2>/dev/null || git log -8 --oneline
git push -u origin main
echo ""
echo "✓ Pushed. Next: import repo at https://vercel.com/new (see DEPLOY.md)"
