<script setup lang="ts">
/** features_or_services/icons: open columns with a number badge; no cards. */
import { plain, shown, text } from '#shared/content';
import { Badge, Buttons, Facts, Heading, Photo, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <Rich :html="section.fullDesc" />
    <div class="grid v-icons">
      <div v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" class="v-icon-item">
        <Badge :n="i + 1" />
        <h3>{{ text(item.title) }}</h3>
        <p v-if="text(item.subTitle)" class="v-role">{{ text(item.subTitle) }}</p>
        <p v-if="plain(item.shortDesc || item.fullDesc)">{{ plain(item.shortDesc || item.fullDesc) }}</p>
        <Photo :item="item" class="v-icon-photo" />
        <Facts :groups="item.textGroups" />
        <Buttons :groups="item.linkGroups" :site="site" class="small center" />
      </div>
    </div>
    <Facts :groups="section.textGroups" />
    <Buttons :groups="section.linkGroups" :site="site" class="center" />
  </div>
</template>
