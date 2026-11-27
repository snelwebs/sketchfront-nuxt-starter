<script setup lang="ts">
/** Contact band (FooterStyle4): on the dark brand colour, the subtitle as the headline (else the footer's title), the text and contact details; then pages, legal pages, social links. */
import type { FooterData } from '#shared/footer-data';
import { Rich } from '../parts';
import Links from './Links.vue';
import Social from './Social.vue';
import Contact from './Contact.vue';
defineProps<{ footer: FooterData }>();
</script>

<template>
  <footer class="site-footer v-footer-contact">
    <div class="container">
      <div class="v-footer-contact-top">
        <div>
          <h2 class="v-footer-headline">{{ footer.subtitle || footer.title }}</h2>
          <div v-if="footer.text" class="v-footer-text"><Rich :html="footer.text" /></div>
        </div>
        <ul v-if="footer.email || footer.phone || footer.address" class="v-footer-contact-list"><Contact :footer="footer" as="li" /></ul>
      </div>
      <div class="footer-grid">
        <div><Links :links="footer.pages" /></div>
        <div><Links :links="footer.legal" class="legal" /></div>
        <div><Social :footer="footer" /></div>
      </div>
      <div class="footer-bottom"><p>{{ footer.copyright }}</p></div>
    </div>
  </footer>
</template>
