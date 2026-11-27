<script setup lang="ts">
/** An item of a section as a card: photo, eyebrow, title, text, facts, its buttons. */
import type { Json, SiteView } from '#shared/types';
import { plain, text } from '#shared/content';
import Photo from './Photo.vue';
import Facts from './Facts.vue';
import Buttons from './Buttons.vue';

defineProps<{ item: Json; site: SiteView }>();
</script>

<template>
  <div class="card">
    <Photo :item="item" />
    <div class="card-body">
      <p v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</p>
      <h3 v-if="text(item.title)">{{ text(item.title) }}</h3>
      <p v-if="plain(item.shortDesc)">{{ plain(item.shortDesc) }}</p>
      <Facts :groups="item.textGroups" />
      <Buttons :groups="item.linkGroups" :site="site" class="small" />
    </div>
  </div>
</template>
