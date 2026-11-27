/**
 * A static site (`npm run build` = nuxt generate → dist/): every web address of the website is a page prerendered from
 * snapshot/ at build time. No server at runtime, nothing secret in the output: the content key is only used by
 * `npm run fetch`. Each page's data comes from server/api/view (build time only) and is embedded in the page.
 */
import { rmSync } from 'node:fs';
import { join } from 'node:path';
import { allAddresses } from './server/lib/view';
import { pageHref } from './shared/content';

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  ssr: true,
  // Components are imported where they are used (see app/components/sections/registry.ts), not auto-imported.
  components: false,
  css: ['~/assets/css/global.css'],
  devtools: { enabled: false },
  telemetry: false,
  app: {
    head: {
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    },
  },
  nitro: {
    prerender: {
      // Every address of snapshot/routes.json, with the trailing slash (/about/ → dist/about/index.html).
      routes: [...allAddresses().map((address) => pageHref(address)), '/robots.txt', '/sitemap.xml'],
      crawlLinks: false,
      failOnError: true,
    },
  },
  // 404.html is the real 404 page (app/error.vue), not an empty app shell; no 200.html (a static site needs no SPA fallback).
  experimental: { prerenderErrorPages: [404] },
  hooks: {
    'nitro:init'(nitro) {
      nitro.hooks.hook('prerender:done', () => rmSync(join(nitro.options.output.publicDir, '200.html'), { force: true }));
    },
  },
  router: { options: { strict: false } },
  typescript: { strict: true },
});
