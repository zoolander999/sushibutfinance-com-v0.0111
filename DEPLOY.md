# Deploy live (GitHub + Vercel)

**Remote:** [github.com/zoolander999/superbstarlings-com-1.25](https://github.com/zoolander999/superbstarlings-com-1.25)

## 1. Push to GitHub (required first)

SSH on this Mac is already **zoolander999** ([profile](https://github.com/zoolander999)). The repo must exist before the first push.

### Step A — Create the repo (one time, ~30 seconds)

1. Open **[github.com/new](https://github.com/new)** while logged in as **zoolander999**
2. Repository name: `superbstarlings-com-1.25`
3. **Public**
4. Do **not** add README, .gitignore, or license (we already have commits)
5. Click **Create repository**

### Step B — Push

```bash
cd /Users/BPMOG88/superbstarlings-com-1.25
git remote set-url origin git@github.com:zoolander999/superbstarlings-com-1.25.git
git push -u origin main
```

Or run `./push-live.sh`

You should see **7+ commits** publish (nav fix → v0.01 → showtime → Vercel config).

### HTTPS alternative

```bash
git remote set-url origin https://github.com/zoolander999/superbstarlings-com-1.25.git
git push -u origin main
```

---

## 2. Vercel (recommended for live site)

1. Go to [vercel.com/new](https://vercel.com/new) → **Import** `zoolander999/superbstarlings-com-1.25`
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
