import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
export default defineConfig({
  site: 'https://injaee.github.io',
  base: process.env.SITE_BASE ?? '/blog',
  output: 'static',
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
  trailingSlash: 'always',
  integrations: [mdx()],
});
