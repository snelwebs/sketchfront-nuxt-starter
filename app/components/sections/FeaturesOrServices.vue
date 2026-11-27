<script setup lang="ts">
/** A grid of cards: features, services. */
import { shown } from '#shared/content';
import { Buttons, Card, Heading, Rich } from '../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <Rich :html="section.fullDesc" />
    <div class="grid cards">
      <Card v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" :item="item" :site="site" />
    </div>
    <Buttons :groups="section.linkGroups" :site="site" class="center" />
  </div>
</template>
