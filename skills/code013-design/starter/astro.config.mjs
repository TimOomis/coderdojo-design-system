// @ts-check
import { defineConfig } from 'astro/config';

// Settings that keep the built HTML readable for kids who use "view source".
// Don't change them without updating DESIGN.md.
export default defineConfig({
  // Where the site is published. Leave SITE_URL and BASE_PATH unset for a site at the root
  // of its domain (e.g. https://advent.code013.nl/). For a sub-folder such as
  // https://user.github.io/my-site/, set BASE_PATH=/my-site/ (the GitHub Pages workflow
  // in .github/workflows/deploy.yml does this for you).
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',

  // Keep whitespace and line breaks; Prettier tidies the HTML after the build.
  compressHTML: false,

  build: {
    // Every page becomes /page/index.html, so URLs look like /page/.
    format: 'directory',
  },

  // Dutch is the default language and lives at "/"; English lives under "/en/".
  i18n: {
    defaultLocale: 'nl',
    locales: ['nl', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  devToolbar: {
    enabled: false,
  },
});
