<script setup lang="ts">
/** Logos (items with a photo and no title), figures (items with a title, e.g. "500+", and a label), and the section's own figures in its text lists (facts: value and label). */
import { computed } from 'vue';
import { image, plain, shown, text } from '#shared/content';
import { Heading } from '../parts';
import type { Json, SiteView } from '#shared/types';

const props = defineProps<{ section: Json; site: SiteView }>();
const facts = computed(() => Object.values((props.section.textGroups ?? {}) as Record<string, Json>).filter((row) => text(row?.value)));
const items = computed(() => shown(props.section.subMenu).map((item) => ({ title: text(item.title), photo: image(item), label: plain(item.subTitle || item.shortDesc) })));
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <div class="stats">
      <div v-for="(row, i) in facts" :key="`fact-${i}`" class="stat">
        <strong>{{ text(row.value) }}</strong>
        <span v-if="text(row.title)">{{ text(row.title) }}</span>
      </div>
      <template v-for="(item, i) in items" :key="i">
        <img v-if="item.photo && !item.title" class="logo" :src="item.photo" alt="" loading="lazy">
        <div v-else class="stat">
          <strong>{{ item.title }}</strong>
          <span v-if="item.label">{{ item.label }}</span>
        </div>
      </template>
    </div>
  </div>
</template>
