<script setup lang="ts">
/**
 * A whole page from its View: the <head>, menu, the route (page, collection or category, entry) or the 404 text,
 * footer, and the trial badge. Used by pages/[...slug].vue and by error.vue (404.html).
 */
import { computed, provide } from 'vue';
import { useHead } from '#imports';
import type { View } from '#shared/types';
import { pageHref } from '#shared/content';
import { fontUrls, themeCss } from '#shared/theme';
import Nav from './Nav.vue';
import Footer from './Footer.vue';
import PageRoute from './routes/PageRoute.vue';
import CollectionRoute from './routes/CollectionRoute.vue';
import EntryRoute from './routes/EntryRoute.vue';
import { FORMS_KEY } from './sections/forms-key';

const props = defineProps<{ view: View }>();
const view = computed(() => props.view);
const address = props.view.address;

provide(FORMS_KEY, { forms: view.value.forms, target: view.value.formTarget });

const meta = view.value.meta;
const settings = view.value.site.settings;
useHead({
  htmlAttrs: { lang: view.value.site.lang, 'data-background': settings.colorScheme?.baseBackground === 'dark' ? 'dark' : 'light' },
  title: view.value.hasContent ? meta.title : 'No content yet',
  meta: [
    ...(meta.description ? [{ name: 'description', content: meta.description }] : []),
    ...(meta.noindex || !view.value.hasContent ? [{ name: 'robots', content: 'noindex, nofollow' }] : []),
  ],
  link: [
    ...(meta.canonical ? [{ rel: 'canonical' as const, href: meta.canonical }] : []),
    ...meta.alternates.map((alternate) => ({ rel: 'alternate' as const, hreflang: alternate.lang, href: alternate.href })),
    ...(meta.favicon ? [{ rel: 'icon' as const, href: meta.favicon }] : []),
    ...(fontUrls(settings).length ? [{ rel: 'preconnect' as const, href: 'https://fonts.gstatic.com', crossorigin: '' as const }] : []),
    ...fontUrls(settings).map((url) => ({ rel: 'stylesheet' as const, href: url })),
  ],
  style: [{ innerHTML: themeCss(settings) }],
});
</script>

<template>
  <main v-if="!view.hasContent" class="container notice">
    <h1>No content yet</h1>
    <p>Run <code>npm run fetch</code> (with <code>SKETCHFRONT_SITE</code> set), or copy the <code>api/</code> folder of the website download to <code>snapshot/</code>. Then build again.</p>
  </main>
  <template v-else>
    <a v-if="view.found" class="skip" href="#main">Skip to content</a>
    <Nav :site="view.site" :current="view.found ? address : ''" :languages="view.languages" />
    <main v-if="view.found" id="main">
      <PageRoute v-if="view.page" :page="view.page" :site="view.site" />
      <CollectionRoute v-else-if="view.collection" :collection="view.collection" :site="view.site" :address="address" />
      <EntryRoute v-else-if="view.entry" :entry="view.entry" :site="view.site" />
    </main>
    <main v-else id="main" class="section">
      <div class="container narrow center">
        <p class="eyebrow">404</p>
        <h1>This page does not exist</h1>
        <p class="lead">It may have moved, or the address has a typo.</p>
        <div class="buttons center"><a class="btn btn-primary" :href="pageHref('/')">Home</a></div>
      </div>
    </main>
    <Footer :site="view.site" />
  </template>
  <!-- The owner is on the free trial: "Built with Sketchfront" (settings.showBadge; goes at the next build after they choose a plan). -->
  <a v-if="settings.showBadge" class="sf-badge" href="https://sketchfront.io/?ref=badge" rel="noopener">Built with Sketchfront</a>
</template>
