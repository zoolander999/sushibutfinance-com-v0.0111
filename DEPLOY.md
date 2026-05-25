# Deploy live (GitHub + Vercel)

## 1. Push to GitHub (required first)

This machine’s SSH key is tied to a user **without** access to `MEMELANDMEMELAND/superbstarlings-com-1.25`. On your Mac, logged in as someone with write access:

### Option A — GitHub CLI (fastest)

```bash
brew install gh   # if needed
gh auth login     # choose GitHub.com → HTTPS → login as MEMELANDMEMELAND
cd /Users/BPMOG88/superbstarlings-com-1.25
git push origin main
```

### Option B — SSH key on the org account

Add your Mac’s public key (`~/.ssh/id_ed25519.pub` or `id_rsa.pub`) to the **MEMELANDMEMELAND** GitHub account (or a bot user with repo access), then:

```bash
cd /Users/BPMOG88/superbstarlings-com-1.25
git push origin main
```

### Option C — Personal access token (HTTPS)

```bash
git remote set-url origin https://github.com/MEMELANDMEMELAND/superbstarlings-com-1.25.git
git push origin main
# Username: your-github-username  Password: ghp_xxxx (PAT with repo scope)
```

You should see **6–7 commits** publish (nav fix → v0.01 → showtime assets).

---

## 2. Vercel (recommended for live site)

1. Go to [vercel.com/new](https://vercel.com/new) → **Import** `MEMELANDMEMELAND/superbstarlings-com-1.25`
2. Framework preset: **Other** (static site — no build)
3. Root directory: `.`
4. Build command: leave **empty**
5. Output directory: `.`
6. Deploy

`vercel.json` in the repo already sets caching and security headers.

### Custom domain (superbstarlings.com)

1. Vercel project → **Settings → Domains** → add `superbstarlings.com` and `www`
2. At your DNS host, point to Vercel (A/CNAME records Vercel shows)
3. Remove or pause **GitHub Pages** on the same domain if both were configured — use **one** host to avoid conflicts

---

## 3. GitHub Pages (alternative)

Repo → **Settings → Pages → Source: GitHub Actions** (workflow already in `.github/workflows/pages.yml`).

Do not use Pages + Vercel on the same apex domain.

---

## Verify after deploy

- [ ] Home hero video or poster loads
- [ ] Reels swipe and play (or poster fallback)
- [ ] Mobile menu + Join modal
- [ ] `brand-kit.html` and `newsroom.html`
- [ ] Sound toggle (after user gesture)
