<script setup lang="ts">
/** An entry of a collection or of a page: a way back, photo, title, its facts (custom fields), text, buttons. */
import { computed } from 'vue';
import type { Json, SiteView, View } from '#shared/types';
import { pageHref, text } from '#shared/content';
import { Buttons, Facts, Photo, Rich } from '../parts';

const props = defineProps<{ entry: NonNullable<View['entry']>; site: SiteView }>();
const data = computed(() => props.entry.data);
const facts = computed(() => (Array.isArray(data.value.customFields) ? data.value.customFields : [])
  .filter((field: Json) => field && field.value !== null && field.value !== undefined && String(field.value) !== ''));
</script>

<template>
  <article class="section entry">
    <div class="container narrow">
      <p v-if="entry.back && entry.backTitle"><a class="back" :href="pageHref(entry.back)">← {{ entry.backTitle }}</a></p>
      <p v-if="text(data.subTitle)" class="eyebrow">{{ text(data.subTitle) }}</p>
      <h1>{{ text(data.title) }}</h1>
      <Photo :item="data" class="entry-image" :alt="text(data.title)" />
      <dl v-if="facts.length" class="facts">
        <div v-for="(field, i) in facts" :key="field.name ?? i"><dt>{{ text(field.label) }}</dt><dd>{{ Array.isArray(field.value) ? field.value.join(', ') : text(field.value) }}</dd></div>
      </dl>
      <Rich :html="text(data.fullDesc) ? data.fullDesc : data.shortDesc" />
      <Facts :groups="data.textGroups" />
      <Buttons :groups="data.linkGroups" :site="site" />
    </div>
  </article>
</template>
