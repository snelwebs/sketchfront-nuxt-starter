/**
 * An empty, hidden <span> with data attributes: the markers npm run check:content reads (a section left out and why, a
 * page layout's contract). Not shown, no effect on the page. (The Astro and Next.js starters use <template>, which Vue
 * cannot hydrate.)
 */
import { defineComponent, h } from 'vue';

export default defineComponent({
  name: 'Marker',
  inheritAttrs: false,
  setup(_, { attrs }) {
    return () => h('span', { ...attrs, hidden: true });
  },
});
