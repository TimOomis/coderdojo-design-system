# code013 design system: how-to guide

This guide explains step by step how to build a site with the code013 design system.

- [`DESIGN.md`](DESIGN.md) is the **spec**: tokens, every component and its props, and the rules.
- [`AGENTS.md`](AGENTS.md) holds the **rules and checklist** for agents.
- The [`starter/`](starter/) folder is the working example. Everything below matches it.

Paths below are relative to the site folder (a copy of `starter/`).

---

## 1. Start a new site

1. Copy `starter/` to a new folder, without `node_modules/`, `dist/` and `.astro/`. The commands are in [AGENTS.md](AGENTS.md#start-a-new-site).
2. Run `npm install`. It needs Node 22.23.4 or newer.
3. Open `src/i18n/ui.ts` and change `site.name`, `site.description` and the `banner.*` texts, in **both** `nl` and `en`.
4. Run `npm run dev` and open http://localhost:4321/. The style guide with every component is at http://localhost:4321/styleguide/.
5. Replace or remove the example challenges in `src/content/challenges/` (see section 4).
6. Run `npm run build`. It builds to `dist/`, tidies the HTML and runs the **output check**. Fix anything it reports.

What's in the starter:

```
public/css/code013.css            the only stylesheet
public/js/code013.js              theme toggle, answer checks, confetti, tiles
public/js/vendor/canvas-confetti.js
src/i18n/ui.ts                    all short texts, NL + EN
src/layouts/BaseLayout.astro      <head>, topbar, footer, scripts
src/components/*.astro            the building blocks
src/views/*.astro                 whole pages (shared by NL and EN)
src/pages/…                       routes: NL at /…, EN at /en/…
src/content/challenges/<nr-name>/ one folder per challenge
```

---

## 2. How a page is built

Every page follows the same pattern, like code013.nl:

```
BaseLayout          <head>, purple topbar, footer, scripts
├─ Banner           purple block with the h1 and an intro
├─ section.section  one or more content blocks
│  └─ div.container (add "prose" for long text)
└─ CallToAction     "Wil jij ook leren programmeren?" box (optional)
```

### Worked example: an "Over ons" page

A page needs four things: its **texts**, a **view** with the markup, two thin **route files** (NL and EN), and optionally a **menu link**.

**1. Texts** in `src/i18n/ui.ts`, in both languages:

```ts
// in ui.nl
'about.title': 'Over ons',
'about.lead': 'Wie maken deze challenges?',
'about.text': 'De mentoren van CoderDojo Tilburg bedenken elke maand nieuwe puzzels.',
'nav.about': 'Over ons',
// in ui.en
'about.title': 'About us',
'about.lead': 'Who makes these challenges?',
'about.text': 'The CoderDojo Tilburg mentors come up with new puzzles every month.',
'nav.about': 'About us',
```

**2. View** in `src/views/AboutPage.astro`. This is the real markup, shared by both languages:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import Banner from '../components/Banner.astro';
import CallToAction from '../components/CallToAction.astro';
import { getLang, useTranslations } from '../i18n/ui';

const t = useTranslations(getLang(Astro.currentLocale));
---

<BaseLayout title={t('about.title')}>
  <Banner title={t('about.title')} lead={t('about.lead')} />

  <section class="section">
    <div class="container prose">
      <p>{t('about.text')}</p>
    </div>
  </section>

  <CallToAction />
</BaseLayout>
```

**3. Routes**: one file per language, both only render the view.

```astro
---
// src/pages/over.astro      -> /over/
import AboutPage from '../views/AboutPage.astro';
---
<AboutPage />
```

```astro
---
// src/pages/en/over.astro   -> /en/over/
import AboutPage from '../../views/AboutPage.astro';
---
<AboutPage />
```

Keep the **same path** in both languages (`over`), so the language toggle can switch between them.

**4. Menu link** (optional) in `src/components/Topbar.astro`, inside `<ul class="topbar__links">`:

```astro
<li><a href={getRelativeLocaleUrl(lang, 'over')}>{t('nav.about')}</a></li>
```

### Page rules

- One `h1` per page, which the `Banner` gives you. Then use `h2` and `h3` in the sections.
- Use `container prose` for reading text and plain `container` for grids.
- Never type visible text straight into a view or component. Always add a key to `ui.ts`.
- Never add `<style>` blocks. If you need a new look, add it to `code013.css` as a component (see [DESIGN.md §8](DESIGN.md#8-do--dont)).

---

## 3. Using the components

Import a component at the top of a view (`import Card from '../components/Card.astro';`) and use it as shown below. You'll find all props in [DESIGN.md §3](DESIGN.md#3-components).

```astro
<!-- Buttons: light on purple, primary on the page, outline for less important actions -->
<Button href="/01-broncode/" variant="light" size="large">{t('banner.start')}</Button>
<Button variant="primary">…</Button>
<Button href="https://…" variant="outline" external>…</Button>

<!-- Cards in a responsive grid -->
<div class="grid">
  <Card title="…" href="/nieuws/" label="Nieuw" image="/img/foto.jpg" imageAlt="…" footer="1 december">
    Short text.
  </Card>
</div>

<!-- Notices: tip (default), success, warning, danger -->
<Notice title="Tip">…</Notice>
<Notice type="warning" title="Let op">…</Notice>

<!-- Small labels -->
<Label>Nieuw</Label>

<!-- The sign-up box; all props are optional -->
<CallToAction />

<!-- Challenge parts -->
<Difficulty level="medium" />
<Hint title="Hint 1"><p>…</p></Hint>
<Widget title="Probeer het zelf" id="my-widget">…</Widget>
```

The challenge page already puts the answer form, the hints and the difficulty in place for you. You only use these directly when you build your own page.

---

## 4. Adding a challenge

Every challenge is **one folder** in `src/content/challenges/`. Start its name with the number, so the folders sort in order:

```
src/content/challenges/
  03-geheime-code/
    nl.md        the Dutch challenge
    en.md        the English challenge
    caesar.js    optional: scripts for interactive parts
```

- The **folder name** is the URL: `/03-geheime-code/` and `/en/03-geheime-code/`. It's also the id under which progress is saved.
- Both language files are required.
- Everything a challenge uses lives in its folder, so you can see at a glance what belongs where.

### Front matter

| Field | Required | What |
| --- | --- | --- |
| `number` | yes | Position in the overview grid: 1, 2, 3… Use the same number in `nl.md` and `en.md`. |
| `title` | yes | Short title, shown on the tile and in the banner. |
| `summary` | yes | One sentence, shown under the title in the banner. |
| `difficulty` | yes | `easy`, `medium` or `hard` (shown as ●○○, ●●○, ●●●). |
| `answer` | yes | The answer itself (`plain`) or its SHA-256 hash (`sha256`). |
| `answerCheck` | no | `sha256` (default) or `plain`. |
| `hints` | no | A list of hints, from a small nudge to almost the answer. They may contain HTML such as `<kbd>`, `<code>` and `<strong>`. |
| `opensOn` | no | A date like `2026-12-24`. Before that date the tile shows as locked ("Op slot"), advent-calendar style. |
| `scripts` | no | Script files in this folder to load on the page, e.g. `[caesar.js]`. |

### Example `nl.md`

```markdown
---
number: 7
title: Verstopt plaatje
summary: Op deze pagina staat een plaatje dat je niet ziet.
difficulty: easy
answer: <hash>   # paste the output of: npm run hash -- "pinguin"
hints:
  - Kijk in de broncode naar <code>&lt;img&gt;</code>.
  - Wat staat er in het <code>alt</code>-attribuut?
---

The story, in Markdown. **Bold**, `code` and lists all work.

<!-- HTML comments end up in the page source: a nice place for clues. -->
```

### Answers

- Use **`sha256`** when the answer must be found in a way other than reading `data-answer` in the source. Make the hash in the site folder like this:
  ```powershell
  npm run hash -- "pinguin"
  ```
  Answers are trimmed and lowercased before the check, so "  Pinguin " counts as right.
- Use **`plain`** only when finding the answer in the source *is* the puzzle.
- If the answer is a word, translate it and hash each language separately. A name like "julius" can stay the same in both.

### Good challenges

- **Story:** tell a short story ("Iemand heeft…"), then ask the question.
- **Hints:** give 2–3, so every kid can finish. The last one should almost give the answer away.
- **Tone:** use "je/jij", keep it encouraging, and never say "makkelijk" about a task.
- **Order:** go from easy to hard. Each challenge can teach one new trick (view source, CSS, the console, inspect, …).

---

## 5. Interactive challenges

An interactive challenge has a **widget** (HTML in the Markdown) and a **script** in the challenge folder. Challenge 3, `03-geheime-code`, is the example to follow.

### Step 1: the widget HTML in `nl.md` and `en.md`

Markdown can't use Astro components, so you write the widget's HTML yourself. These classes are available:

```html
<div class="widget" id="caesar" data-message="ola huadvvyk pz qbspbz">
  <p class="widget__title">Ontcijfermachine</p>

  <div class="field">
    <label class="field__label" for="caesar-shift">Verschuiving: <span data-shift>0</span></label>
    <input class="range" id="caesar-shift" type="range" min="0" max="25" value="0">
  </div>

  <p class="widget__output" aria-live="polite"></p>
</div>
```

| Class | Use |
| --- | --- |
| `.widget` | The dashed box around the interactive part. Give it an `id` for the script. |
| `.widget__title` | Small purple title at the top. |
| `.field`, `.field__label`, `.field__input` | A label above a text field. |
| `.field-row` | Fields and a button next to each other (wraps on small screens). |
| `.range` | A slider. |
| `.button button--primary` | Buttons, the same as everywhere else. |
| `.widget__output` | A big monospace result line. It stays hidden while it's empty. |
| `.widget.is-correct` / `.is-wrong` | Colour the output and fields green or red. |

Leave blank lines before and after the HTML block, and don't indent its first line. Otherwise Markdown treats it as code.

### Step 2: the script, e.g. `src/content/challenges/03-geheime-code/caesar.js`

```js
(function () {
  "use strict";
  var widget = document.getElementById("caesar");
  if (!widget) return;

  var slider = widget.querySelector("input[type=range]");
  var output = widget.querySelector(".widget__output");
  var secretMessage = widget.dataset.message;   // texts come from data-* in the Markdown

  slider.addEventListener("input", function () {
    output.textContent = decode(secretMessage, Number(slider.value));
  });
  // …
})();
```

Rules for challenge scripts:

- **Language-neutral.** The script runs on the Dutch and the English page. Visible texts come from `data-*` attributes in `nl.md` and `en.md`, never from the script.
- **The secret is allowed in the script**, sometimes lightly disguised (e.g. `atob("…")`), when finding it is part of the puzzle. If the secret differs per language, pick it by `document.documentElement.lang` (see `05-de-console/console.js`).
- **Plain, commented JavaScript.** Kids will read it, so don't minify it and don't use frameworks.
- **Wrap it** in `(function () { … })();` so variables don't leak. Only put things on `window` on purpose, like `window.geheim` in challenge 5.

### Step 3: list the script in both `nl.md` and `en.md`

```yaml
scripts:
  - caesar.js
```

The challenge page loads it after `code013.js`. The route in `src/pages/js/challenges/` publishes it **unchanged** at `/js/challenges/03-geheime-code/caesar.js`, which kids can open in the browser.

### Reacting to a solved challenge

`code013.js` sends a `code013:solved` event when the answer form gets a right answer:

```js
document.addEventListener("code013:solved", function (event) {
  console.log("Solved:", event.detail.challenge);   // e.g. "03-geheime-code"
});
```

Challenge scripts can also use these helpers:

- `window.code013.celebrate(element)` shoots confetti from an element.
- `window.code013.sha256(text)` hashes text and returns a Promise.
- `window.code013.normalise(text)` trims the text and makes it lowercase.

### The example challenges

| Folder | Kids learn | How it works |
| --- | --- | --- |
| `01-broncode` | View source | Answer in an HTML comment |
| `02-onzichtbaar` | CSS hides things | Answer in `color: transparent` text |
| `03-geheime-code` | Caesar cipher | Slider widget decodes `data-message` |
| `04-inlogscherm` | Client-side checks aren't safe | Password in `inloggen.js` |
| `05-de-console` | DevTools console | `console.log` clues and a `geheim()` function |
| `06-uitgeschakelde-knop` | Inspect / edit HTML | Remove `disabled` from a button; locked until 24 December |

---

## 6. Confetti

When an answer is right, `code013.js` calls `celebrate()`. It uses [canvas-confetti](https://github.com/catdad/canvas-confetti) (ISC licence), which is in `public/js/vendor/canvas-confetti.js` and loaded by `BaseLayout`.

- **Colours:** the confetti uses the theme's colours (`--color-primary`, `--color-primary-subtle`, `--color-success`, `--color-warning`, white).
- **Reduced motion:** if a visitor's computer asks for reduced motion (`prefers-reduced-motion`), there's no confetti.
- **Removing it:** delete the `<script … canvas-confetti.js>` line in `BaseLayout.astro`. `celebrate()` then quietly does nothing.
- **Updating it:** in the starter run `npm i -D canvas-confetti@latest`, then copy `node_modules/canvas-confetti/dist/confetti.browser.js` over the vendor file. Keep the licence header at the top and update the version in it.

---

## 7. The challenge overview

The home page (`src/views/OverviewPage.astro`) shows every challenge as a numbered tile, with a progress bar. `code013.js` sets the state of each tile in the browser:

| State | When |
| --- | --- |
| **Start** (purple) | Default |
| **Opgelost ✓** (green) | `localStorage["solved:<folder name>"]` is set; this happens when the answer form gets a right answer |
| **Op slot** (grey) | `opensOn` is after today. The page itself still works, so a clever kid can open it by URL. |

There are no accounts or servers: progress stays in the visitor's own browser. To reset it, clear the site data in the browser, or run `localStorage.clear()` in the console.

---

## 8. Deploying

`npm run build` makes a `dist/` folder with only HTML, CSS, JS and images. Upload it to any static host.

- Links start with `/`, so the site must live at the **root of a domain**, e.g. `advent.code013.nl`, not in a sub-folder.
- SHA-256 answer checks need **https** (or `localhost`), because browsers only offer `crypto.subtle` there.
- `/styleguide/` is built too, with `noindex`. Delete `src/pages/styleguide.astro` and `src/pages/en/styleguide.astro` if you don't want it online.

---

## 9. Updating a site to a newer design-system version

1. Compare the version comment at the top of `public/css/code013.css` in the site with the one in this design system's `starter/`.
2. Copy over `public/css/code013.css`, `public/js/code013.js`, `public/js/vendor/` and any changed `src/components/*.astro`.
3. Check the changelog in the repository's commits for anything else, such as a new front matter field.
4. Run `npm run build` and look at `/styleguide/`.
