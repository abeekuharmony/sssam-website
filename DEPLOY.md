# Deploying the SSSAM Limited website

This site is a **static export** — `next build` turns it into plain
HTML/CSS/JS in the `out/` folder, which can be hosted anywhere. No Node
server is required.

---

## 1. Build the site

```bash
npm install      # first time only
npm run build
```

This creates/updates the **`out/`** folder. Everything the site needs is in
there.

---

## 2a. Go live on cPanel (your production host)

1. Run `npm run build`.
2. Open cPanel → **File Manager** → `public_html`.
3. Upload the **contents of `out/`** (not the `out` folder itself) into
   `public_html`. The easiest way: in the `out` folder select all, zip it,
   upload the zip to `public_html`, then "Extract" in cPanel.
4. Confirm `public_html` contains `index.html`, an `about/` folder, a
   `services/` folder, etc.
5. Visit your domain — the site is live.

To update later, just rebuild and re-upload the `out/` contents (overwrite).

> Tip: because `next.config.ts` sets `trailingSlash: true`, every page is a
> folder with its own `index.html`, so clean URLs work with no extra server
> config.

---

## 2b. Show a client a preview BEFORE going live

You have two easy options that don't touch your live domain:

### Option A — Instant, no setup (Netlify Drop)
1. Run `npm run build`.
2. Go to **https://app.netlify.com/drop**.
3. Drag the **`out/`** folder onto the page.
4. Netlify gives you a shareable link like `https://random-name.netlify.app`
   — send it to your client. (Free; the link stays up.)

### Option B — Auto-updating preview from GitHub (recommended)
Connect the GitHub repo (see section 3) to a free host so every push builds a
fresh preview automatically:

- **Cloudflare Pages** (`pages.cloudflare.com`) or **Netlify**
  (`app.netlify.com`) → "Add site" → "Import from Git" → pick the repo.
- Build command: `npm run build`
- Output directory: `out`
- It gives a URL like `https://sssam.pages.dev` that updates on every push.

Share that URL with the client. It is separate from your live cPanel site.

---

## 3. Put the code on GitHub

The repo is already initialised locally with a first commit. To push it:

1. Go to **https://github.com/new** and create an **empty** repository
   (e.g. `sssam-website`). Do **not** add a README, .gitignore, or licence —
   the project already has them.
2. Copy the repo URL, then run (replace the URL with yours):

```bash
git remote add origin https://github.com/YOUR-USERNAME/sssam-website.git
git push -u origin main
```

From then on, save changes with:

```bash
git add -A
git commit -m "Describe what changed"
git push
```

---

## 4. (Later) Automatic deploy to cPanel on every push

Optional, once you're ready: a GitHub Action can build the site and upload
`out/` to cPanel over FTP automatically whenever you push to `main`. Ask and
we'll add a `.github/workflows/deploy.yml` plus the cPanel FTP setup steps.

---

## Before go-live checklist (things to replace)

- [ ] **Web3Forms key** — put your real key in `src/data/site.ts`
      (`web3formsKey`). The contact form needs it to send.
- [ ] **Phone numbers & address** — `src/data/site.ts`.
- [ ] **Real photos** — drop images into `public/images/` at the named paths
      (e.g. `hero-construction.jpg`, `about-team-1.jpg`, the `projects/` and
      `team/` images). Names are listed throughout the code as `⚠️ PLACEHOLDER`.
- [ ] **Map** — replace the placeholder on the Contact page with a Google Maps
      embed iframe.
- [ ] **Leadership** — real names, roles, photos in `src/data/team.ts`.
