<script setup lang="ts">
/** headers/centered: a large centred heading on a soft background; no photo. */
import { Buttons, Facts, Heading, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="v-hero-soft v-hero-centered">
    <div class="container narrow center">
      <Heading :item="section" :level="1" center />
      <Rich :html="section.fullDesc" />
      <Buttons :groups="section.linkGroups" :site="site" class="center" />
      <Facts :groups="section.textGroups" />
    </div>
  </div>
</template>
