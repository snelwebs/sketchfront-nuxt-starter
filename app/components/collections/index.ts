/**
 * A collection's entries (or a page's own entries) in the collection's design family: its templateLayoutName without
 * the "StyleN" ("blogStyle3" → "blog"). The family's contract (routes/contracts.json "collections") names its list
 * design (BY_TEMPLATE). To give a family a design of your own, add it to BY_FAMILY. Entries.vue draws them.
 */
import type { Component } from 'vue';
import type { Json, SiteView } from '#shared/types';
import { pageHref } from '#shared/content';
import contracts from '../routes/contracts.json';
import Cards from './Cards.vue';
import List from './List.vue';
import Gallery from './Gallery.vue';
import Faq from './Faq.vue';
import People from './People.vue';
import Testimonials from './Testimonials.vue';
import { template } from '../../templates/active';

/** An entry's web address (with the trailing slash). */
export const entryAddress = (site: SiteView, kind: string, entry: Json) => pageHref(site.byId[`${kind}-${entry.id}`] ?? '');

/** The list designs, by the template name the family contracts use. A design takes { entries, site, kind }. */
export const BY_TEMPLATE: Record<string, Component> = { cards: Cards, list: List, gallery: Gallery, faq: Faq, people: People, testimonials: Testimonials };

/** Your own design for a family, e.g. { blog: MyBlog }: used instead of its contract's template. */
export const BY_FAMILY: Record<string, Component> = {};

/** The design family of a collection's templateLayoutName: "blogStyle3" → "blog". */
export function familyOf(design: unknown): string {
  return String(design ?? '').replace(/Style\d+$/i, '').toLowerCase();
}

/** A family's contract (routes/contracts.json "collections"): its template and how entries open. */
export function familyContract(family: string): { template: string; opens: 'page' | 'inline' } {
  const families = (contracts.collections ?? {}) as unknown as Record<string, { template: string; opens: 'page' | 'inline' }>;
  return families[family] ?? families.default!;
}

/**
 * First found: your own design (BY_FAMILY), the selected template package's design for the family (only for families
 * whose entries open on their own page: inline families keep the starter's FAQ and testimonials), the contract's template.
 */
export function chooseEntries(family = ''): Component {
  const packaged = familyContract(family).opens === 'page' ? template.collections?.[family] : undefined;
  return BY_FAMILY[family] ?? packaged ?? BY_TEMPLATE[familyContract(family).template] ?? Cards;
}
