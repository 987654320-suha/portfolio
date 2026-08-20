# Suhani Shinde — Portfolio

A from-scratch rebuild of your portfolio: a deep-ocean "systems console"
aesthetic (Space Grotesk + Inter + JetBrains Mono, an animated retrieval-network
canvas in the hero, a live-looking status console, ambient rising bubbles, and
your original dolphin mascot as a click-for-a-message easter egg) built around
your real work.

No build step. It's plain HTML/CSS/JS, so you can open `index.html` directly
or drop the folder straight into GitHub Pages, Netlify, or Vercel.

## Files

```
portfolio/
├── index.html      ← all content lives here
├── style.css        ← design system (colors, type, layout, animation)
├── script.js         ← canvas animation, bubbles, dolphin, scroll reveals, counters
├── images/           ← your profile photo, project screenshots, dolphin mascot
└── README.md
```

## Quick start

1. Unzip the folder.
2. Open `index.html` in a browser to preview it locally — everything works
   with no server and no `npm install`.
3. To publish for free on GitHub Pages:
   - Push these files to your `987654320-suha/portfolio` repo (replacing the
     old `index.html`, `style.css`, `script.js`).
   - In the repo, go to **Settings → Pages**, set the source to the `main`
     branch, root folder, and save.
   - Your site will be live at `https://987654320-suha.github.io/portfolio/`.

## Things you'll likely want to personalize

- **Project links** — the project cards don't currently link out to GitHub
  repos or live demos. If any have public repos or deployed URLs, tell me
  and I'll wire up link buttons on the cards.
- **Resume/CV** — if you have a PDF resume, I can add a "Download CV" button
  next to the contact section.
- **DIPEX details** — each year now has its own card. If you want the
  specific project title/ranking shown for the 2026 win, send it over.
- **Colors** — every color is a CSS variable at the top of `style.css`
  (`:root { --bg, --accent-gold, --accent-cyan, ... }`) if you want to shift
  the palette later — it's a deep-ocean navy/teal/coral theme right now.
- **Dolphin messages** — the mascot's rotating quips live in `script.js`
  inside `initDolphin()` — edit the `messages` array to change what it says.

## Sections included

1. **Hero** — profile photo, animated node-network canvas, rotating headline, live status console
2. **About** — bio + stat cards (6 engines, 2× DIPEX, 1 patent, 7 systems)
3. **Work — The Engine Room** — CogniSphere, NexusMind, YorAI, SUIIS Beauty, AgriSense AI + pomegranate dashboard
4. **Work — The Workshop** — Expense Tracker, Pet Feeder (ESP32), Banana Fiber Project, DocDefender, each with its original screenshot
5. **Research & IP** — a 5-stage pipeline from "system built" to "official filing"
6. **Toolkit** — skills grouped by AI/retrieval, backend, frontend, engineering practice
7. **Build Log** — chronological history of how the work developed
8. **Recognition — Innovation & Competitions** — DIPEX 2025 and DIPEX 2026 as separate cards
9. **Recognition — Co-Curricular Track** — book presentation win, Kurash gold, Kathak
10. **Contact** — email, WhatsApp, GitHub, LinkedIn, Instagram
11. **Dolphin mascot** — floating bottom-right, bobs gently, click it for a rotating message; ambient bubbles drift across the whole page as a quiet ocean motif throughout
