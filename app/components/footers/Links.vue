<script setup lang="ts">
import type { Link } from '#shared/footer-data';
defineProps<{ links: Link[] }>();
</script>

<template>
  <ul v-if="links.length"><li v-for="link in links" :key="link.address"><a :href="link.address">{{ link.title }}</a></li></ul>
</template>
