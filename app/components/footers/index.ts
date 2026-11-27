/** The footer designs (sections/variants.json: footerstyleN → footers/<variant>); FooterColumns is the default. */
import type { Component } from 'vue';
import variantMap from '../sections/variants.json';
import FooterColumns from './FooterColumns.vue';
import FooterCentered from './FooterCentered.vue';
import FooterBar from './FooterBar.vue';
import FooterContact from './FooterContact.vue';

/** Your own footers by the website's footer layout name, e.g. { FooterStyle4: MyFooter }. A footer takes { footer }. */
export const BY_FOOTER_LAYOUT: Record<string, Component> = {};

const BY_FOOTER_VARIANT: Record<string, Component> = {
  'footers/centered': FooterCentered,
  'footers/bar': FooterBar,
  'footers/contact': FooterContact,
};

const VARIANTS = (variantMap as { variants: Record<string, string> }).variants;

export function chooseFooter(layout: string): Component {
  return BY_FOOTER_LAYOUT[layout] ?? BY_FOOTER_VARIANT[VARIANTS[layout.toLowerCase()] ?? ''] ?? FooterColumns;
}
