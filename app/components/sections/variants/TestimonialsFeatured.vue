<script setup lang="ts">
/** testimonials_or_reviews/featured: the first quote large, the others beside it. */
import { computed } from 'vue';
import { shown } from '#shared/content';
import Quote from './Quote.vue';
import { Heading } from '../../parts';
import type { Json, SiteView } from '#shared/types';

const props = defineProps<{ section: Json; site: SiteView }>();
const items = computed(() => shown(props.section.subMenu));
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <div :class="['v-featured', { 'v-featured-solo': items.length === 1 }]">
      <Quote v-for="(item, i) in items" :key="item.id ?? i" :item="item" :big="i === 0" />
    </div>
  </div>
</template>
