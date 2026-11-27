<script setup lang="ts">
/** Text first: the full description, then items each with their own text, side by side. */
import { computed } from 'vue';
import { shown, text } from '#shared/content';
import { Heading, Rich } from '../parts';
import type { Json, SiteView } from '#shared/types';

const props = defineProps<{ section: Json; site: SiteView }>();
const items = computed(() => shown(props.section.subMenu));
</script>

<template>
  <div class="container narrow">
    <Heading :item="section" />
    <Rich :html="section.fullDesc" />
  </div>
  <div v-if="items.length" class="container">
    <div class="grid columns">
      <div v-for="(item, i) in items" :key="item.id ?? i">
        <h3 v-if="text(item.title)">{{ text(item.title) }}</h3>
        <Rich :html="item.fullDesc || item.shortDesc" />
      </div>
    </div>
  </div>
</template>
