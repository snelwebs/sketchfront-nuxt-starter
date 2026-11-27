<script setup lang="ts">
/** Questions that open to their answer. */
import type { Json, SiteView } from '#shared/types';
import { text } from '#shared/content';
import { Rich } from '../parts';
defineProps<{ entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry' }>();
</script>

<template>
  <div class="accordion">
    <details v-for="entry in entries" :key="entry.id">
      <summary>{{ text(entry.title) }}</summary>
      <Rich :html="text(entry.fullDesc) ? entry.fullDesc : entry.shortDesc" />
    </details>
  </div>
</template>
