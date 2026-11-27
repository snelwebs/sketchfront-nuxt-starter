<script setup lang="ts">
/** The title banner of a page, collection or category that does not start with a header section. */
import { computed } from 'vue';
import type { Json } from '#shared/types';
import { image, plain, text } from '#shared/content';

const props = defineProps<{ item: Json }>();
const photo = computed(() => image(props.item));
const style = computed(() => (photo.value ? `--banner-image: url("${photo.value.replace(/"/g, '%22')}")` : undefined));
</script>

<template>
  <section :class="['banner', { 'has-image': photo }]" :style="style">
    <div class="container">
      <p v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</p>
      <h1>{{ text(item.title) }}</h1>
      <p v-if="plain(item.shortDesc)" class="lead">{{ plain(item.shortDesc) }}</p>
    </div>
  </section>
</template>
