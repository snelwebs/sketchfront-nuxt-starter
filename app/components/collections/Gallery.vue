<script setup lang="ts">
/** A photo grid with captions. */
import type { Json, SiteView } from '#shared/types';
import { text } from '#shared/content';
import { Photo } from '../parts';
import { entryAddress } from './index';
defineProps<{ entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry' }>();
</script>

<template>
  <div class="grid gallery">
    <a v-for="entry in entries" :key="entry.id" class="gallery-item" :href="entryAddress(site, kind, entry)">
      <Photo :item="entry" />
      <span>{{ text(entry.title) }}</span>
    </a>
  </div>
</template>
