<script setup lang="ts">
/** A photo in the design variants' frame (rounded, with a soft accent shape behind it). */
import { computed } from 'vue';
import type { Json } from '#shared/types';
import { image } from '#shared/content';

const props = withDefaults(defineProps<{ item: Json; priority?: boolean }>(), { priority: false });
const src = computed(() => image(props.item));
</script>

<template>
  <div v-if="src" class="v-photo-frame">
    <img :src="src" alt="" :loading="priority ? 'eager' : 'lazy'" :fetchpriority="priority ? 'high' : undefined">
  </div>
</template>
