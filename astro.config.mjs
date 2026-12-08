import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jichangmax.cc',
  trailingSlash: 'always',
  compressHTML: true,
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
