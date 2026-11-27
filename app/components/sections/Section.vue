<script setup lang="ts">
/**
 * One section of a page, drawn by the component chooseSection() picks (registry.ts), followed by Extras; left out,
 * with a <template> marker giving the reason, when its contract requires content it does not have. Wrapped in
 * <section class="section section-<type> layout-<LayoutName>">.
 */
import { computed } from 'vue';
import type { Json, SiteView } from '#shared/types';
import { chooseSection } from './registry';
import Extras from './Extras.vue';
import Marker from '../Marker';

const props = defineProps<{ section: Json; site: SiteView }>();
const chosen = computed(() => chooseSection(props.section));
</script>

<template>
  <section v-if="chosen.show" :id="`section-${section.id}`" :class="`section section-${chosen.type} layout-${chosen.layout}`" :data-template="chosen.key">
    <component :is="chosen.component" :section="section" :site="site" />
    <Extras :section="section" :site="site" :shows="chosen.contract.section" />
  </section>
  <Marker v-else :data-hidden-section="String(section.id)" :data-template="chosen.key" :data-reason="`needs ${chosen.contract.requiresAny.join(' or ')}`" />
</template>
