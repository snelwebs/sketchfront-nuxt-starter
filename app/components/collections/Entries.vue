<script setup lang="ts">
/** The entries in their family's design (index.ts: chooseEntries). */
import { computed } from 'vue';
import type { Json, SiteView } from '#shared/types';
import { chooseEntries } from './index';

const props = withDefaults(defineProps<{ entries: Json[]; site: SiteView; kind: 'entry' | 'page-entry'; family?: string }>(), { family: '' });
const design = computed(() => chooseEntries(props.family));
</script>

<template>
  <component :is="design" :entries="entries" :site="site" :kind="kind" />
</template>
