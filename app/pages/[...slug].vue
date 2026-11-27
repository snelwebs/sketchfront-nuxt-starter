<script setup lang="ts">
/**
 * Every web address of the website, in every language (snapshot/routes.json): "/", "/about/", "/blog/my-post/",
 * "/nl/over-ons/". Each is prerendered once (dist/<address>/index.html) with its View (server/api/view) embedded.
 * An address the website does not have shows the 404 page.
 */
import type { View } from '#shared/types';
import SitePage from '~/components/SitePage.vue';

const route = useRoute();
const address = `/${([] as string[]).concat(route.params.slug ?? []).filter(Boolean).join('/')}`;
const { data } = await useFetch<View>('/api/view', { query: { address }, key: `view:${address}` });
if (import.meta.server && data.value && !data.value.found) setResponseStatus(useRequestEvent()!, 404);
</script>

<template>
  <SitePage v-if="data" :view="data" />
</template>
