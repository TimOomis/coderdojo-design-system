// Checks that the built site in dist/ follows the code013 rules for readable source.
// Runs automatically at the end of `npm run build`.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
// The site's base path, e.g. "/my-site/" on GitHub Pages (see astro.config.mjs).
const BASE = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const problems = [];
const files = await htmlFiles(DIST);

for (const file of files) {
  const html = await readFile(file, 'utf8');
  const rel = file.slice(DIST.length);
  if (html.includes('data-astro-cid')) problems.push(`${rel}: scoped Astro styles found (use code013.css instead of <style> in components)`);
  if (/<script[^>]+src="\/_astro\//.test(html)) problems.push(`${rel}: bundled script found (put JS in public/js/ and load it with <script is:inline src="...">)`);
  if (/<link[^>]+href="\/_astro\/[^"]+\.css"/.test(html)) problems.push(`${rel}: bundled CSS found (only /css/code013.css is allowed)`);
  if (!html.includes('/css/code013.css')) problems.push(`${rel}: does not link /css/code013.css`);
  // In a sub-folder every local link must start with the base path (use asset() or getRelativeLocaleUrl()).
  if (BASE !== '/') {
    for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      if (!path.startsWith(BASE)) problems.push(`${rel}: "${path}" ignores the base path ${BASE} (use asset() or getRelativeLocaleUrl())`);
    }
  }
  if (!/<html[^>]+lang="(nl|en)"/.test(html)) problems.push(`${rel}: <html> has no lang="nl" or lang="en"`);
  // SVG path data is long by nature, so those lines don't count.
  const lines = html.split('\n').filter((l) => !/^\s*(<path|d=")/.test(l));
  const longest = Math.max(...lines.map((l) => l.length));
  if (longest > 400) problems.push(`${rel}: a line of ${longest} characters (HTML looks minified)`);
}

const hasEn = files.some((f) => /[\\/]en[\\/]index\.html$/.test(f));
if (!hasEn) problems.push('dist/en/index.html is missing (every page needs an English version)');

if (problems.length) {
  console.error(`\ncode013 output check: ${problems.length} problem(s)\n- ` + problems.join('\n- '));
  process.exit(1);
}
console.log(`code013 output check: ${files.length} HTML files OK`);
