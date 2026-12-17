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
- Never write a path that starts with `/` by hand. Use `getRelativeLocaleUrl(lang, 'over')` for pages and `asset('img/logo.png')` (from `src/lib/paths.ts`) for files in `public/`, so the site also works in a sub-folder (§9).
- Never add `<style>` blocks. If you need a new look, add it to `code013.css` as a component (see [DESIGN.md §8](DESIGN.md#8-do--dont)).

---

## 3. Using the components

Import a component at the top of a view (`import Card from '../components/Card.astro';`) and use it as shown below. You'll find all props in [DESIGN.md §3](DESIGN.md#3-components).

```astro
<!-- Buttons: light on purple, primary on the page, outline for less important actions.
     Page links go through getRelativeLocaleUrl(), files in public/ through asset(),
     so the site also works in a sub-folder (see §9). -->
<Button href={getRelativeLocaleUrl(lang, '01-broncode')} variant="light" size="large">{t('banner.start')}</Button>
<Button variant="primary">…</Button>
<Button href="https://…" variant="outline" external>…</Button>

<!-- Cards in a responsive grid -->
<div class="grid">
  <Card title="…" href={getRelativeLocaleUrl(lang, 'nieuws')} label="Nieuw" image={asset('img/foto.jpg')} imageAlt="…" footer="1 december">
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
<Difficulty level={2} />
<Hint title="Hint 1" unlockAfter={3}><p>…</p></Hint>
<Widget title="Probeer het zelf" id="my-widget">…</Widget>
<ChallengeNav previous={{ number: 1, title: '…', href: '…' }} next={{ number: 3, title: '…', href: '…', opensOn: '2026-12-24' }} overview="…" />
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
| `difficulty` | yes | `1` to `5`, shown as ★☆☆☆☆ to ★★★★★ with a word (Starter … Expert). See the scale below. |
| `answer` | yes | The answer itself (`plain`) or its SHA-256 hash (`sha256`). |
| `answerCheck` | no | `sha256` (default) or `plain`. |
| `hints` | no | Three hints, from a small nudge to almost the answer. They stay locked until the player has given a few different wrong answers (§5, "Locked hints"). They may contain HTML such as `<kbd>`, `<code>` and `<strong>`. |
| `opensOn` | no | A date like `2026-12-24`. Before that date the tile is locked and says when it opens ("Opent 24 dec"), advent-calendar style. The challenge page shows a "Nog even geduld!" notice with the date. |
| `scripts` | no | Script files in this folder to load on the page, e.g. `[caesar.js]`. |

### Example `nl.md`

```markdown
---
number: 7
title: Fotoalbum
summary: Er hoort hier een foto te staan.
difficulty: 2
answer: <hash>   # paste the output of: npm run hash -- "pinguin"
hints:
  - Een plaatje dat niet laadt, laat soms toch iets achter.
  - Kijk in de paginabron naar de <code>&lt;img&gt;</code>-tag.
  - Wat staat er in het <code>alt</code>-attribuut?
---

The story, in Markdown: the situation and the puzzle, not how to solve it.
**Bold**, `code` and lists all work.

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

### Difficulty

| Level | Word (NL / EN) | Means |
| --- | --- | --- |
| 1 ★☆☆☆☆ | Starter | One step, and the story points at the right place. A first challenge. |
| 2 ★★☆☆☆ | Makkelijk / Easy | One step, but you have to think of the trick yourself. |
| 3 ★★★☆☆ | Gemiddeld / Medium | You have to recognise the method (which cipher? which tool?) before you can use it. |
| 4 ★★★★☆ | Pittig / Tricky | Two steps, or one long careful one (a Vigenère key, a program to trace by hand). |
| 5 ★★★★★ | Expert | Several steps with nothing pointing the way. Use rarely; most sites top out at 4. |

Kids aged 7 to 17 can handle real puzzles. Rise slowly, but don't keep everything at 1 and 2.

### Writing good challenges

- **The story shows the puzzle, not the method.** Tell the situation ("Iemand heeft…"), show the coded text or the strange page, and ask the question. Never explain the cipher or name the tool in the story, the title or the summary: "Geheime code" is fine, "Caesar-code" gives it away. That's what the hints are for.
- **Three hints**, in this order:
  1. a nudge: where to look, or what kind of thing it is;
  2. the method: the name of the trick, or the tool and how to open it;
  3. almost the answer: the key, the first letters, or the exact command.

  Hints unlock after wrong answers, so the first one may still be quite vague.
- **Neutral names.** Titles, summaries and folder names (the URL) don't give away the trick or the answer.
- **Reusable answers.** Pick answers that aren't tied to one event, e.g. winter words rather than Christmas words, so challenges can come back another year.
- **Check every puzzle.** Decode each cipher and run each program yourself (or with a small script) before you publish. One wrong letter makes a challenge unsolvable.
- **Tone:** use "je/jij", keep it encouraging, and never say "makkelijk" about a task.
- **Order:** go from easy to hard. Each challenge can teach one new trick (view source, CSS, the console, inspect, a cipher, an encoding, …).

### Decoder widgets

A widget may do the **boring part**, never the **trick** itself:

- **Fine:** a lookup table (Morse), a Vigenère helper that still needs the key, a hash checker that needs the right candidate, a grid to draw on.
- **Not fine:** a base64, hex or Caesar decoder above level 1. Recognising the encoding and finding a way to decode it *is* the challenge. Kids can use their own tools or the console (`atob()`).
- The slider in `03-geheime-code` is a level-1 exception: it teaches what a widget is.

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
| `.widget.is-correct` / `.is-wrong` | Colour the output and fields green or red. Set them with `code013.solve()` (step 2). `is-correct` also fires confetti. |
| `data-confetti="off"` on `.widget` | No confetti for this widget. |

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

When the widget has a **right or wrong result**, report it with `code013.solve()`. It writes the text in `.widget__output`, sets `is-correct` or `is-wrong`, and fires the confetti on a right result (see `04-inlogscherm/inloggen.js`):

```js
window.code013.solve(widget, ok, ok ? widget.dataset.welcome : widget.dataset.wrong);
```

A widget only shows a result; the answer form below it still decides whether the challenge counts as solved.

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

`code013.js` sends a `code013:solved` event when the answer form gets a right answer, and `code013:wrong` when it gets a wrong one:

```js
document.addEventListener("code013:solved", function (event) {
  console.log("Solved:", event.detail.challenge);   // e.g. "03-geheime-code"
});
document.addEventListener("code013:wrong", function (event) {
  console.log("Wrong:", event.detail.challenge, event.detail.answer);   // answer is trimmed and lowercased
});
```

### Locked hints

On a challenge page, hint 1 opens after 3 **different** wrong answers, hint 2 after 6 and hint 3 after 9. That way kids try first, and nobody gets stuck for good.

- `public/js/hints.js` listens for `code013:wrong`, remembers the different wrong answers in `localStorage` (`wrong:<folder>`), and unlocks each `<details class="hint" data-unlock-after="n">` once there are `n`. The same wrong answer twice counts once. A reload keeps the count.
- When the challenge is solved, every hint opens.
- A locked hint says "🔒 nog op slot" (`hint.locked`). The page never says how many wrong answers are still needed, so kids don't just type rubbish.
- The step size is `HINT_STEP` in `src/views/ChallengePage.astro`.
- Without JavaScript, hints aren't locked: they simply open.
- On your own page, wrap the hints in `<div data-hints data-challenge="<folder>" data-locked-text={t('hint.locked')}>`, give each `<Hint unlockAfter={n}>`, and load `asset('js/hints.js')`.

Challenge scripts can also use these helpers:

- `window.code013.solve(widget, ok, text)` shows a widget's result (see step 2). `widget` can also be its id.
- `window.code013.celebrate(element)` shoots confetti from an element.
- `window.code013.sha256(text)` hashes text and returns a Promise.
- `window.code013.normalise(text)` trims the text and makes it lowercase.

### The example challenges

| Folder | Kids learn | How it works |
| --- | --- | --- |
| `01-broncode` | View source | Answer in an HTML comment |
| `02-onzichtbaar` | CSS hides things | Answer in `color: transparent` text |
| `03-geheime-code` | Caesar cipher | Slider widget decodes `data-message` (a level-1 exception to the decoder rule) |
| `04-inlogscherm` | Client-side checks aren't safe | Password in `inloggen.js` |
| `05-de-console` | DevTools console | `console.log` clues and a `geheim()` function |
| `06-uitgeschakelde-knop` | Inspect / edit HTML | Remove `disabled` from a button |
| `07-koekjestrommel` | Cookies, DevTools storage | `koekjes.js` stores the answer in a cookie; locked until 24 December (`opensOn`) |

---

## 6. Confetti

Every success gets confetti by default:

- a right answer in the answer form;
- a widget that becomes `.is-correct`, through `code013.solve()` or because a script set the class itself. `data-confetti="off"` on the widget turns this off.

`celebrate()` uses [canvas-confetti](https://github.com/catdad/canvas-confetti) (ISC licence), which is in `public/js/vendor/canvas-confetti.js` and loaded by `BaseLayout`.

- **Colours:** the confetti uses the theme's colours (`--color-accent`, `--color-accent-2`, `--color-primary-subtle`, `--color-success`, `--color-warning`, white), so it follows the season.
- **Season emoji:** during a season, the second burst is emoji (🎁 for Sinterklaas, ❄️ 🎄 for Christmas, 🎭 for carnival, 👑 for King's Day). The list is `seasonConfetti` in `code013.js`.
- **Reduced motion:** if a visitor's computer asks for reduced motion (`prefers-reduced-motion`), there's no confetti.
- **Removing it:** delete the `<script … canvas-confetti.js>` line in `BaseLayout.astro`. `celebrate()` then quietly does nothing.
- **Updating it:** in the starter run `npm i -D canvas-confetti@latest`, then copy `node_modules/canvas-confetti/dist/confetti.browser.js` over the vendor file. Keep the licence header at the top and update the version in it.

---

## 7. The challenge overview

The home page (`src/views/OverviewPage.astro`) shows every challenge as a numbered tile, with a progress bar. `code013.js` sets the state of each tile in the browser:

| State | When |
| --- | --- |
| **Start** (purple, or the season's colours) | Default |
| **Opgelost ✓** (green, with a big check mark) | `localStorage["solved:<folder name>"]` is set; this happens when the answer form gets a right answer |
| **Opent 24 dec** (grey) | `opensOn` is after today. The page itself still works, so a clever kid can open it by URL; it then shows a notice with the opening date. |

There are no accounts or servers: progress stays in the visitor's own browser. To reset it, clear the site data in the browser, or run `localStorage.clear()` in the console. A site in a sub-folder (§9) puts its base path in front of every key, e.g. `/advent/solved:01-broncode`, so two sites on one `github.io` domain don't share progress.

### Previous and next

Under every challenge, `ChallengeNav` links to the previous challenge, the overview and the next challenge (by `number`, in the same language). You don't have to do anything for it.

- A challenge whose `opensOn` is still in the future is shown as **locked**, with its opening date, just like its tile.
- After a right answer, the link to the next challenge **lights up** in the accent colour.

---

## 8. Seasonal themes

A season changes the accent colours (banner, buttons, tiles, labels, the call-to-action and widget borders), adds a decoration to the banner and gives the confetti its own emoji. The topbar, footer, links and text keep the code013 colours, so the site still looks like code013.

| Season | id | Colours | Decoration | Default dates |
| --- | --- | --- | --- | --- |
| Sinterklaas | `sinterklaas` | red, gold | 🎁, red/gold stripe | 14 Nov – 5 Dec |
| Christmas | `kerst` | green, red | 🎄, snow, candy-cane stripe | 6 Dec – 6 Jan |
| Carnival | `carnaval` | orange, green | 🎭, orange/white/green stripe | the Friday a week before, up to carnival Tuesday (calculated from Easter) |
| King's Day | `koningsdag` | orange | 👑, Dutch flag stripe | 20 – 27 Apr |

**How the season is picked** (`public/js/season.js`, loaded in `<head>` so nothing flashes):

1. `?season=kerst` in the URL: handy to test or share a preview; it's not remembered. `?season=none` shows the standard look.
2. The visitor's choice in the **palette menu** in the topbar (`SeasonPicker`): Automatic, Standard, or one season. It's remembered in `localStorage["season"]`.
3. Otherwise the date, using `src/seasons.ts`.

**Changing the dates or dropping a season:** edit `src/seasons.ts` in the site. Remove a line to drop a season (it also disappears from the menu), or add `automatic: false` to keep it only in the menu. An empty list hides the menu completely.

**Adding a new season** is a design-system change, so do it in the design system and copy it to sites:

1. `public/css/code013.css`, section 10: add a `[data-season="…"]` block that sets every token the other seasons set. White text on `--color-accent`, `--color-banner` and the tiles needs a contrast of at least 4.5:1.
2. `public/js/code013.js`: add the emoji to `seasonConfetti`.
3. `src/seasons.ts`: add the id to `SeasonId` and the list, with its dates.
4. `src/i18n/ui.ts`: add `season.<id>` in both languages.
5. Check it on `/styleguide/`, which shows every season with a confetti button.

---

## 9. Deploying

`npm run build` makes a `dist/` folder with only HTML, CSS, JS and images. Any static host works.

- SHA-256 answer checks need **https** (or `localhost`), because browsers only offer `crypto.subtle` there.
- `/styleguide/` is built too, with `noindex`. Delete `src/pages/styleguide.astro` and `src/pages/en/styleguide.astro` if you don't want it online.

### Root of a domain or a sub-folder

By default a site is built for the **root of a domain**, e.g. `https://advent.code013.nl/`. To publish it in a **sub-folder**, e.g. `https://user.github.io/advent/`, build with:

```powershell
$env:BASE_PATH = "/advent/"; npm run build
```

```bash
BASE_PATH=/advent/ npm run build
```

Every link then starts with `/advent/`. This only works because the code never hard-codes `/…` paths:

- links to pages use `getRelativeLocaleUrl(lang, 'path')` from `astro:i18n`;
- links to files in `public/` use `asset('css/code013.css')` from `src/lib/paths.ts`.

With `BASE_PATH` set, the output check fails on any `href="/…"` or `src="/…"` that ignores the base path. In Markdown (challenge stories), don't link to your own pages or files with a `/` path.

### GitHub Pages

The starter has a ready workflow: `.github/workflows/deploy.yml`. It builds and publishes the site on every push to `main`, and passes the right `BASE_PATH` itself. You can also start it by hand from the Actions tab (**Run workflow**).

The workflow can't switch Pages on by itself. Do this once per repository:

1. **Push the site to its own GitHub repository.** A private repository needs a paid plan for Pages (see "Private repositories" below).
2. **Switch Pages on, before the first push or merge to `main`:** Settings → Pages → Build and deployment → Source: **GitHub Actions**. Leave the other settings alone; there's no branch to pick.
3. **Push or merge to `main`.** Follow the run in the Actions tab under "Deploy to GitHub Pages". The `deploy` job shows the address when it's done.
4. **Open the site** at `https://<user>.github.io/<repo>/`. The address is also on Settings → Pages. The first deploy can take a minute to show up.
5. **Optional, a custom domain:** Settings → Pages → Custom domain, e.g. `advent.code013.nl`, plus a `CNAME` DNS record pointing at `<user>.github.io`. The workflow then builds for the root of that domain. Tick **Enforce HTTPS** once GitHub offers it.

**Good to know:**

- **HTTPS is required.** The answer check uses `crypto.subtle`, which browsers only allow over https (or on `localhost`). GitHub Pages addresses are always https.
- **Only `main` deploys.** GitHub creates a `github-pages` environment that only lets the default branch deploy. To deploy from another branch, add it under Settings → Environments → github-pages → Deployment branches, and to the `on: push` list in the workflow.

**When it goes wrong:**

| What you see | Cause and fix |
| --- | --- |
| The `build` job fails at "Configure Pages" ("Get Pages site failed") | Pages isn't switched on yet. Do step 2, then Actions → the failed run → **Re-run jobs**. |
| The `deploy` job is refused ("not allowed to deploy to github-pages") | You pushed a branch other than `main`. See "Only `main` deploys" above. |
| 404 right after the first deploy | Wait a minute and reload. Check the address: it ends in `/<repo>/`. |
| The page shows, but without styles, or links go to the wrong place | A hard-coded `/…` path. Run `BASE_PATH=/<repo>/ npm run build` locally: the output check shows where. |
| The answer form does nothing | The page isn't served over https. Tick Enforce HTTPS. |

### Private repositories

- **The design-system repository can stay private.** A site gets a *copy* of `starter/`, so the site's repository never needs access to the design system.
- **GitHub Pages from a private site repository** needs a paid GitHub plan (Pro for a personal account; Team or Enterprise for an organisation). Non-profits can apply for GitHub Team for free. The published site itself is always public.
- **Free alternatives** that build from a private repository: Cloudflare Pages and Netlify. Use build command `npm run build`, output folder `dist`, and Node 22.23.4 or newer. They serve the site at the root of its own domain, so no `BASE_PATH` is needed.
- Everything a site contains is visible in the browser anyway (that's the point of the challenges), so a public site repository reveals little extra. The answers are SHA-256 hashes, but short answers can still be guessed by trying words.

---

## 10. Updating a site to a newer design-system version

1. Compare the version comment at the top of `public/css/code013.css` in the site with the one in this design system's `starter/`.
2. Copy over `public/css/code013.css`, `public/js/code013.js`, `public/js/season.js`, `public/js/hints.js`, `public/js/vendor/` and any changed `src/components/*.astro` and `src/lib/*.ts`. Keep the site's own `src/seasons.ts`, unless the design system added a season you want.
3. Check the changelog in the repository's commits for anything else, such as a new front matter field.
4. Run `npm run build` and look at `/styleguide/`.
