<script setup lang="ts">
/**
 * The sections, with the page layout's section navigation when its contract has one (left, right, chapters): every
 * shown section with a title, linking to it. Without one (or with fewer than two to list), the sections alone.
 */
import { computed } from 'vue';
import type { Json, SiteView } from '#shared/types';
import { text } from '#shared/content';
import Section from '../sections/Section.vue';
import { chooseSection } from '../sections/registry';

const props = defineProps<{ sections: Json[]; site: SiteView; nav?: 'left' | 'right' | 'chapters'; label: string }>();
const listed = computed(() => (props.nav ? props.sections.filter((section) => text(section.title) && chooseSection(section).show) : []));
</script>

<template>
  <template v-if="listed.length < 2">
    <Section v-for="section in sections" :key="section.id" :section="section" :site="site" />
  </template>
  <div v-else :class="`v-with-nav v-with-nav-${nav}`">
    <aside class="v-section-nav">
      <nav :aria-label="label">
        <ol>
          <li v-for="(section, i) in listed" :key="section.id">
            <a :href="`#section-${section.id}`">
              <span v-if="nav === 'chapters'" class="v-chapter" aria-hidden="true">{{ i + 1 }}</span>
              <span>{{ text(section.title) }}</span>
            </a>
          </li>
        </ol>
      </nav>
    </aside>
    <div class="v-with-nav-main"><Section v-for="section in sections" :key="section.id" :section="section" :site="site" /></div>
  </div>
</template>
