# Mahizha Stitcher — GitHub Pages Deployment Guide

Free hosting (₹0) via GitHub Pages. Follow these steps exactly.

## Files required in the repository root

```
index.html            ← homepage (must be in root)
mahizha.css           ← styles
app.js                ← scripts
favicon.png           ← browser tab icon
apple-touch-icon.png  ← iOS home-screen icon
manifest.webmanifest  ← PWA install metadata
robots.txt            ← search crawler rules
sitemap.xml           ← Google sitemap
tailoring.jpg         ← OG/social share image
logo.png, hero.jpg, blouse-designs.png, saree-packaging.png,
aari.avif, zardosi.avif, mehndi.jpeg, saree-drape.jpg,
thread-mirror.jpg, mirror-work.jpg   ← images
```
Do NOT upload: `_seo_*.png`, `_gp_mobile.png`, `_shot_seo.mjs`, `alteration.htm`,
or the old files with spaces in their names (copies were made under clean names).

---

## 1. Create the GitHub repository

1. Go to **https://github.com/new** and sign in (create a free account if needed).
2. Repository name: **`mahizha-stitcher`**
3. Visibility: **Public** (required for free GitHub Pages).
4. Click **Create repository**.

## 2. Upload the website files

**Easiest (browser):**
1. On the new repo page click **"uploading an existing file"**.
2. Drag & drop ALL the files listed above.
3. Commit message: `Initial website upload` → **Commit changes**.

**Or with Git (command line):**
```
cd "c:\Users\Admin\Downloads\website 2"
git init
git add .
git commit -m "Initial website upload"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/mahizha-stitcher.git
git push -u origin main
```

## 3. Turn on GitHub Pages

1. Repo → **Settings** → left sidebar **Pages**.
2. Under "Build and deployment": Source = **Deploy from a branch**,
   Branch = **main**, Folder = **/(root)** → **Save**.
3. Wait 1–3 minutes. Your site goes live at:

   **https://YOUR-USERNAME.github.io/mahizha-stitcher/**

## 4. IMPORTANT — replace the placeholder URL

The site files contain `YOUR-USERNAME` placeholders. After you know your real
username, run this once (PowerShell, inside the website folder):

```
node -e "const fs=require('fs');for(const f of ['index.html','robots.txt','sitemap.xml']){let t=fs.readFileSync(f,'utf8');t=t.split('YOUR-USERNAME').join('YOUR-REAL-USERNAME');fs.writeFileSync(f,t)}"
```
(Replace `YOUR-REAL-USERNAME` with your GitHub username, then commit & push again.)

Verify the site loads, then test in browser console that no 404s appear.

## 5. Google Search Console setup

1. Go to **https://search.google.com/search-console** → **Add property**.
2. Choose **URL prefix** → enter `https://YOUR-USERNAME.github.io/mahizha-stitcher/`.
3. Verify ownership (the "HTML file" or "Google Analytics" method; GitHub Pages
   allows uploading the verification HTML file to the repo root).
4. Once verified: **Sitemaps** → enter `sitemap.xml` → **Submit**.
5. Use **URL Inspection** → enter homepage URL → **Request indexing**.

Also create a **Google Business Profile** (google.com/business) for
"Mahizha Stitcher, Ambasamudram, Tirunelveli" — this drives Maps visibility and
"tailor shop near me" results. Then add your site link to the profile.

> Note: indexing usually happens within days, but ranking is never guaranteed —
> it depends on competition, distance, relevance and reviews over time.

## 6. Final verification checklist

- [ ] Site opens at https://YOUR-USERNAME.github.io/mahizha-stitcher/
- [ ] All images load (no broken icons in hero, gallery, services)
- [ ] Navigation links scroll to sections
- [ ] Mobile: burger menu opens, booking form usable
- [ ] Booking form works (saves booking locally)
- [ ] favicon.png shows in browser tab
- [ ] View-source shows correct canonical / og:url with your username
- [ ] Search Console property verified
- [ ] sitemap.xml submitted, indexing requested
