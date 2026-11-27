<script setup lang="ts">
/** how_does_works/timeline: one step per row with a number badge. */
import Steps from './Steps.vue';
import { Buttons, Heading, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container narrow">
    <Heading :item="section" center />
    <Rich :html="section.fullDesc" />
    <Steps :section="section" :site="site" />
    <Buttons :groups="section.linkGroups" :site="site" class="center" />
  </div>
</template>
