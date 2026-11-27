<script setup lang="ts">
/** One testimonial: the quote, the person's photo, name and role. */
import type { Json } from '#shared/types';
import { plain, text } from '#shared/content';
import { Photo } from '../../parts';

withDefaults(defineProps<{ item: Json; big?: boolean }>(), { big: false });
</script>

<template>
  <figure :class="['quote', { 'v-quote-big': big }]">
    <blockquote>{{ plain(item.shortDesc || item.fullDesc) }}</blockquote>
    <figcaption class="v-quote-by">
      <Photo :item="item" />
      <div>
        <strong>{{ text(item.title) }}</strong>
        <span v-if="text(item.subTitle)">{{ text(item.subTitle) }}</span>
      </div>
    </figcaption>
  </figure>
</template>
