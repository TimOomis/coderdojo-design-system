# code013 design system

This design system is for static websites that extend [code013.nl](https://code013.nl/), the site of CoderDojo Tilburg. Most of them are **challenge sites**, where kids aged 7–17 learn to program and "hack" by reading a page's source code.

The reference implementation lives in [`starter/`](starter/). You can see every component at `/styleguide/` when the starter runs (`npm run dev`).

This file is the **spec**. For step-by-step instructions (building pages, adding challenges, interactive widgets), see [`GUIDE.md`](GUIDE.md).

| What | Where |
| --- | --- |
| Stylesheet (the only one) | `starter/public/css/code013.css` |
| Browser JS (theme, answers, widgets, confetti, tiles, nav) | `starter/public/js/code013.js` |
| Season picker (runs in `<head>`) | `starter/public/js/season.js` |
| Season dates (per site) | `starter/src/seasons.ts` |
| Base-path helper `asset()` | `starter/src/lib/paths.ts` |
| GitHub Pages workflow | `starter/.github/workflows/deploy.yml` |
| Confetti library (canvas-confetti, ISC) | `starter/public/js/vendor/canvas-confetti.js` |
| Components | `starter/src/components/*.astro` |
| UI texts NL + EN | `starter/src/i18n/ui.ts` |
| Challenges, one folder each | `starter/src/content/challenges/<nr-name>/{nl.md,en.md,*.js}` |
| Route that publishes challenge scripts | `starter/src/pages/js/challenges/[challenge]/[file].ts` |
| Page layout | `starter/src/layouts/BaseLayout.astro` |

---

## 1. Principles

1. **Looks like code013.nl.** The design uses code013.nl's purple, its system font and its white pill buttons. A visitor should feel they never left the site.
2. **The source code is part of the game.** Kids press <kbd>Ctrl</kbd>+<kbd>U</kbd>, so the HTML, CSS and JS they find must be neat, indented, commented and unminified.
3. **Kid-friendly.** Use short sentences, big click targets and encouraging feedback. Never make a kid feel dumb.
4. **Two languages.** Dutch is the default at `/`. English lives under `/en/`. Every visible text exists in both.
5. **Light and dark.** Both themes follow the OS setting, and a toggle in the topbar overrides it. The accents stay the same purple in both.
6. **Seasons are a costume, not a new brand.** Sinterklaas, Christmas, carnival and King's Day swap the accent colours and add a decoration, but the topbar, footer, text and links stay code013.
7. **Small and static.** The built site is plain HTML, CSS and JS files that can be hosted anywhere: at the root of a domain or in a sub-folder.

---

## 2. Tokens

All values are CSS custom properties on `:root` in `code013.css`. Components only use tokens, never literal colours.

### Colours

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--color-primary` | `#642580` | `#642580` | Topbar, focus and the default for all accents below |
| `--color-primary-hover` | `#501e66` | `#501e66` | Hover on primary buttons |
| `--color-primary-subtle` | `#e0d3e6` | `#3a2347` | Light purple backgrounds |
| `--color-on-primary` | `#fff` | `#fff` | Text on purple |
| `--color-on-primary-muted` | white 60% | white 60% | Secondary text on purple, inactive nav links |
| `--color-text` | `#212529` | `#e6e1ea` | Body text |
| `--color-text-muted` | `#6c757d` | `#a59cad` | Less important text |
| `--color-background` | `#fff` | `#16131a` | Page background |
| `--color-surface` | `#fff` | `#211c27` | Cards, answer form |
| `--color-surface-alt` | `#f8f9fa` | `#1c1821` | Hints, subtle blocks |
| `--color-border` | `#dee2e6` | `#3a3342` | Lines and borders |
| `--color-link` | `#642580` | `#c39be0` | Links, focus ring (dark uses a lighter purple for contrast) |
| `--color-footer-background` | `#212529` | `#0e0c10` | Footer |
| `--color-success` / `-subtle` / `-text` | `#198754` | | Correct answer, solved tiles |
| `--color-warning` / … | `#ffc107` | | Warnings |
| `--color-danger` / … | `#dc3545` | | Wrong answer, errors |

**Accent tokens.** These are purple (they point to the `--color-primary` tokens) unless a season is active. Use them, not `--color-primary`, for anything a season may recolour.

| Token | Use |
| --- | --- |
| `--color-accent`, `--color-accent-hover`, `--color-on-accent` | Primary buttons, labels, call-to-action, the lit-up "next" link |
| `--color-accent-subtle` | Dashed widget border |
| `--color-accent-2` | A season's second colour (confetti) |
| `--color-banner`, `--color-banner-text`, `--color-banner-text-muted` | The banner |
| `--color-tile`, `--color-tile-text`, `--color-tile-alt`, `--color-tile-alt-text` | Tiles; every second tile uses `-alt` |
| `--season-decoration`, `--season-stripe`, `--season-pattern`, `--season-pattern-size` | The banner's emoji, bottom stripe and background pattern (empty by default) |

### Seasons

`<html data-season="…">` is set by `public/js/season.js`: by `?season=` in the URL, the visitor's choice in the palette menu, or the date ranges in `src/seasons.ts`. Each season is a `[data-season="…"]` block in section 10 of `code013.css`. It only sets the accent tokens above. The `[data-season]` selector works on any element, so a preview can show a season inside a page.

| Season | Accent | Second colour | Decoration | Confetti emoji |
| --- | --- | --- | --- | --- |
| `sinterklaas` | `#b3122e` red | `#f2c230` gold (dark text) | 🎁 | 🎁 🍬 ⭐ |
| `kerst` | `#1e6b3a` green | `#b3122e` red | 🎄, snow | ❄️ 🎄 ⭐ |
| `carnaval` | `#c2410c` orange | `#1f7a3a` green | 🎭 | 🎉 🎭 🎊 |
| `koningsdag` | `#c2410c` orange | `#9a3412` dark orange | 👑, Dutch flag | 👑 🧡 🎈 |

White text on every accent, banner and tile colour is at least 4.5:1. Steps to add a season are in GUIDE.md §8.

### Fonts

- **Body:** the system font stack (`--font-body`), the same as code013.nl. Don't load web fonts.
- **Code:** `--font-mono`.
- **Sizes:**
  - Body: `--size-body` 16px, with `--line-height` 1.5.
  - Lead: `--size-lead` 20px.
  - Headings: `--size-h1` up to 44px, `--size-h2` up to 34px, `--size-h3` 24px, `--size-h4` 20px. All headings are bold (700).
  - Labels: `--size-label` 12px, extra bold (800).

### Spacing, shape and layout

- **Spacing:** `--space-1` 4px, `--space-2` 8px, `--space-3` 16px, `--space-4` 24px, `--space-5` 48px, `--space-6` 72px.
- **Corners:** `--radius` 6px (cards, inputs). `--radius-large` 8px (call-to-action, tiles). `--radius-pill` (buttons, labels).
- **Shadows:** `--shadow-card` is `0 8px 16px rgb(0 0 0 / 15%)` in light. Dark has no shadow and uses a 1px border instead.
- **Content width:** `--container-width` 960px. The side padding is 24px, or 48px from 768px wide.
- **Breakpoints:** 576, 768, 992 and 1200px. These are written in the media queries, because CSS variables don't work in media queries.

---

## 3. Components

Use the Astro components. The HTML they output is what kids will see in the source, so the class names are plain English.

### Page parts

| Component | Class | Notes |
| --- | --- | --- |
| `BaseLayout` | — | Every page uses it. It adds `<head>`, the theme script, the topbar, the footer and `code013.js`. Props: `title`, `description`. Slots: `head`, `scripts`. |
| `Topbar` | `.topbar` | A sticky purple bar with the logo, the links, the language toggle, the theme toggle and the season menu. It's included by `BaseLayout`. |
| `SeasonPicker` | `.menu`, `.menu__list`, `.menu__title`, `.menu__item`, `.menu__swatch` | A palette button (`<details>`) with Automatic, Standard and one item per season in `src/seasons.ts`. The chosen item has `aria-pressed="true"`. Escape or a click outside closes it. Hidden when `seasons` is empty. |
| `Banner` | `.banner`, `.banner--small` | The purple block at the top of a page (the season's colour during a season, with its decoration). Props: `title`, `lead`. The default slot holds buttons; the `aside` slot holds a card or image on the right. `.banner--small` is a compact version, e.g. inside a card. |
| `CallToAction` | `.call-to-action` | The purple box with a button. By default it points to the CoderDojo sign-up page, as on code013.nl. Props: `title`, `text`, `buttonText`, `href`. |
| `Footer` | `.footer` | The dark strip, included by `BaseLayout`. |

```astro
<BaseLayout title="Over ons">
  <Banner title="Over ons" lead="Wie maken deze challenges?">
    <Button href={getRelativeLocaleUrl(lang, '')} variant="light">Naar de challenges</Button>
  </Banner>
  <section class="section">
    <div class="container prose">…</div>
  </section>
  <CallToAction />
</BaseLayout>
```

### Building blocks

| Component | Class | Notes |
| --- | --- | --- |
| `Button` | `.button` + `--light`, `--primary`, `--outline`, `--large` | Gives a link when it has `href`, otherwise a `<button>`. Use `light` on purple and `primary` on the page background. |
| `Label` | `.label` | A purple pill with one or two words. |
| `Card` | `.card` | Props: `title`, `href`, `image`, `imageAlt`, `label`, `footer`. When the card has an `href`, the whole card is clickable. Put cards in a `.grid`. |
| `Notice` | `.notice` + `--success`, `--warning`, `--danger` | A coloured box. Without a modifier it's a purple tip. Props: `type`, `title`. |

### Challenge parts

| Component | Class | Notes |
| --- | --- | --- |
| `ChallengeTile` | `.challenge-tile` + `--open`, `--solved`, `--locked` | A numbered square that goes in `<ul class="challenge-grid">`. The solved and locked states are set by `code013.js` (from localStorage and `opensOn`). A solved tile is green with a big ✓; a locked tile says when it opens ("Opent 24 dec"). Dates are written out with `formatDate()` from `src/lib/dates.ts`. |
| `ChallengeNav` | `.challenge-nav`, `.challenge-nav__link` + `--previous`, `--next`, `--ready`, `--locked`; `.challenge-nav__overview` | Previous / all challenges / next, under every challenge page. Props: `previous`, `next` (each `{ number, title, href, opensOn? }`) and `overview`. `code013.js` locks a link whose `opensOn` is in the future (it then shows the opening date) and lights up the next link after a right answer. |
| `Progress` | `.progress` | Shows "3 of 10 solved". The JS fills in the count. |
| `Difficulty` | `.difficulty` | Level 1 to 5: ★☆☆☆☆ Starter, ★★☆☆☆ Makkelijk, ★★★☆☆ Gemiddeld, ★★★★☆ Pittig, ★★★★★ Expert. |
| `Hint` | `.hint` + `[data-locked]` | A `<details>` element that works without JS. With `unlockAfter`, `public/js/hints.js` keeps it locked ("🔒 nog op slot") until that many different wrong answers. Give three, from a small nudge to almost the answer. |
| `AnswerForm` | `.answer-form` + `.is-correct` / `.is-wrong` | Checks the answer in the browser, marks the challenge as solved, shoots confetti and sends a `code013:solved` event. See section 5. |
| `Widget` | `.widget`, `.widget__title`, `.widget__output` + `.is-correct` / `.is-wrong` | The dashed "try it yourself" box of an interactive challenge. In challenge Markdown, write its HTML by hand (see GUIDE.md §5). Scripts report a result with `code013.solve(widget, ok, text)`. Becoming `.is-correct` fires confetti, unless the widget has `data-confetti="off"`. |
| — | `.field`, `.field__label`, `.field__input`, `.field-row` | A label above a text field, and a row of fields with a button. Used inside widgets. |
| — | `.range` | A slider in the theme's purple. |

### Layout helpers

- `.container`: the centred column, 960px wide.
- `.section`: space above a block.
- `.section--centered`: centres the text.
- `.prose`: a narrower column for reading.
- `.grid`: a responsive card grid.
- `.challenge-grid`: the tile grid.
- `.cluster`: a wrapping row of items.
- `.stack`: vertical spacing between children.
- `.text-muted`, `.text-center`, `.visually-hidden`.

---

## 4. Language (i18n)

- **Short UI texts** (buttons, labels, messages) go in `src/i18n/ui.ts`, and every key exists in `nl` and `en`. In a component:
  ```astro
  const t = useTranslations(getLang(Astro.currentLocale));
  ...
  {t('answer.button')}
  ```
- **Longer texts** go in Markdown, one file per language. Each challenge has its own folder with `nl.md` and `en.md`, e.g. `challenges/07-cookies/nl.md` and `challenges/07-cookies/en.md`.
- **Pages:** each page has a Dutch route in `src/pages/` and an English route in `src/pages/en/`. Both render the same view from `src/views/`, so there is no duplicated markup.
- **Language toggle:** it links to the same path in the other language, so every page must exist in both.
- **Dutch tone:** informal "je/jij", short and encouraging, e.g. "Goed zo!", "Probeer het nog eens!", "Kun jij het vinden?".
- **English tone:** the same friendly style.

---

## 5. Challenge rules

- **Readable source.** The build keeps the HTML unminified and runs Prettier on it. Never add minifiers or obfuscation, unless a challenge is specifically about that.
- **Comments are content.** HTML comments in challenge Markdown (`<!-- … -->`) end up in the page source, which makes them a classic first challenge.
- **Answers are checked client-side on purpose.** `AnswerForm` supports two checks:
  - `answerCheck: plain`: the answer is in `data-answer`. Use this when finding it in the source *is* the challenge.
  - `answerCheck: sha256`: `data-answer` holds a hash, so the answer must be found elsewhere. Make the hash with `npm run hash -- "antwoord"`. Answers are trimmed and lowercased before checking.
- **Answer per language.** If the answer is a word, translate it and hash each language separately.
- **The story shows the puzzle, not the method.** The title, summary and story never name the trick; the three hints do, from a nudge to almost the answer. Widgets may do the boring part (a Morse table), never the trick itself (a base64 decoder). See GUIDE.md §4.
- **Challenge-specific code:**
  - Inline styles inside a challenge's Markdown are fine.
  - A challenge's scripts go in its own folder and are listed in `scripts:`. They are published unchanged at `/js/challenges/<folder>/<file>`.
  - Challenge scripts are language-neutral: visible texts come from `data-*` attributes in `nl.md` and `en.md`. Only the secret may live in the script.
  - Other site scripts go in `public/js/` and are loaded with `<script is:inline src={asset('js/…')}>`, so they are served exactly as written.
- **Never put real secrets** (passwords or keys of real systems) in a site. Everything in it is public.
- **No tracking or accounts.** Progress is kept in `localStorage` only.

---

## 6. Interactivity

- **Default:** plain JS. Use the challenge folder for challenge scripts, and `public/js/` for site scripts. Both are served as written.
- **Widgets:** build interactive parts from `.widget`, `.field`, `.range`, `.button` and `.widget__output`. The example is `03-geheime-code`.
- **Results and confetti:** every success gets confetti: the answer form, and every widget that becomes `.is-correct` (a `MutationObserver` in `code013.js` watches them). Scripts should use `window.code013.solve(widget, ok, text)`. Other helpers: `code013.celebrate(element)`, `code013.sha256(text)`, `code013.normalise(text)`. The answer form sends `code013:solved` or `code013:wrong`; `solve()` sends `code013:widget-solved`. `code013.storageKey(name)` gives a `localStorage` key with the base path in front.
- **Paths:** never hard-code a path that starts with `/`. Use `getRelativeLocaleUrl()` for pages and `asset()` from `src/lib/paths.ts` for files in `public/`. Then `BASE_PATH=/sub-folder/ npm run build` works, and the output check enforces it.
- **Stored data:** `localStorage` keys are `theme`, `season`, `solved:<folder>` and `wrong:<folder>` (the different wrong answers, for locked hints). In a sub-folder they get the base path in front, e.g. `/advent/solved:01-broncode`.
- **Richer interactivity** (a drag-and-drop puzzle, an editor) can use an Astro island:
  - Set it up with `npx astro add react` (or svelte), then `<MyPuzzle client:visible />`.
  - Islands output bundled JS, so keep them to the parts that really need them, and mention it in the site's README.

---

## 7. Accessibility

- **Contrast:** text must meet WCAG AA (4.5:1, or 3:1 for large text) in both themes. The tokens are chosen for this, so don't put other colours on top of them.
- **Focus:** every interactive element has a visible focus ring (`:focus-visible`, 3px). Never remove it.
- **Images:** every image needs `alt`. Use `alt=""` for decoration.
- **Headings:** use one `h1` per page (the `Banner` title), then `h2`, then `h3`.
- **Status:** never rely on colour alone. Solved tiles also say "Opgelost ✓" and show a big check mark, locked tiles and links say when they open, and feedback is written out in words.
- **Motion:** respect `prefers-reduced-motion`; the CSS already does, and there's no confetti then.
- **Decoration:** season decorations are CSS pseudo-elements with empty alt text (`content: "🎁" / ""`), so screen readers skip them.

---

## 8. Do / don't

| Do | Don't |
| --- | --- |
| Use the tokens and components | Add new colours, fonts or CSS frameworks |
| Put all styling in `code013.css` | Use `<style>` in components (it adds `data-astro-cid` attributes to the HTML) |
| Load site JS from `public/js/` with `is:inline` | Use bundled `<script>` tags for site JS |
| Write every visible text in NL and EN | Hard-code Dutch text in a component |
| Keep pages simple: banner, content, call-to-action | Copy code013.nl's Bootstrap classes |
| Add a new component to the CSS, the components folder, the styleguide and this file together | Add a one-off style to a single page |
