<script setup lang="ts">
/** Numbered steps. */
import { plain, shown, text } from '#shared/content';
import { Buttons, Heading } from '../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <ol class="steps">
      <li v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i">
        <p v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</p>
        <h3>{{ text(item.title) }}</h3>
        <p v-if="plain(item.shortDesc)">{{ plain(item.shortDesc) }}</p>
      </li>
    </ol>
    <Buttons :groups="section.linkGroups" :site="site" class="center" />
  </div>
</template>
