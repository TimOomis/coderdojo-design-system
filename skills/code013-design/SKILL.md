---
name: code013-design
description: Design system and Astro starter for CoderDojo Tilburg / code013.nl static sites, especially programming and "hacking" challenge sites for kids. Use when creating, styling or extending any code013 or CoderDojo Tilburg website, challenge page, or component, so it matches code013.nl (purple #642580, light/dark, NL/EN).
---

# code013 design system

This skill's folder (`${CLAUDE_SKILL_DIR}`) holds the code013 design system. Before you write any markup or styles, read the files next to this one:

1. **[AGENTS.md](AGENTS.md)**: how to start a new site from `starter/`, the hard rules and the checklist.
2. **[DESIGN.md](DESIGN.md)**: the tokens, components, i18n, challenge rules and accessibility.
3. **[GUIDE.md](GUIDE.md)**: step by step: building pages, adding challenges, interactive widgets, confetti, seasonal themes, deploying (GitHub Pages, sub-folders, private repos).

Quick summary, in case you need only a small change:

- **New site:** copy `${CLAUDE_SKILL_DIR}/starter` into the target folder (without `node_modules`, `dist` and `.astro`), run `npm install`, edit `src/i18n/ui.ts`, then add challenges as folders in `src/content/challenges/` (`<nr-name>/nl.md`, `en.md`, scripts).
- **Styling:** use only `public/css/code013.css` and its tokens. No `<style>` in components, no new colours, fonts or frameworks.
- **Text:** all of it in Dutch (`/`) and English (`/en/`), through `src/i18n/ui.ts` or Markdown files per language. Never hard-code text in a component or page.
- **Paths:** never hard-code `/…`; use `getRelativeLocaleUrl()` for pages and `asset()` (`src/lib/paths.ts`) for files, so sites also work in a sub-folder.
- **Readable output:** the HTML stays unminified, because kids read the source. `npm run build` must pass its output check.
- **Living reference:** `/styleguide/` in the starter shows every component.
