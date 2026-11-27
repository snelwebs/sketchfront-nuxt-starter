<script setup lang="ts">
/** People: portrait, name, role. */
import type { Json, SiteView } from '#shared/types';
import { text } from '#shared/content';
import { Photo } from '../parts';
import { entryAddress } from './index';
defineProps<{ entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry' }>();
</script>

<template>
  <div class="grid people">
    <a v-for="entry in entries" :key="entry.id" class="person" :href="entryAddress(site, kind, entry)">
      <Photo :item="entry" />
      <h3>{{ text(entry.title) }}</h3>
      <p v-if="text(entry.subTitle)" class="muted">{{ text(entry.subTitle) }}</p>
    </a>
  </div>
</template>
