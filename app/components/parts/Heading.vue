<script setup lang="ts">
/** A section's heading: eyebrow (subTitle), title, lead (shortDesc). Nothing when all three are empty. */
import { computed } from 'vue';
import type { Json } from '#shared/types';
import { plain, text } from '#shared/content';

const props = withDefaults(defineProps<{ item: Json; level?: 1 | 2; center?: boolean }>(), { level: 2, center: false });
const title = computed(() => text(props.item.title));
const sub = computed(() => text(props.item.subTitle));
const lead = computed(() => plain(props.item.shortDesc));
</script>

<template>
  <header v-if="title || sub || lead" :class="['section-head', { center }]">
    <p v-if="sub" class="eyebrow">{{ sub }}</p>
    <component :is="level === 1 ? 'h1' : 'h2'" v-if="title">{{ title }}</component>
    <p v-if="lead" class="lead">{{ lead }}</p>
  </header>
</template>
