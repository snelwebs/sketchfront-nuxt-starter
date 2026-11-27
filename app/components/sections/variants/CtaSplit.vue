<script setup lang="ts">
/** cta/split: heading, text and buttons beside the photo (centred without one). */
import { image } from '#shared/content';
import { Buttons, Heading, PhotoFrame, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div :class="['container v-split', { 'v-split-solo': !image(section) }]">
    <div>
      <Heading :item="section" />
      <Rich :html="section.fullDesc" />
      <Buttons :groups="section.linkGroups" :site="site" />
    </div>
    <PhotoFrame :item="section" />
  </div>
</template>
