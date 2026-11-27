<script setup lang="ts">
/** portfolio_or_projects/rows: photo and text side by side, alternating; facts and buttons. */
import { image, shown, text } from '#shared/content';
import { Buttons, Facts, Heading, Photo, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <Rich :html="section.fullDesc" />
    <div class="v-project-rows">
      <article v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" :class="['v-project', { 'v-project-solo': !image(item) }]">
        <Photo :item="item" />
        <div>
          <p v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</p>
          <h3>{{ text(item.title) }}</h3>
          <Rich :html="item.shortDesc || item.fullDesc" />
          <Facts :groups="item.textGroups" />
          <Buttons :groups="item.linkGroups" :site="site" class="small" />
        </div>
      </article>
    </div>
    <Facts :groups="section.textGroups" />
    <Buttons :groups="section.linkGroups" :site="site" class="center" />
  </div>
</template>
