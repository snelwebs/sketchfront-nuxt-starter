<script setup lang="ts">
/** teams: the section photo, then a card per person: portrait, name, role, a few words, facts, buttons. */
import { Buttons, Facts, Heading, Photo, plain, shown, text, type Json, type SiteView } from '@sketchfront/nuxt';
defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <Photo :item="section" class="studio-section-photo" />
    <div class="grid v-people">
      <article v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" class="v-person">
        <Photo :item="item" />
        <div class="v-person-body">
          <h3 v-if="text(item.title)">{{ text(item.title) }}</h3>
          <p v-if="text(item.subTitle)" class="v-role">{{ text(item.subTitle) }}</p>
          <p v-if="plain(item.shortDesc || item.fullDesc)">{{ plain(item.shortDesc || item.fullDesc) }}</p>
          <Facts :groups="item.textGroups" />
          <Buttons :groups="item.linkGroups" :site="site" class="small" />
        </div>
      </article>
    </div>
    <Buttons :groups="section.linkGroups" :site="site" class="center" />
  </div>
</template>
