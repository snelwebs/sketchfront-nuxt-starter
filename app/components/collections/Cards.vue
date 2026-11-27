<script setup lang="ts">
/** Cards: photo, eyebrow, title, a line (blog, services, products, and the default). */
import type { Json, SiteView } from '#shared/types';
import { plain, text } from '#shared/content';
import { Photo } from '../parts';
import { entryAddress } from './index';
defineProps<{ entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry' }>();
</script>

<template>
  <div class="grid cards">
    <a v-for="entry in entries" :key="entry.id" class="card link-card" :href="entryAddress(site, kind, entry)">
      <Photo :item="entry" />
      <div class="card-body">
        <p v-if="text(entry.subTitle)" class="eyebrow">{{ text(entry.subTitle) }}</p>
        <h3>{{ text(entry.title) }}</h3>
        <p v-if="plain(entry.shortDesc)">{{ plain(entry.shortDesc, 180) }}</p>
      </div>
    </a>
  </div>
</template>
