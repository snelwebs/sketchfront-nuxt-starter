<script setup lang="ts">
/** faq/columns: questions with their answers in a grid. */
import { shown, text } from '#shared/content';
import { Buttons, Heading, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <div class="grid v-faq-grid">
      <div v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" class="v-faq-card">
        <p v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</p>
        <h3>{{ text(item.title) }}</h3>
        <Rich :html="item.fullDesc || item.shortDesc" />
      </div>
    </div>
    <Buttons :groups="section.linkGroups" :site="site" class="center" />
  </div>
</template>
