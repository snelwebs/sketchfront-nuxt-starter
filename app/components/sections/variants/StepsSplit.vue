<script setup lang="ts">
/** how_does_works/split: heading and photo on one side, the steps on the other. */
import { image } from '#shared/content';
import Steps from './Steps.vue';
import { Buttons, Heading, PhotoFrame, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div :class="['container v-split', { 'v-split-solo': !image(section) }, 'v-top']">
    <div>
      <Heading :item="section" />
      <Rich :html="section.fullDesc" />
      <PhotoFrame :item="section" />
      <Buttons :groups="section.linkGroups" :site="site" />
    </div>
    <Steps :section="section" :site="site" />
  </div>
</template>
