import { defineConfig } from 'astro/config';
// Published on GitHub Pages under /istc-redesign/
export default defineConfig({
  site: 'https://stellasdeutsch-dev.github.io',
  base: '/istc-redesign',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
});
