<script setup lang="ts">
/** teams/cards: photo, name, role, a few words, their buttons. */
import { plain, shown, text } from '#shared/content';
import { Buttons, Facts, Heading, Photo } from '../../parts';
import type { Json, SiteView } from '#shared/types';

defineProps<{ section: Json; site: SiteView }>();
</script>

<template>
  <div class="container">
    <Heading :item="section" center />
    <div class="grid v-people">
      <article v-for="(item, i) in shown(section.subMenu)" :key="item.id ?? i" class="v-person">
        <Photo :item="item" />
        <div class="v-person-body">
          <h3>{{ text(item.title) }}</h3>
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
