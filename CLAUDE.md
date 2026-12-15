This repository holds one Claude Code skill: the code013 design system, in `skills/code013-design/`.

@skills/code013-design/AGENTS.md

When you change the design system itself:
- Edit the files in `skills/code013-design/` (the docs) and `skills/code013-design/starter/` (the reference site).
- Check the result with `npm run build` and `npm run dev` in `skills/code013-design/starter/`, and look at `/styleguide/` in both themes and languages.
- Bump the version in the header comment of `starter/public/css/code013.css` for every release, so sites can tell which version they use.
