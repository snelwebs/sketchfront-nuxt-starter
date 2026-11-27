<script setup lang="ts">
/** A list with the key line of each (events, jobs, locations, docs). */
import type { Json, SiteView } from '#shared/types';
import { plain, text } from '#shared/content';
import { entryAddress } from './index';
defineProps<{ entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry' }>();
</script>

<template>
  <ul class="entry-list">
    <li v-for="entry in entries" :key="entry.id">
      <a :href="entryAddress(site, kind, entry)">
        <h3>{{ text(entry.title) }}</h3>
        <p v-if="text(entry.subTitle)" class="eyebrow">{{ text(entry.subTitle) }}</p>
        <p v-if="plain(entry.shortDesc)">{{ plain(entry.shortDesc, 220) }}</p>
      </a>
    </li>
  </ul>
</template>
