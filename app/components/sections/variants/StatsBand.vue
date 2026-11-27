<script setup lang="ts">
/** logo_clouds_stats/band: the figures (facts, and items with a title) in a coloured band; logos below. */
import { computed } from 'vue';
import { image, plain, shown, text } from '#shared/content';
import { Buttons, Heading } from '../../parts';
import type { Json, SiteView } from '#shared/types';

const props = defineProps<{ section: Json; site: SiteView }>();
const band = computed(() => {
  const figures: { value: string; label: string; photo?: string }[] = Object.values((props.section.textGroups ?? {}) as Record<string, Json>)
    .map((row) => ({ value: text(row?.value), label: text(row?.title) })).filter((f) => f.value);
  const logos: string[] = [];
  for (const item of shown(props.section.subMenu)) {
    const title = text(item.title);
    const photo = image(item);
    if (photo && !title) logos.push(photo);
    else figures.push({ value: title, label: plain(item.subTitle || item.shortDesc), photo });
  }
  return { figures, logos };
});
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <div v-if="band.figures.length" class="v-stat-band">
      <div v-for="(f, i) in band.figures" :key="i" :class="['stat', { 'v-stat-words': f.value.length > 14 }]">
        <img v-if="f.photo" class="logo" :src="f.photo" alt="" loading="lazy">
        <strong>{{ f.value }}</strong>
        <span v-if="f.label">{{ f.label }}</span>
      </div>
    </div>
    <div v-if="band.logos.length" class="stats v-logos"><img v-for="(src, i) in band.logos" :key="i" class="logo" :src="src" alt="" loading="lazy"></div>
    <Buttons :groups="section.linkGroups" :site="site" class="center" />
  </div>
</template>
