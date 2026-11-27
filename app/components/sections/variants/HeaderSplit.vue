<script setup lang="ts">
/** headers/split: the main heading, text and buttons beside the photo; facts below. */
import { image } from '#shared/content';
import HeroText from './HeroText.vue';
import { PhotoFrame } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="v-hero-soft">
    <div :class="['container v-split', { 'v-split-solo v-center': !image(section) }]">
      <HeroText :section="section" :site="site" />
      <PhotoFrame :item="section" priority />
    </div>
  </div>
</template>
