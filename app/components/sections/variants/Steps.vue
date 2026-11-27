<script setup lang="ts">
/** The steps one per row (timeline and split): number, eyebrow, title, text, photo, buttons. */
import { plain, shown, text } from '#shared/content';
import { Badge, Buttons, Photo } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <ol class="v-steps">
    <li v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i">
      <Badge :n="i + 1" />
      <div>
        <p v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</p>
        <h3>{{ text(item.title) }}</h3>
        <p v-if="plain(item.shortDesc || item.fullDesc)">{{ plain(item.shortDesc || item.fullDesc) }}</p>
        <Photo :item="item" class="v-step-photo" />
        <Buttons :groups="item.linkGroups" :site="site" class="small" />
      </div>
    </li>
  </ol>
</template>
