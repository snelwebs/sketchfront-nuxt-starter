<script setup lang="ts">
/** Quotes: what people say, who they are. */
import { plain, shown, text } from '#shared/content';
import { Heading } from '../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <div class="grid quotes">
      <figure v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" class="quote">
        <blockquote>{{ plain(item.shortDesc || item.fullDesc) }}</blockquote>
        <figcaption>
          <strong>{{ text(item.title) }}</strong>
          <span v-if="text(item.subTitle)">{{ text(item.subTitle) }}</span>
        </figcaption>
      </figure>
    </div>
  </div>
</template>
