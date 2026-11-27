<script setup lang="ts">
/** Projects: a photo grid with captions. */
import { plain, shown, text } from '#shared/content';
import { Heading, Photo } from '../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <div class="grid gallery">
      <figure v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" class="gallery-item">
        <Photo :item="item" />
        <figcaption>
          <span v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</span>
          <strong v-if="text(item.title)">{{ text(item.title) }}</strong>
          <span v-if="plain(item.shortDesc || item.fullDesc)" class="caption-text">{{ plain(item.shortDesc || item.fullDesc) }}</span>
        </figcaption>
      </figure>
    </div>
  </div>
</template>
