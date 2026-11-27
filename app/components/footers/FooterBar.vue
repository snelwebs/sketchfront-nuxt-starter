<script setup lang="ts">
/** A bar without the footer text (FooterStyle3, FooterStyle6): name or logo and the menu's pages; copyright, legal pages, social links. */
import type { FooterData } from '#shared/footer-data';
import Links from './Links.vue';
import Social from './Social.vue';
import Brand from './Brand.vue';
defineProps<{ footer: FooterData }>();
</script>

<template>
  <footer class="site-footer v-footer-bar">
    <div class="container">
      <div v-if="footer.pages.length" class="v-footer-row">
        <Brand :footer="footer" :height="36" />
        <Links :links="footer.pages" class="v-footer-inline" />
      </div>
      <div class="v-footer-row footer-bottom">
        <p>{{ footer.copyright }}</p>
        <Links :links="footer.legal" class="v-footer-inline" />
        <Social :footer="footer" class="social" />
      </div>
    </div>
  </footer>
</template>
