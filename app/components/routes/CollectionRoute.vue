<script setup lang="ts">
/**
 * A collection or one of its categories: banner, text, the categories, then its entries in the collection's design
 * family (components/collections).
 */
import { computed } from 'vue';
import type { Json, SiteView, View } from '#shared/types';
import { pageHref, text } from '#shared/content';
import { Banner, Rich } from '../parts';
import Entries from '../collections/Entries.vue';
import { familyContract, familyOf } from '../collections';

const props = defineProps<{ collection: NonNullable<View['collection']>; site: SiteView; address: string }>();
const data = computed(() => props.collection.data);
const root = computed(() => props.collection.root);
const family = computed(() => familyOf(root.value.templateLayoutName || data.value.rootModule?.templateLayoutName));
const rootAddress = computed(() => props.site.byId[`collection-${root.value.id}`]);
const categories = computed(() => (Array.isArray(root.value.subCategories) ? root.value.subCategories : [])
  .map((category: Json) => ({ title: text(category.title), target: props.site.byId[`category-${category.id}`] ?? '' }))
  .filter((category: { target: string }) => category.target));
</script>

<template>
  <Banner :item="data" />
  <section :class="`section collection collection-${family || 'default'}`" :data-opens="familyContract(family).opens">
    <div class="container">
      <Rich :html="data.fullDesc" />
      <nav v-if="categories.length" class="chips" aria-label="Categories">
        <a v-if="rootAddress" :href="pageHref(rootAddress)" :aria-current="rootAddress === address ? 'page' : undefined">{{ text(root.title) }}</a>
        <a v-for="category in categories" :key="category.target" :href="pageHref(category.target)" :aria-current="category.target === address ? 'page' : undefined">{{ category.title }}</a>
      </nav>
      <Entries v-if="collection.entries.length" :entries="collection.entries" :site="site" kind="entry" :family="family" />
    </div>
  </section>
</template>
