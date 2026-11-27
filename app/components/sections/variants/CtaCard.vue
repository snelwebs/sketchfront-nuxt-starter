<script setup lang="ts">
/** cta/card: a centred card, the photo below when there is one. */
import { Buttons, Heading, Photo, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container">
    <div class="v-cta-card">
      <Heading :item="section" center />
      <Rich :html="section.fullDesc" />
      <Buttons :groups="section.linkGroups" :site="site" class="center" />
      <Photo :item="section" class="v-cta-photo" />
    </div>
  </div>
</template>
