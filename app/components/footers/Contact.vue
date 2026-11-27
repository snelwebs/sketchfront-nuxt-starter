<script setup lang="ts">
import type { FooterData } from '#shared/footer-data';
import { tel } from '#shared/content';
withDefaults(defineProps<{ footer: FooterData; as?: 'p' | 'li' }>(), { as: 'p' });
</script>

<template>
  <component :is="as" v-if="footer.email"><a :href="`mailto:${footer.email}`">{{ footer.email }}</a></component>
  <component :is="as" v-if="footer.phone"><a :href="`tel:${tel(footer.phone)}`">{{ footer.phone }}</a></component>
  <component :is="as" v-if="footer.address">{{ footer.address }}</component>
</template>
