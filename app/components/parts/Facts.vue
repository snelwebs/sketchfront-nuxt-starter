<script setup lang="ts">
/** Text lists (textGroups): label and value rows (contact details, facts). */
import { computed } from 'vue';
import type { Json } from '#shared/types';
import { text } from '#shared/content';

const props = defineProps<{ groups: unknown }>();
const rows = computed(() => Object.values((props.groups ?? {}) as Record<string, Json>)
  .map((row) => ({ title: text(row?.title), value: text(row?.value) }))
  .filter((row) => row.value));
</script>

<template>
  <dl v-if="rows.length" class="facts">
    <div v-for="(row, i) in rows" :key="i">
      <dt v-if="row.title">{{ row.title }}</dt>
      <dd>{{ row.value }}</dd>
    </div>
  </dl>
</template>
