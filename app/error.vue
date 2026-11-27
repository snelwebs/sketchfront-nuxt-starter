<script setup lang="ts">
/**
 * The error page: an address the website does not have. Prerendered as dist/404.html (experimental.prerenderErrorPages),
 * with the website's menu and footer, so any static host serves it for unknown addresses.
 */
import type { View } from '#shared/types';
import SitePage from '~/components/SitePage.vue';

defineProps<{ error: { statusCode?: number } }>();
const { data } = await useFetch<View>('/api/view', { query: { address: '/404.html' }, key: 'view:404' });
</script>

<template>
  <SitePage v-if="data" :view="data" />
</template>
