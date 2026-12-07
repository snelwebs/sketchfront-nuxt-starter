<script setup lang="ts">
/**
 * The header's appearance control (a template package's appearanceControl): Site default, Light or Dark. The choice is
 * remembered in the browser and applied before paint by the script SitePage.vue writes; "Site default" clears it. The
 * first render is the same on the server and in the browser ("site"); the stored choice is read after hydration. The
 * choice is shared state (useState), so SitePage.vue's <html data-background> follows it.
 */
import { onMounted, ref } from 'vue';
import { useState } from '#imports';

const KEY = 'sketchfront-appearance';
const choice = ref<'site' | 'light' | 'dark'>('site');
const appearance = useState<'site' | 'light' | 'dark'>('sketchfront-appearance', () => 'site');

onMounted(() => {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === 'light' || stored === 'dark') choice.value = stored;
  } catch { /* Storage can be disabled. */ }
});

function choose(event: Event) {
  const next = (event.target as HTMLSelectElement).value as 'site' | 'light' | 'dark';
  choice.value = next;
  appearance.value = next;
  const root = document.documentElement;
  root.dataset.background = next === 'site' ? (root.dataset.siteBackground ?? 'light') : next;
  try {
    if (next === 'site') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, next);
  } catch { /* Apply the choice for this page even without storage. */ }
}
</script>

<template>
  <select class="appearance-select" aria-label="Appearance" :value="choice" @change="choose">
    <option value="site">Site default</option>
    <option value="light">Light</option>
    <option value="dark">Dark</option>
  </select>
</template>
