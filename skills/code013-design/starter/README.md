# CoderDojo Tilburg challenge site

This site is built with the **code013 design system** (see the design-system folder's `DESIGN.md`) and [Astro](https://astro.build/).

```powershell
npm install        # once (needs Node 22.23.4 or newer)
npm run dev        # local preview at http://localhost:4321/
npm run build      # build to dist/ + tidy HTML + output check
npm run hash -- "antwoord"   # SHA-256 hash for a challenge answer
```

- Challenges: one folder each in `src/content/challenges/`, e.g. `03-geheime-code/` with `nl.md`, `en.md` and its scripts.
- How-to: see `GUIDE.md` in the design-system folder.
- Texts: `src/i18n/ui.ts`.
- Every component in one place: `/styleguide/`.
- Seasonal themes and their dates: `src/seasons.ts`. Preview one with `?season=kerst`.
- To deploy, upload the contents of `dist/` to any static host, or push to GitHub and use `.github/workflows/deploy.yml`. Before the first push to `main`, set Settings → Pages → Source: **GitHub Actions**. Step by step, with fixes for common problems: `GUIDE.md` §9, "GitHub Pages". For a sub-folder build, set `BASE_PATH`, e.g. `BASE_PATH=/advent/`.
