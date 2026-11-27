<script setup lang="ts">
/**
 * A page: its sections in order. The page layout's contract (templateLayoutName in ./contracts.json "pages", else
 * "default") says how the page's own entries are shown (cards after the sections, or a list of their titles before
 * them; never left out) and whether its sub-pages are shown as cards. A page whose first section is not a header gets
 * a title banner (not the home page). docs/TEMPLATE_GUIDE.md, section 4.
 */
import { computed } from 'vue';
import type { SiteView, View } from '#shared/types';
import { pageHref, plain, text } from '#shared/content';
import { Banner, Photo, Rich } from '../parts';
import Entries from '../collections/Entries.vue';
import Marker from '../Marker';
import SectionsWithNav from './SectionsWithNav.vue';
import contracts from './contracts.json';

type PageContract = { entries: 'cards' | 'list'; subPages: 'cards' | 'none'; sectionNav?: 'left' | 'right' | 'chapters' };
const PAGES = contracts.pages as unknown as Record<string, PageContract>;

const props = defineProps<{ page: NonNullable<View['page']>; site: SiteView }>();
const data = computed(() => props.page.data);
const layout = computed(() => String(data.value.templateLayoutName ?? ''));
const contract = computed(() => PAGES[layout.value] ?? PAGES.default!);
const asCards = computed(() => contract.value.entries === 'cards');
const subPages = computed(() => (contract.value.subPages === 'cards' ? props.page.subPages : []));
</script>

<template>
  <Marker :data-page-contract="layout || 'default'" :data-entries="contract.entries" :data-sub-pages="contract.subPages" :data-section-nav="contract.sectionNav ?? 'none'" />
  <Banner v-if="!page.isHome && page.sections[0]?.subsectionType !== 'headers'" :item="data" />
  <section v-if="page.entries.length && !asCards" class="section entry-nav-section">
    <div class="container">
      <nav class="entry-nav" :aria-label="text(data.title)">
        <ul>
          <li v-for="entry in page.entries" :key="entry.id"><a :href="pageHref(site.byId[`page-entry-${entry.id}`] ?? '')">{{ text(entry.title) }}</a></li>
        </ul>
      </nav>
    </div>
  </section>
  <section v-if="text(data.fullDesc)" class="section"><div class="container narrow"><Rich :html="data.fullDesc" /></div></section>
  <SectionsWithNav :sections="page.sections" :site="site" :nav="contract.sectionNav" :label="text(data.title) || text(site.settings.siteName)" />
  <section v-if="page.entries.length && asCards" class="section"><div class="container"><Entries :entries="page.entries" :site="site" kind="page-entry" /></div></section>
  <section v-if="subPages.length" class="section">
    <div class="container">
      <div class="grid cards">
        <a v-for="sub in subPages" :key="sub.address" class="card link-card" :href="pageHref(sub.address)">
          <Photo :item="sub.data" />
          <div class="card-body">
            <h3>{{ text(sub.data.title) }}</h3>
            <p v-if="plain(sub.data.shortDesc)">{{ plain(sub.data.shortDesc, 160) }}</p>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>
