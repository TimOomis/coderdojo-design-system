# code013 design system: instructions for agents

These are the rules for building **CoderDojo Tilburg (code013) static sites**, mostly programming and "hacking" challenge sites for kids aged 7–17. They extend https://code013.nl/ and must look like it.

- **Full spec:** [`DESIGN.md`](DESIGN.md), next to this file. Read it before you write or change markup or CSS.
- **How-to guide:** [`GUIDE.md`](GUIDE.md). It covers building pages, adding challenges, interactive widgets, confetti and deploying.
- **Reference implementation and template:** [`starter/`](starter/), an Astro project.

## Start a new site

1. Copy `starter/` into the new project folder, **without** `node_modules/`, `dist/` and `.astro/`. `<design-system>` is the folder this file is in. When this is loaded as a skill, that's `${CLAUDE_SKILL_DIR}`. For example:
   ```powershell
   robocopy "<design-system>\starter" "<new-site>" /E /XD node_modules dist .astro
   ```
   ```bash
   rsync -a --exclude node_modules --exclude dist --exclude .astro "<design-system>/starter/" "<new-site>/"
   ```
2. Run `npm install` in the new site. It needs Node 22.23.4 or newer.
3. Set the site name and description in `src/i18n/ui.ts`, for both `nl` and `en`.
4. Replace the example challenges in `src/content/challenges/`. Each challenge is one folder (e.g. `07-cookies/`) with `nl.md`, `en.md` and any scripts it uses.
5. Run `npm run dev`, then build with `npm run build`. The build also runs the output check.

## Hard rules

- **Text:** every visible text, including example and style guide texts, goes through `src/i18n/ui.ts` or per-language Markdown. Never hard-code Dutch or English text in a component, view or page.

- **Styling:** only `public/css/code013.css`, using its tokens and classes. Don't add `<style>` blocks in components, CSS frameworks, web fonts or new colours. A challenge's own Markdown may use inline styles when that is the puzzle.
- **Components:** build pages from `src/components/` and `src/layouts/BaseLayout.astro`. A new component goes into `code013.css`, `src/components/`, `src/views/StyleguidePage.astro` and `DESIGN.md` **together**.
- **i18n:** every visible text goes through `src/i18n/ui.ts`, or through per-language Markdown. Every page exists at `/…` (NL) and `/en/…` (EN), and both routes render the same view in `src/views/`.
- **JS:** site scripts go in `public/js/` and are loaded with `<script is:inline src={asset('js/…')}>`. A challenge's scripts go in its own folder and are listed in its `scripts:` field. Challenge scripts are language-neutral: they read visible texts from `data-*` attributes in `nl.md` and `en.md`, and only the secret may live in the script. Widget scripts report results with `window.code013.solve(widget, ok, text)`, which also fires the confetti. Use islands (`client:*`) only when a challenge needs real interactivity.
- **Paths:** never hard-code a path that starts with `/`. Use `getRelativeLocaleUrl(lang, '…')` for pages and `asset('…')` from `src/lib/paths.ts` for files in `public/`, so the site also works in a sub-folder (`BASE_PATH`).
- **Seasons:** a season only changes tokens in the "Seasons" section of `code013.css`. Use the accent tokens (`--color-accent`, `--color-banner`, `--color-tile`, …) for anything a season may recolour. A site changes its season dates only in `src/seasons.ts`.
- **Readable output:** don't change `compressHTML: false`, the Prettier step or the output check in `package.json`. Kids read the source.
- **Answers:** use `answerCheck: sha256` with `npm run hash -- "answer"`, unless finding the answer in the source is the challenge (`plain`). Never put real secrets in a site.
- **Tone:** informal Dutch ("je/jij"), short and encouraging, plus a matching English version.

## Updating an existing site to a newer design system

1. Compare the version comment at the top of the site's `public/css/code013.css` with the version in `starter/`.
2. Copy over `public/css/code013.css`, `public/js/code013.js`, `public/js/season.js`, `public/js/hints.js`, `public/js/vendor/`, `src/lib/` and any changed `src/components/*.astro`. Keep the site's own `src/seasons.ts`.
3. Run `npm run build` and check `/styleguide/`.

## Checklist before you say you're done

- [ ] `npm run build` passes, including "code013 output check … OK". If the site will live in a sub-folder, also with `BASE_PATH` set.
- [ ] Every page looks right in **light and dark**: use the toggle, and check the OS setting too.
- [ ] Every page looks right in **each season** (`?season=sinterklaas`, `kerst`, `carnaval`, `koningsdag`, `none`).
- [ ] Every page works in **NL and EN**: the toggle keeps you on the same page, and no Dutch is left on English pages.
- [ ] Everything works at **375px** wide, with no horizontal scrolling.
- [ ] You can reach and use everything with the **keyboard**, and a focus ring is visible.
- [ ] `view-source` is indented and readable, with no `data-astro-cid` and no `/_astro/*.js` for site scripts.
- [ ] Each challenge can be solved, and both the right and the wrong answer give feedback.
- [ ] Each challenge has a `difficulty` from 1 to 5 and three hints. Its title, summary and story don't give away the method (GUIDE.md §4, "Writing good challenges").
