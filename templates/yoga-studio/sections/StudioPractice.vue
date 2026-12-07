<script setup lang="ts">
/** how_does_works: the introduction and photo on one side, the numbered steps as ruled rows on the other. */
import { Buttons, Heading, Photo, Rich, Steps, shown, type Json, type SiteView } from '@sketchfront/nuxt';
defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container studio-practice">
    <div class="studio-practice-copy">
      <Heading :item="section" />
      <Rich :html="section.fullDesc" />
      <Buttons :groups="section.linkGroups" :site="site" />
      <Photo :item="section" />
    </div>
    <Steps v-if="shown(section.subMenu).length" :section="section" :site="site" />
  </div>
</template>
