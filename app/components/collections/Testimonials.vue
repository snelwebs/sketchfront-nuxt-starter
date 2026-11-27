<script setup lang="ts">
/** Quotes. */
import type { Json, SiteView } from '#shared/types';
import { plain, text } from '#shared/content';
defineProps<{ entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry' }>();
</script>

<template>
  <div class="grid quotes">
    <figure v-for="entry in entries" :key="entry.id" class="quote">
      <blockquote>{{ plain(entry.shortDesc || entry.fullDesc) }}</blockquote>
      <figcaption>
        <strong>{{ text(entry.title) }}</strong>
        <span v-if="text(entry.subTitle)">{{ text(entry.subTitle) }}</span>
      </figcaption>
    </figure>
  </div>
</template>
