<script setup lang="ts">
/** Buttons (linkGroups), in their order: the first is the main one. A class given to it is added to "buttons". */
import { computed } from 'vue';
import type { Json, SiteView } from '#shared/types';
import { href, isExternal, text } from '#shared/content';

const props = defineProps<{ groups: unknown; site: SiteView }>();
const links = computed(() => Object.values((props.groups ?? {}) as Record<string, Json>)
  .map((link) => ({ title: text(link?.linkTitle), url: String(link?.linkUrl ?? '').trim() }))
  .filter((link) => link.title && link.url)
  .map((link) => ({ ...link, target: href(link.url, props.site.prefix) })));
</script>

<template>
  <div v-if="links.length" class="buttons">
    <a v-for="(link, i) in links" :key="i" :class="['btn', i === 0 ? 'btn-primary' : 'btn-secondary']" :href="link.target"
      :rel="isExternal(link.target) ? 'noopener' : undefined">{{ link.title }}</a>
  </div>
</template>
