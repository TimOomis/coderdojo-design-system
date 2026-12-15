// Paths to files in public/, with the site's base path in front.
// A site at the root of its domain has base "/", so asset('css/code013.css') is
// "/css/code013.css". On https://user.github.io/my-site/ it is "/my-site/css/code013.css".
// Never write "/css/..." or "/js/..." by hand: use asset() (files) or
// getRelativeLocaleUrl() from astro:i18n (pages).

export const base = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/** A file in public/, e.g. asset('js/code013.js'). */
export function asset(path: string): string {
  return base + path.replace(/^\//, '');
}
