<script setup lang="ts">
/** A photo from the content (nothing for none). A class given to it goes on the <img>. */
import { computed } from 'vue';
import type { Json } from '#shared/types';
import { image } from '#shared/content';

const props = withDefaults(defineProps<{ item: Json | null | undefined; alt?: string }>(), { alt: '' });
const src = computed(() => image(props.item));
</script>

<template>
  <img v-if="src" :src="src" :alt="alt" loading="lazy">
</template>
