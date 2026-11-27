<script setup lang="ts">
/** A form section: heading and text, the contact details, and the published form (formGroup). */
import SectionForm from './SectionForm.vue';
import { Facts, Heading, Rich } from '../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container split">
    <div>
      <Heading :item="section" />
      <Rich :html="section.fullDesc" />
      <Facts :groups="section.textGroups" />
    </div>
    <div><SectionForm :section="section" :site="site" /></div>
  </div>
</template>
