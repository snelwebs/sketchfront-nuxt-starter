<script setup lang="ts">
/**
 * The editorial collection index (blog, services): every entry in the collection's order, linking to its page. The
 * first card is wide; each shows its photo, category, subtitle, title and a line.
 */
import { Photo, entryAddress, image, plain, text, type Json, type SiteView } from '@sketchfront/nuxt';
defineProps<{ entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry' }>();
</script>

<template>
  <div class="studio-editorial">
    <a v-for="entry in entries" :key="entry.id" :class="['studio-editorial-card', { 'studio-editorial-photo': image(entry) }]" :href="entryAddress(site, kind, entry)">
      <Photo :item="entry" />
      <div class="studio-editorial-copy">
        <p v-if="text(entry.catTitle)" class="eyebrow">{{ text(entry.catTitle) }}</p>
        <p v-if="text(entry.subTitle)" class="studio-editorial-subtitle">{{ text(entry.subTitle) }}</p>
        <h2>{{ text(entry.title) }}</h2>
        <p v-if="plain(entry.shortDesc)">{{ plain(entry.shortDesc, 180) }}</p>
        <span class="studio-arrow" aria-hidden="true">↗</span>
      </div>
    </a>
  </div>
</template>
