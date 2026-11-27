<script setup lang="ts">
/** content/aside: heading and lead beside (kept in view), the full text and items on the other side. */
import { shown, text } from '#shared/content';
import { Buttons, Heading, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container v-aside">
    <div class="v-aside-head">
      <Heading :item="section" />
      <Buttons :groups="section.linkGroups" :site="site" />
    </div>
    <div>
      <Rich :html="section.fullDesc" />
      <div v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" class="v-aside-item">
        <h3 v-if="text(item.title)">{{ text(item.title) }}</h3>
        <Rich :html="item.fullDesc || item.shortDesc" />
      </div>
    </div>
  </div>
</template>
