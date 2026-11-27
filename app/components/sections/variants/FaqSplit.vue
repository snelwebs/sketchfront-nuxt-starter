<script setup lang="ts">
/** faq/split: heading, text, facts, buttons and photo beside the questions. */
import { shown, text } from '#shared/content';
import { Buttons, Facts, Heading, PhotoFrame, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container v-split v-top">
    <div>
      <Heading :item="section" />
      <Rich :html="section.fullDesc" />
      <Facts :groups="section.textGroups" />
      <Buttons :groups="section.linkGroups" :site="site" />
      <PhotoFrame :item="section" />
    </div>
    <div class="accordion">
      <details v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i">
        <summary>{{ text(item.title) }}</summary>
        <p v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</p>
        <Rich :html="item.fullDesc || item.shortDesc" />
      </details>
    </div>
  </div>
</template>
