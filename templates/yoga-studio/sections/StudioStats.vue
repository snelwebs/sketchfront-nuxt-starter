<script setup lang="ts">
/**
 * logo_clouds_stats: the section photo, then the section's own figures (facts: value and label), logos (items with a
 * photo and no title) and figures (items with a title, e.g. "500+", and a label), in the content's order.
 */
import { computed } from 'vue';
import { Heading, Photo, image, plain, shown, text, type Json, type SiteView } from '@sketchfront/nuxt';
const props = defineProps<{ section: Json; site: SiteView }>();
const facts = computed(() => Object.values((props.section.textGroups ?? {}) as Record<string, Json>).filter((row) => text(row?.value)));
const items = computed(() => shown(props.section.subMenu).map((item) => ({ title: text(item.title), photo: image(item), label: plain(item.subTitle || item.shortDesc) })));
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <Photo :item="section" class="studio-section-photo" />
    <div class="stats">
      <div v-for="(row, i) in facts" :key="`fact-${i}`" class="stat">
        <strong>{{ text(row.value) }}</strong>
        <span v-if="text(row.title)">{{ text(row.title) }}</span>
      </div>
      <template v-for="(item, i) in items" :key="`item-${i}`">
        <img v-if="item.photo && !item.title" class="logo" :src="item.photo" alt="" loading="lazy">
        <div v-else class="stat">
          <strong>{{ item.title }}</strong>
          <span v-if="item.label">{{ item.label }}</span>
        </div>
      </template>
    </div>
  </div>
</template>
