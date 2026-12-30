# Focus 2027

An installable, offline-capable 2027 life planner and vision board where every day paints its own sunrise.

**Made by [@aiandashish](https://www.instagram.com/aiandashish/)**  
The creator requires keeping the `"Made by @aiandashish"` credit in every copy of the app and documentation.

---

## Features

- **Today** — Animated sunrise hero & live clock, habits with streaks, Top 3 priorities, today's schedule strip, quick notes inbox, Body & Mind trackers (water, sleep, training, reading), full-screen Focus timer (waves, rain, music), mood selector & Close the Day card.
- **Week** — Weekly review with sunrise tiles, **Replay this week** video export, weekly habit grid, journal entries, draggable time-block calendar with Undo, Copy last week, starter week, and local `.ics` / `.zip` calendar file import.
- **Vision** — Illustrated goal posters (with custom photo upload stored in IndexedDB), monthly 3-goal climb, Manifesting 2027 words, sealed letter to 31 Dec 2027, interactive World Map / spinning 3D Globe, savings jars, monthly investing tracker, safety net checklist, and **Save wallpaper**.
- **Year** — 12-month planner grid, Dates that matter (with India holidays 2027, India tax dates, and long weekends), Q1–Q4 roadmap & check-ins, 27 things stamps, full sunrise calendar, **Play my year** video export, year numbers, milestones, and life balance radar.
- **Offline & Private** — Self-hosted fonts (`Barlow`, `Barlow Condensed`, `Instrument Serif`), service worker precaching (`vite-plugin-pwa`), zero external accounts or tracking. Everything stays in your browser's `localStorage` and `IndexedDB`.
- **Full Backup & Restore** — Export or import a single `.json` backup file containing all entries, preferences, timer state, and uploaded goal photos (validated on import).
- **10 Themes & Sound** — Built-in sunrise themes and synthesized Web Audio sound effects/music.

> The original single-file planner (`../Focus_2027.html`) is kept completely untouched.

---

## Run Locally

Requirements: [Node.js](https://nodejs.org/) 18+ (tested with Node 24).

```bash
cd app
npm install
npm run dev
```

Build and preview the production PWA (required to test the service worker and offline mode):

```bash
npm run build
npm run preview
```

Open `http://127.0.0.1:4174/` in your browser. After the first load, the app works fully offline.

---

## Deploy for Free

Because `vite.config.js` sets `base: './'`, the built `dist/` folder works on both root domains and subpaths.

### Option A: Netlify (easiest)
1. Run `npm run build` inside `app/`.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag and drop the `app/dist` folder onto the page.
4. *(Optional)* For automatic deploys from GitHub, connect your repo with:
   - **Base directory:** `app`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

### Option B: GitHub Pages
1. Push the repository to GitHub (make sure `app/` is committed).
2. In your repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Add `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy Focus 2027
   on:
     push:
       branches: [main]
   permissions:
     contents: read
     pages: write
     id-token: true
   jobs:
     deploy:
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
         - run: npm ci
           working-directory: app
         - run: npm run build
           working-directory: app
         - uses: actions/upload-pages-artifact@v3
           with:
             path: app/dist
         - id: deployment
           uses: actions/deploy-pages@v4
   ```
4. Once deployed, open the GitHub Pages URL (HTTPS is required for PWA install & offline mode).

---

## Install on Your Phone

### Android (Chrome)
1. Open the deployed HTTPS URL in **Chrome**.
2. Tap the **⋮** menu (top right) → **Install app** (or **Add to Home screen**).
3. Confirm **Install**. Focus 2027 launches full-screen from your home screen and works offline.

### iPhone / iPad (Safari)
1. Open the deployed HTTPS URL in **Safari** *(must be Safari on iOS)*.
2. Tap the **Share** button (square with upward arrow).
3. Scroll down and tap **Add to Home Screen**.
4. Tap **Add**. Launch Focus 2027 from your home screen — it runs in standalone mode and works offline.

---

## Backup & Restore Your Data

All data stays on your device (`localStorage` keys `focus2027`, `focus2027-theme`, `focus2027-snd`, `focus2027-demo`, `focus2027-map`, `focus2027-intro`, plus goal photos in `IndexedDB` database `focus2027`, store `p`).

To move devices or keep a safe copy:
1. Open **Set up** (sliders icon) or **Keep it safe** in the footer.
2. Tap **Export backup** to download `focus-2027-backup-YYYY-MM-DD.json` (includes all planner data, preferences, timer state, and goal photos).
3. To restore, tap **Import backup** and select that `.json` file. Every key and photo data URL is validated before restoring.

---

## Calendar File Import (`.ics` / `.zip`)

Live cloud sync has been removed so the app works completely standalone. You can still bring in your schedule offline:
1. Open the **Week** tab → **Import calendar**.
2. Choose an `.ics` or `.zip` file exported from Google Calendar, Apple Calendar, or Outlook.
3. Imported events appear alongside your blocks and stay on your device.

---

## Project Structure

```
app/
├── index.html          # HTML shell & PWA meta tags
├── vite.config.js      # Vite + vite-plugin-pwa config (base: './')
├── package.json        # Dependencies & scripts
├── public/             # Favicon & PNG app icons (192, 512, maskable, apple-touch-icon)
└── src/
    ├── main.js         # Entry: self-hosted fonts, CSS, and app bootstrap
    ├── styles/
    │   ├── base.css    # Base variables & typography
    │   └── app.css     # Component & responsive styles
    ├── theme.js        # 10 sunrise themes & color tinting engine
    ├── scene.js        # Procedural painted sunrise canvas renderer
    ├── art.js          # Illustrated goal posters
    ├── sound.js        # Web Audio API synth sounds, ambient & music
    └── app.js          # Core planner, map/globe, .ics import, backup/restore
```

---

Made by **[@aiandashish](https://www.instagram.com/aiandashish/)**
