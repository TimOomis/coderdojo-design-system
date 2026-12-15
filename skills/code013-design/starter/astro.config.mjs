// @ts-check
import { defineConfig } from 'astro/config';

// Settings that keep the built HTML readable for kids who use "view source".
// Don't change them without updating DESIGN.md.
export default defineConfig({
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
