<script setup lang="ts">
/**
 * features_or_services: an introduction (beside the section photo, or a decorative orbit without one), then one wide
 * row per service, its photo alternating sides.
 */
import { Buttons, Facts, Heading, Photo, Rich, image, shown, text, type Json, type SiteView } from '@sketchfront/nuxt';
defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container studio-services">
    <div :class="['studio-section-intro', { 'studio-section-intro-photo': image(section) }]">
      <div>
        <Heading :item="section" />
        <Rich :html="section.fullDesc" />
        <Facts :groups="section.textGroups" />
        <Buttons :groups="section.linkGroups" :site="site" />
      </div>
      <Photo :item="section" />
      <svg v-if="!image(section)" class="studio-service-orbit" viewBox="0 0 200 140" fill="none" aria-hidden="true" focusable="false">
        <ellipse cx="100" cy="70" rx="93" ry="33" transform="rotate(-27 100 70)" />
        <ellipse cx="100" cy="70" rx="73" ry="26" transform="rotate(-27 100 70)" />
        <ellipse cx="100" cy="70" rx="52" ry="19" transform="rotate(-27 100 70)" />
      </svg>
    </div>
    <div v-if="shown(section.subMenu).length" class="studio-service-list">
      <article v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" :class="['studio-service', { 'studio-service-photo': image(item) }]">
        <Photo :item="item" />
        <div class="studio-service-copy">
          <p v-if="text(item.subTitle)" class="eyebrow">{{ text(item.subTitle) }}</p>
          <h3 v-if="text(item.title)">{{ text(item.title) }}</h3>
          <Rich :html="item.shortDesc" />
          <Rich :html="item.fullDesc" />
          <Facts :groups="item.textGroups" />
          <Buttons :groups="item.linkGroups" :site="site" class="small" />
        </div>
      </article>
    </div>
  </div>
</template>
