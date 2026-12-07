<script setup lang="ts">
/**
 * The menu: the home page and the pages and collections shown in the menu, with their sub-pages or categories, and the
 * language links (to the same page in each language). On phones it opens with a button (a checkbox: no JavaScript).
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import type { Json, LanguageLink, SiteView } from '#shared/types';
import { pageHref, text } from '#shared/content';
import { template } from '../templates/active';
import AppearanceSelect from './AppearanceSelect.vue';
import { adaptiveNav } from '../templates/adaptive-nav';

const props = defineProps<{ site: SiteView; current: string; languages: LanguageLink[] }>();
const KIND: Record<string, string> = { page: 'page', 'sub-page': 'page', collection: 'collection', 'collection-category': 'category' };
const addressOf = (item: Json): string | undefined => props.site.byId[`${KIND[item.type] ?? 'page'}-${item.id}`];
const siteName = computed(() => text(props.site.settings.siteName) || props.site.website);
// The top level of navigation.json is flat (the home page and its children side by side); deeper levels are nested in
// subMenu (a page's sub-pages, a collection's categories).
const items = computed(() => (props.site.navigation ?? [])
  .filter((item) => item.showInNavigation === 'yes' && addressOf(item))
  .map((item) => ({
    title: text(item.title),
    address: addressOf(item)!,
    children: (item.parentId !== null && Array.isArray(item.subMenu) ? item.subMenu : [])
      .filter((child: Json) => child.showInNavigation === 'yes' && addressOf(child))
      .map((child: Json) => ({ title: text(child.title), address: addressOf(child)! })),
  })));

// A template's adaptiveNav: the menu row only when it fits (measured in the browser, after hydration).
const header = ref<HTMLElement>();
let stop = () => {};
onMounted(() => { if (template.adaptiveNav && header.value) stop = adaptiveNav(header.value); });
onBeforeUnmount(() => stop());
</script>

<template>
  <header ref="header" class="site-header">
    <div class="container nav-bar">
      <a class="brand" :href="pageHref(site.prefix || '/')">
        <img v-if="site.settings.siteLogo" :src="site.settings.siteLogo" :alt="siteName" height="40">
        <template v-else>{{ siteName }}</template>
      </a>
      <input id="nav-toggle" type="checkbox" class="nav-toggle" aria-label="Menu">
      <label for="nav-toggle" class="nav-burger" aria-hidden="true"><span /><span /><span /></label>
      <nav class="nav" aria-label="Main">
        <ul>
          <li v-for="item in items" :key="item.address" :class="item.children.length ? 'has-children' : undefined">
            <a :href="pageHref(item.address)" :aria-current="item.address === current ? 'page' : undefined">{{ item.title }}</a>
            <ul v-if="item.children.length">
              <li v-for="child in item.children" :key="child.address">
                <a :href="pageHref(child.address)" :aria-current="child.address === current ? 'page' : undefined">{{ child.title }}</a>
              </li>
            </ul>
          </li>
        </ul>
        <ul v-if="languages.length > 1" class="languages" aria-label="Language">
          <li v-for="language in languages" :key="language.code">
            <a :href="language.href" :hreflang="language.code" :lang="language.code" :aria-current="language.current ? 'true' : undefined" :title="language.name">
              {{ language.code.toUpperCase() }}
            </a>
          </li>
        </ul>
        <AppearanceSelect v-if="template.appearanceControl" />
      </nav>
    </div>
  </header>
</template>
