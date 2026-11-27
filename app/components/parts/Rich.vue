<script setup lang="ts">
/** The owner's formatted text (descriptions), as the website shows it (made safe: safeHtml). */
import { computed } from 'vue';
import { safeHtml } from '#shared/content';

const props = defineProps<{ html: unknown }>();
const safe = computed(() => safeHtml(props.html));
</script>

<template>
  <div v-if="safe" class="prose" v-html="safe" />
</template>
