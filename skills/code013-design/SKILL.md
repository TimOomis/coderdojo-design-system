---
name: code013-design
description: Design system and Astro starter for CoderDojo Tilburg / code013.nl static sites, especially programming and "hacking" challenge sites for kids. Use when creating, styling or extending any code013 or CoderDojo Tilburg website, challenge page, or component, so it matches code013.nl (purple #642580, light/dark, NL/EN).
---

# code013 design system

This skill's folder (`${CLAUDE_SKILL_DIR}`) holds the code013 design system. Before you write any markup or styles, read the two files next to this one:

1. **[AGENTS.md](AGENTS.md)**: how to start a new site from `starter/`, the hard rules and the checklist.
2. **[DESIGN.md](DESIGN.md)**: the tokens, components, i18n, challenge rules and accessibility.

Quick summary, in case you need only a small change:

- **New site:** copy `${CLAUDE_SKILL_DIR}/starter` into the target folder (without `node_modules`, `dist` and `.astro`), run `npm install`, edit `src/i18n/ui.ts`, then add challenges in `src/content/challenges/{nl,en}/`.
- **Styling:** use only `public/css/code013.css` and its tokens. No `<style>` in components, no new colours, fonts or frameworks.
- **Text:** all of it in Dutch (`/`) and English (`/en/`), through `src/i18n/ui.ts` or Markdown files per language. Never hard-code text in a component or page.
- **Readable output:** the HTML stays unminified, because kids read the source. `npm run build` must pass its output check.
- **Living reference:** `/styleguide/` in the starter shows every component.
