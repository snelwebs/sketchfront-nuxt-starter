<script setup lang="ts">
import type { FooterData } from '#shared/footer-data';
defineProps<{ footer: FooterData; height: number }>();
</script>

<template>
  <a class="brand" :href="footer.home">
    <img v-if="footer.logo" :src="footer.logo" :alt="footer.name" :height="height">
    <template v-else>{{ footer.title }}</template>
  </a>
</template>
