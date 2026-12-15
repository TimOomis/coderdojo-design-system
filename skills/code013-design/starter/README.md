# CoderDojo Tilburg challenge site

This site is built with the **code013 design system** (see the design-system folder's `DESIGN.md`) and [Astro](https://astro.build/).

```powershell
npm install        # once (needs Node 22.23.4 or newer)
npm run dev        # local preview at http://localhost:4321/
npm run build      # build to dist/ + tidy HTML + output check
npm run hash -- "antwoord"   # SHA-256 hash for a challenge answer
```

- Challenges: `src/content/challenges/nl/` and `src/content/challenges/en/`. Use the same file name in both.
- Texts: `src/i18n/ui.ts`.
- Every component in one place: `/styleguide/`.
- To deploy, upload the contents of `dist/` to any static host.
