<script setup lang="ts">
/**
 * The footer. Its design follows the website's footer layout (settings.footer.layoutName): your own component for that
 * layout (BY_FOOTER_LAYOUT in footers/index.ts), else its design variant in sections/variants.json (footers/<variant>),
 * else the columns. Every design reads footerData(). Same choice as the other starters.
 */
import { computed } from 'vue';
import type { Json, SiteView } from '#shared/types';
import { footerData } from '#shared/footer-data';
import { chooseFooter } from './footers';

const props = defineProps<{ site: SiteView }>();
const design = computed(() => chooseFooter(String(((props.site.settings.footer ?? {}) as Json).layoutName ?? '')));
const footer = computed(() => footerData(props.site));
</script>

<template>
  <component :is="design" :footer="footer" />
</template>
