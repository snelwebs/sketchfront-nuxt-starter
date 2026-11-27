<script setup lang="ts">
/** Questions (items) that open to their answer. */
import { shown, text } from '#shared/content';
import { Buttons, Heading, Rich } from '../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container narrow">
    <Heading :item="section" center />
    <div class="accordion">
      <details v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i">
        <summary>{{ text(item.title) }}</summary>
        <p v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</p>
        <Rich :html="item.fullDesc || item.shortDesc" />
      </details>
    </div>
    <Buttons :groups="section.linkGroups" :site="site" class="center" />
  </div>
</template>
