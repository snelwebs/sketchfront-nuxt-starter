<script setup lang="ts">
/** form/centered: the form under the heading and text; contact details below. */
import SectionForm from '../SectionForm.vue';
import { Facts, Heading, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container narrow">
    <Heading :item="section" center />
    <Rich :html="section.fullDesc" />
    <SectionForm :section="section" :site="site" />
    <Facts :groups="section.textGroups" />
  </div>
</template>
