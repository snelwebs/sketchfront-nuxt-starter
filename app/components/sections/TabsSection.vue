<script setup lang="ts">
/** Tabs: each item a panel. In the built HTML (before the page's script runs, or without it) every panel is shown, under its title; in the browser they become tabs. */
import { computed, onMounted, ref, useId } from 'vue';
import { shown, text } from '#shared/content';
import { Heading, Photo, Rich } from '../parts';
import type { Json, SiteView } from '#shared/types';

const props = defineProps<{ section: Json; site: SiteView }>();
const items = computed(() => shown(props.section.subMenu));
const id = useId();
const active = ref(0);
const ready = ref(false);
onMounted(() => { ready.value = true; });
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <template v-if="items.length < 2">
      <div v-for="(item, i) in items" :key="item.id ?? i">
        <p v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</p>
        <Rich :html="item.fullDesc || item.shortDesc" />
        <Photo :item="item" class="section-image" />
      </div>
    </template>
    <div v-else class="tabs">
      <div v-if="ready" class="tab-list" role="tablist">
        <button v-for="(item, i) in items" :id="`${id}-tab-${i}`" :key="i" type="button" role="tab" :aria-controls="`${id}-panel-${i}`"
          :aria-selected="active === i" @click="active = i">{{ text(item.title) || i + 1 }}</button>
      </div>
      <div v-for="(item, i) in items" :id="`${id}-panel-${i}`" :key="item.id ?? i" class="tab-panel" :role="ready ? 'tabpanel' : undefined"
        :aria-labelledby="ready ? `${id}-tab-${i}` : undefined" :hidden="ready && active !== i">
        <h3 v-if="!ready && text(item.title)">{{ text(item.title) }}</h3>
        <div>
          <p v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</p>
          <Rich :html="item.fullDesc || item.shortDesc" />
          <Photo :item="item" class="section-image" />
        </div>
      </div>
    </div>
  </div>
</template>
