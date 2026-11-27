<script setup lang="ts">
/** Text and photo side by side, contact details and buttons; items as cards below. */
import { computed } from 'vue';
import { image, shown } from '#shared/content';
import { Buttons, Card, Facts, Heading, Photo, Rich } from '../parts';
import type { Json, SiteView } from '#shared/types';

const props = defineProps<{ section: Json; site: SiteView }>();
const items = computed(() => shown(props.section.subMenu));
</script>

<template>
  <div :class="['container split', { 'no-image': !image(section) }]">
    <div>
      <Heading :item="section" />
      <Rich :html="section.fullDesc" />
      <Facts :groups="section.textGroups" />
      <Buttons :groups="section.linkGroups" :site="site" />
    </div>
    <Photo :item="section" class="section-image" />
  </div>
  <div v-if="items.length" class="container">
    <div class="grid cards"><Card v-for="(item, i) in items" :key="item.id ?? i" :item="item" :site="site" /></div>
  </div>
</template>
