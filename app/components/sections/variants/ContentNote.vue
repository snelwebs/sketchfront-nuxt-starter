<script setup lang="ts">
/** content/note: important information in a tinted box; items as short points. */
import { computed } from 'vue';
import { plain, shown, text } from '#shared/content';
import { Buttons, Heading, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

const props = defineProps<{ section: Json; site: SiteView }>();
const items = computed(() => shown(props.section.subMenu));
</script>

<template>
  <div class="container narrow">
    <div class="v-note">
      <Heading :item="section" />
      <Rich :html="section.fullDesc" />
      <ul v-if="items.length" class="v-points">
        <li v-for="(item, i) in items" :key="item.id ?? i">
          <strong v-if="text(item.title)">{{ text(item.title) }}</strong>
          <template v-if="plain(item.shortDesc || item.fullDesc)"> {{ plain(item.shortDesc || item.fullDesc) }}</template>
        </li>
      </ul>
      <Buttons :groups="section.linkGroups" :site="site" />
    </div>
  </div>
</template>
