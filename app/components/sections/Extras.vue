<script setup lang="ts">
/**
 * The section's content its component does not show (its contract in contracts.json), below the component, in the
 * theme's style: subtitle, description, details, facts, links, items. So nothing the owner wrote goes missing,
 * whatever component a design uses. Photos are not repeated here.
 */
import { computed } from 'vue';
import type { Json, SiteView } from '#shared/types';
import { has, plain, shown, text } from '#shared/content';
import { Buttons, Card, Facts, Rich } from '../parts';

const props = defineProps<{ section: Json; site: SiteView; shows: string[] }>();
const fields = computed(() => ['subtitle', 'description', 'details', 'facts', 'items', 'links']
  .filter((field) => !props.shows.includes(field) && has(props.section, field)));
</script>

<template>
  <div v-if="fields.length" class="container section-extras">
    <p v-if="fields.includes('subtitle')" class="eyebrow">{{ text(section.subTitle) }}</p>
    <p v-if="fields.includes('description')" class="lead">{{ plain(section.shortDesc) }}</p>
    <Rich v-if="fields.includes('details')" :html="section.fullDesc" />
    <Facts v-if="fields.includes('facts')" :groups="section.textGroups" />
    <div v-if="fields.includes('items')" class="grid cards">
      <Card v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" :item="item" :site="site" />
    </div>
    <Buttons v-if="fields.includes('links')" :groups="section.linkGroups" :site="site" />
  </div>
</template>
