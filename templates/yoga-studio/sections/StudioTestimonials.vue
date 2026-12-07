<script setup lang="ts">
/** testimonials_or_reviews: a wide section photo, then the first quote large and the others beside it. */
import { Heading, Photo, Quote, shown, type Json, type SiteView } from '@sketchfront/nuxt';
defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container studio-testimonials">
    <Heading :item="section" />
    <Photo :item="section" class="studio-section-photo" />
    <div class="studio-testimonial-grid">
      <Quote v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" :item="item" :big="i === 0" />
    </div>
  </div>
</template>
