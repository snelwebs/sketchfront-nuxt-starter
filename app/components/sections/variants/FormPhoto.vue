<script setup lang="ts">
/** form/photo: heading, text, contact details and photo beside the form. */
import SectionForm from '../SectionForm.vue';
import { Facts, Heading, PhotoFrame, Rich } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container v-split v-top">
    <div>
      <Heading :item="section" />
      <Rich :html="section.fullDesc" />
      <Facts :groups="section.textGroups" />
      <PhotoFrame :item="section" />
    </div>
    <div><SectionForm :section="section" :site="site" /></div>
  </div>
</template>
