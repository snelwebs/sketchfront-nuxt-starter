<script setup lang="ts">
/** Any other section type: heading, text, photo, items as cards, facts, buttons. */
import { computed } from 'vue';
import { shown } from '#shared/content';
import { Buttons, Card, Facts, Heading, Photo, Rich } from '../parts';
import type { Json, SiteView } from '#shared/types';

const props = defineProps<{ section: Json; site: SiteView }>();
const items = computed(() => shown(props.section.subMenu));
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <Rich :html="section.fullDesc" />
    <Photo :item="section" class="section-image" />
    <div v-if="items.length" class="grid cards"><Card v-for="(item, i) in items" :key="item.id ?? i" :item="item" :site="site" /></div>
    <Facts :groups="section.textGroups" />
    <Buttons :groups="section.linkGroups" :site="site" class="center" />
  </div>
</template>
