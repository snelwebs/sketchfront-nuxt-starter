<script setup lang="ts">
/** A coloured band with heading, text and buttons. */
import { Buttons, Heading, Rich } from '../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container">
    <div class="cta-band">
      <Heading :item="section" center />
      <Rich :html="section.fullDesc" />
      <Buttons :groups="section.linkGroups" :site="site" class="center" />
    </div>
  </div>
</template>
