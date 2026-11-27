<script setup lang="ts">
/** about_or_contacts/story: text, facts as labelled pairs, items as a list; the photo beside. */
import { computed } from 'vue';
import { image, plain, shown, text } from '#shared/content';
import { Buttons, Heading, PhotoFrame, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

const props = defineProps<{ section: Json; site: SiteView }>();
const pairs = computed(() => Object.values((props.section.textGroups ?? {}) as Record<string, Json>)
  .map((row) => ({ label: text(row?.title), value: text(row?.value) })).filter((row) => row.value));
const items = computed(() => shown(props.section.subMenu));
</script>

<template>
  <div :class="['container v-split', { 'v-split-solo': !image(section) }, 'v-top']">
    <div>
      <Heading :item="section" />
      <Rich :html="section.fullDesc" />
      <dl v-if="pairs.length" class="v-pairs">
        <div v-for="(pair, i) in pairs" :key="i"><dt v-if="pair.label">{{ pair.label }}</dt><dd>{{ pair.value }}</dd></div>
      </dl>
      <ul v-if="items.length" class="v-list">
        <li v-for="(item, i) in items" :key="item.id ?? i">
          <p v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</p>
          <h3>{{ text(item.title) }}</h3>
          <p v-if="plain(item.shortDesc || item.fullDesc)">{{ plain(item.shortDesc || item.fullDesc) }}</p>
          <Buttons :groups="item.linkGroups" :site="site" class="small" />
        </li>
      </ul>
      <Buttons :groups="section.linkGroups" :site="site" />
    </div>
    <PhotoFrame :item="section" />
  </div>
</template>
