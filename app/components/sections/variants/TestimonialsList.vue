<script setup lang="ts">
/** testimonials_or_reviews/list: one per row in a narrow column. */
import { shown } from '#shared/content';
import Quote from './Quote.vue';
import { Heading } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container narrow">
    <Heading :item="section" center />
    <div class="v-quote-list"><Quote v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" :item="item" /></div>
  </div>
</template>
