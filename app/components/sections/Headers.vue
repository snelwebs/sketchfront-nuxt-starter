<script setup lang="ts">
/** Hero: photo behind, the main heading, buttons, facts. */
import { computed } from 'vue';
import { image } from '#shared/content';
import { Buttons, Facts, Heading } from '../parts';
import type { Json, SiteView } from '#shared/types';

const props = defineProps<{ section: Json; site: SiteView }>();
const photo = computed(() => image(props.section));
const style = computed(() => (photo.value ? `--hero-image: url("${photo.value.replace(/"/g, '%22')}")` : undefined));
</script>

<template>
  <div :class="['hero', { 'has-image': photo }]" :style="style">
    <div class="container">
      <Heading :item="section" :level="1" />
      <Buttons :groups="section.linkGroups" :site="site" />
    </div>
  </div>
  <div v-if="section.textGroups" class="container hero-facts"><Facts :groups="section.textGroups" /></div>
</template>
