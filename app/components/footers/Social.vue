<script setup lang="ts">
import type { FooterData } from '#shared/footer-data';
defineProps<{ footer: FooterData }>();
</script>

<template>
  <ul v-if="footer.social.length"><li v-for="(s, i) in footer.social" :key="i"><a :href="s.url" rel="noopener">{{ s.name }}</a></li></ul>
</template>
