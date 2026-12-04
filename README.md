# Classic Dark Box-Grid Portfolio (`ANKIT.SYS // v2.1`)

Personal portfolio for **Ankit (`AnkitLuphraX`)** — built with semantic **HTML5**, **CSS Grid**, and **Vanilla JavaScript** in a classic dark technical box-grid architecture, wired to `ankitbaghel.tech` and `https://api.ankitbaghel.tech`.

## Features

- **Classic Dark Box-Grid System** with corner-tick `.tech-box` cards and cursor spotlight tracking
- **Interactive Mini Terminal** (`help`, `whoami`, `ls projects`, `ls upcoming`, `ls stack`, `ls exp`, `contact`, `theme <mode>`, `clear`)
- **Live GitHub Sync** (`api.github.com` user stats + latest repos for `AnkitLuphraX` with 10-min `sessionStorage` cache & offline fallback)
- **8 Shipped GitHub Projects & 3 Upcoming Builds** with category filters, live keyword search, progress bars, and inspect modal
- **Experience & Milestones** section + clean **Print / Save PDF Resume** stylesheet (`@media print`)
- **Command Palette (`Ctrl+K` / `Cmd+K`)** & **4 Accent Presets** (`Emerald`, `Cyan`, `Amber`, `Mono`) saved in `localStorage`
- **Automated Contact API** powered by Cloudflare Workers (`https://api.ankitbaghel.tech`) + Resend (instant Gmail notification + sender auto-reply) with honeypot bot protection

## File Structure

- `index.html` — Layout, SEO/OpenGraph tags, terminal, experience, and modal/command palette markup
- `styles/main.css` — Classic dark design tokens, accent presets, cursor spotlight, terminal & print styles
- `data/portfolio.js` — Single source of truth for profile, GitHub sync, stack, projects, upcoming builds, experience, and contact endpoints
- `scripts/app.js` — Interactive runtime (GitHub sync, terminal, search, filtering, scroll-spy, command palette, Worker form dispatch)
- `assets/favicon.svg` — Vector tech-box favicon
- `robots.txt` & `sitemap.xml` — Search engine indexing metadata for `https://ankitbaghel.tech/`
- `.github/workflows/deploy.yml` — Automated GitHub Pages deployment workflow

## Publishing

### Option A: Cloudflare Pages (Recommended with `ankitbaghel.tech`)
1. Push this folder to a GitHub repository.
2. In **Cloudflare Dashboard → Workers & Pages → Create application → Pages → Connect to Git**, select the repo.
3. Leave build command empty and output directory as `/` (root), then deploy.
4. Under **Custom domains**, add `ankitbaghel.tech` (and `www.ankitbaghel.tech`).

### Option B: GitHub Pages
1. Push this repository to GitHub (`main` or `master` branch).
2. In your GitHub repo go to **Settings → Pages → Source** and select **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` deploys automatically on every push.
