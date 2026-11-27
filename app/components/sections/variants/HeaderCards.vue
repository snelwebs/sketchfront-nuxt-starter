<script setup lang="ts">
/** headers/cards: the hero, then the items as cards. */
import { computed } from 'vue';
import { image, shown } from '#shared/content';
import HeroText from './HeroText.vue';
import { Card, PhotoFrame } from '../../parts';
import type { Json, SiteView } from '#shared/types';

const props = defineProps<{ section: Json; site: SiteView }>();
const items = computed(() => shown(props.section.subMenu));
</script>

<template>
  <div class="v-hero-soft">
    <div :class="['container v-split', { 'v-split-solo v-center': !image(section) }]">
      <HeroText :section="section" :site="site" />
      <PhotoFrame :item="section" priority />
    </div>
    <div v-if="items.length" class="container">
      <div class="grid cards v-hero-cards"><Card v-for="(item, i) in items" :key="item.id ?? i" :item="item" :site="site" /></div>
    </div>
  </div>
</template>
