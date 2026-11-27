<script setup lang="ts">
/** Centred (FooterStyle2): name or logo, the footer text, the menu's pages, social links; legal pages and copyright below. */
import type { FooterData } from '#shared/footer-data';
import { Rich } from '../parts';
import Links from './Links.vue';
import Social from './Social.vue';
import Brand from './Brand.vue';
defineProps<{ footer: FooterData }>();
</script>

<template>
  <footer class="site-footer v-footer-centered">
    <div class="container">
      <Brand :footer="footer" :height="40" />
      <div v-if="footer.text" class="v-footer-text"><Rich :html="footer.text" /></div>
      <Links :links="footer.pages" class="v-footer-inline" />
      <Social :footer="footer" class="social" />
      <div class="footer-bottom">
        <Links :links="footer.legal" class="v-footer-inline" />
        <p>{{ footer.copyright }}</p>
      </div>
    </div>
  </footer>
</template>
