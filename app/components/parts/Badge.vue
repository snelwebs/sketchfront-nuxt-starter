<script setup lang="ts">
/** A number badge (in place of an icon, which the starter does not draw). */
defineProps<{ n: number }>();
</script>

<template>
  <span class="v-badge" aria-hidden="true">{{ n }}</span>
</template>
