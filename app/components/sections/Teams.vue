<script setup lang="ts">
/** People: portrait, name, role, a line about them. */
import { plain, shown, text } from '#shared/content';
import { Heading, Photo } from '../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <div class="grid people">
      <div v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" class="person">
        <Photo :item="item" />
        <h3>{{ text(item.title) }}</h3>
        <p v-if="text(item.subTitle)" class="muted">{{ text(item.subTitle) }}</p>
        <p v-if="plain(item.shortDesc)">{{ plain(item.shortDesc) }}</p>
      </div>
    </div>
  </div>
</template>
