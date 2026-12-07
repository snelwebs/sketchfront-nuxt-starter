<script setup lang="ts">
/** headers: the main heading beside an arched photo, the formatted text and buttons; the facts in a row below. */
import { Buttons, Facts, Heading, Rich, has, image, type Json, type SiteView } from '@sketchfront/nuxt';
defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="studio-hero">
    <div :class="['container studio-hero-grid', { 'studio-hero-with-photo': image(section) }]">
      <div class="studio-hero-copy">
        <Heading :item="section" :level="1" />
        <Rich :html="section.fullDesc" />
        <Buttons :groups="section.linkGroups" :site="site" />
      </div>
      <div v-if="image(section)" class="studio-hero-photo">
        <img :src="image(section)" alt="" fetchpriority="high">
      </div>
    </div>
    <div v-if="has(section, 'facts')" class="container studio-hero-facts"><Facts :groups="section.textGroups" /></div>
  </div>
</template>
