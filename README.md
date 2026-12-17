# coderdojo-design-system

The design system for static websites that extend [code013.nl](https://code013.nl/), the site of CoderDojo Tilburg. It's mostly used for programming and "hacking" challenge sites for kids. It comes as a **Claude Code skill**, so agents can build sites that match code013.nl in any project.

- **Light and dark** themes with code013.nl's purple (`#642580`).
- **Dutch and English** (`/` and `/en/`), handled at build time.
- **Astro starter** whose output is readable HTML, because kids read the page source.
- **Challenge components:** tile grid, difficulty from ★☆☆☆☆ to ★★★★★, hints that unlock after a few wrong answers, answer form, previous/next navigation, progress bar and interactive widgets. Every success gets confetti.
- **Writing guide for challenges:** the story shows the puzzle, the hints teach the method.
- **Seasonal themes:** Sinterklaas, Christmas, carnival and King's Day, switched on by date or picked from the palette menu, with themed confetti.
- **Deploy anywhere:** at a domain root or in a sub-folder, with a ready GitHub Pages workflow.
- **Seven example challenges** (view source, CSS, Caesar cipher, login script, console, disabled button, cookies), one folder each, written by the guide's rules. The last one opens on 24 December, to show date-locked challenges.

## A first look

Screenshots of the starter site, at 1280px wide.

| Challenge overview | A challenge (with an interactive widget) |
| --- | --- |
| ![Challenge overview, light theme](docs/screenshots/overview.png) | ![Challenge 3, Geheime code, light theme](docs/screenshots/challenge.png) |
| ![Challenge overview, dark theme](docs/screenshots/overview-dark.png) | ![Challenge 3 in English, dark theme](docs/screenshots/challenge-dark.png) |

**Christmas theme**, switched on by date or from the palette menu:

![Challenge overview in the Christmas theme](docs/screenshots/season-christmas.png)

<details>
<summary><strong>Style guide</strong> (every component on one page)</summary>

![The style guide page](docs/screenshots/styleguide.png)

</details>

To update the screenshots, run `npm run dev` in `skills/code013-design/starter` and capture the pages with headless Chrome, e.g. `chrome --headless=new --hide-scrollbars --window-size=1280,1211 --blink-settings=preferredColorScheme=1 --screenshot=overview.png "http://localhost:4321/?season=none"`. `preferredColorScheme=0` gives the dark theme, and `?season=none` turns off the seasonal theme.

## Install the skill

Clone this repository, then link the skill folder into your personal Claude Code skills folder. Every Claude Code session on your machine can then use it, and a `git pull` updates it.

Windows (PowerShell; a junction needs no admin rights):

```powershell
git clone https://github.com/TimOomis/coderdojo-design-system.git
New-Item -ItemType Junction -Path "$HOME\.claude\skills\code013-design" -Target "$PWD\coderdojo-design-system\skills\code013-design"
```

macOS / Linux:

```bash
git clone https://github.com/TimOomis/coderdojo-design-system.git
ln -s "$PWD/coderdojo-design-system/skills/code013-design" ~/.claude/skills/code013-design
```

To use it in a single project only, copy or link `skills/code013-design` to that project's `.claude/skills/code013-design` instead.

Claude uses the skill automatically when you ask for a code013 or CoderDojo Tilburg site, e.g. *"Make a new code013 challenge site in this folder."* You can also call it directly with `/code013-design`.

## Use without Claude Code

Everything is in [`skills/code013-design/`](skills/code013-design/):

| File | What |
| --- | --- |
| [`GUIDE.md`](skills/code013-design/GUIDE.md) | How-to: build pages, add (interactive) challenges, confetti, deploy |
| [`DESIGN.md`](skills/code013-design/DESIGN.md) | Full spec: tokens, components, i18n, challenge rules, accessibility |
| [`AGENTS.md`](skills/code013-design/AGENTS.md) | Rules and checklist for agents (any tool that reads AGENTS.md) |
| [`starter/`](skills/code013-design/starter/) | Astro project: the reference site and the template for new sites |

## Work on the design system

```powershell
cd skills/code013-design/starter
npm install      # needs Node 22.23.4 or newer
npm run dev      # http://localhost:4321/ and /styleguide/
npm run build    # build + tidy HTML + output check
```

For each release, bump the version in the header comment of `starter/public/css/code013.css`.
