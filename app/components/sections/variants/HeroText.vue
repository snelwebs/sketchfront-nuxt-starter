<script setup lang="ts">
/** The hero's text block (the split and cards headers). */
import { Buttons, Facts, Heading, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div>
    <Heading :item="section" :level="1" />
    <Rich :html="section.fullDesc" />
    <Buttons :groups="section.linkGroups" :site="site" />
    <Facts :groups="section.textGroups" />
  </div>
</template>
