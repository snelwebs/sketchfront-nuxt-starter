<script setup lang="ts">
/** features_or_services/rows: one per row, a coloured panel (photo or number) beside the text. */
import { image, plain, shown, text } from '#shared/content';
import { Badge, Buttons, Facts, Heading, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <Rich :html="section.fullDesc" />
    <div class="v-rows">
      <article v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" class="v-row">
        <div class="v-row-panel">
          <img v-if="image(item)" :src="image(item)" alt="" loading="lazy">
          <Badge v-else :n="i + 1" />
        </div>
        <div class="v-row-body">
          <p v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</p>
          <h3>{{ text(item.title) }}</h3>
          <p v-if="plain(item.shortDesc || item.fullDesc)">{{ plain(item.shortDesc || item.fullDesc) }}</p>
          <Facts :groups="item.textGroups" />
          <Buttons :groups="item.linkGroups" :site="site" class="small" />
        </div>
      </article>
    </div>
    <Facts :groups="section.textGroups" />
    <Buttons :groups="section.linkGroups" :site="site" class="center" />
  </div>
</template>
