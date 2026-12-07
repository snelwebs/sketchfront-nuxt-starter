/**
 * Which component draws a section. First found: BY_LAYOUT[layoutName] (a design of your own for one of the website's
 * layouts, e.g. "FeaturesStyle20"), the selected template package's component (by layout name, mapped variant or
 * section type: app/templates/active.ts; its contracts in its section-contracts.json), the layout's design variant
 * (variants.json → BY_VARIANT), BY_TYPE[subsectionType], Generic.
 *
 * Every component has a contract in contracts.json (same key): what it shows. The section is left out when the
 * contract requires content it does not have (requiresAny), as Sketchfront's own website does; Section.vue then writes
 * a <template> marker with the reason (for npm run check:content). Otherwise the component is followed by Extras: the
 * content it does not show. docs/TEMPLATE_GUIDE.md.
 */
import type { Component } from 'vue';
import type { Json } from '#shared/types';
import { has } from '#shared/content';
import AboutOrContacts from './AboutOrContacts.vue';
import Content from './Content.vue';
import Cta from './Cta.vue';
import Faq from './Faq.vue';
import FeaturesOrServices from './FeaturesOrServices.vue';
import FormSection from './FormSection.vue';
import Generic from './Generic.vue';
import Headers from './Headers.vue';
import HowItWorks from './HowItWorks.vue';
import LogoCloudsStats from './LogoCloudsStats.vue';
import PortfolioOrProjects from './PortfolioOrProjects.vue';
import TabsSection from './TabsSection.vue';
import Teams from './Teams.vue';
import Testimonials from './Testimonials.vue';
import CtaCard from './variants/CtaCard.vue';
import CtaSplit from './variants/CtaSplit.vue';
import AboutStory from './variants/AboutStory.vue';
import TeamsCards from './variants/TeamsCards.vue';
import StepsTimeline from './variants/StepsTimeline.vue';
import StepsSplit from './variants/StepsSplit.vue';
import FeaturesRows from './variants/FeaturesRows.vue';
import FeaturesIcons from './variants/FeaturesIcons.vue';
import TestimonialsFeatured from './variants/TestimonialsFeatured.vue';
import TestimonialsList from './variants/TestimonialsList.vue';
import HeaderSplit from './variants/HeaderSplit.vue';
import HeaderCentered from './variants/HeaderCentered.vue';
import HeaderCards from './variants/HeaderCards.vue';
import FaqColumns from './variants/FaqColumns.vue';
import FaqSplit from './variants/FaqSplit.vue';
import StatsBand from './variants/StatsBand.vue';
import ProjectRows from './variants/ProjectRows.vue';
import ContentAside from './variants/ContentAside.vue';
import ContentNote from './variants/ContentNote.vue';
import FormCentered from './variants/FormCentered.vue';
import FormPhoto from './variants/FormPhoto.vue';
import variantMap from './variants.json';
import contracts from './contracts.json';
import { template } from '../../templates/active';

export type Contract = { section: string[]; items: string[]; requiresAny: string[] };
const CONTRACTS = contracts as unknown as Record<string, Contract>;

/** A section component takes { section, site }. */
export const BY_TYPE: Record<string, Component> = {
  headers: Headers,
  about_or_contacts: AboutOrContacts,
  cta: Cta,
  content: Content,
  faq: Faq,
  features_or_services: FeaturesOrServices,
  how_does_works: HowItWorks,
  logo_clouds_stats: LogoCloudsStats,
  portfolio_or_projects: PortfolioOrProjects,
  tabs: TabsSection,
  teams: Teams,
  testimonials_or_reviews: Testimonials,
  form: FormSection,
};

/**
 * Design variants: a few designs per type, each of Sketchfront's layouts mapped to the closest one in variants.json
 * (lower-case layout name → "<type>/<variant>", or "default" for the type's own component). Same map and designs as
 * the Hugo, Next.js and Astro starters.
 */
export const BY_VARIANT: Record<string, Component> = {
  'cta/card': CtaCard,
  'cta/split': CtaSplit,
  'about_or_contacts/story': AboutStory,
  'teams/cards': TeamsCards,
  'how_does_works/timeline': StepsTimeline,
  'how_does_works/split': StepsSplit,
  'features_or_services/rows': FeaturesRows,
  'features_or_services/icons': FeaturesIcons,
  'testimonials_or_reviews/featured': TestimonialsFeatured,
  'testimonials_or_reviews/list': TestimonialsList,
  'headers/split': HeaderSplit,
  'headers/centered': HeaderCentered,
  'headers/cards': HeaderCards,
  'faq/columns': FaqColumns,
  'faq/split': FaqSplit,
  'logo_clouds_stats/band': StatsBand,
  'portfolio_or_projects/rows': ProjectRows,
  'content/aside': ContentAside,
  'content/note': ContentNote,
  'form/centered': FormCentered,
  'form/photo': FormPhoto,
};
const VARIANTS = (variantMap as { variants: Record<string, string> }).variants;

/** Your own designs by the website's layout name, e.g. { FeaturesStyle20: MyFeatures }: used before the variants. */
export const BY_LAYOUT: Record<string, Component> = {};

/** Which component draws a section, its contract, and whether the section is shown (also used by the page's section navigation). */
export function chooseSection(section: Json) {
  const type = String(section.subsectionType || 'generic');
  const layout = String(section.layoutName || 'default');
  const variant = VARIANTS[layout.toLowerCase()];
  const packaged = template.sections ?? {};
  const packageKey = BY_LAYOUT[layout] ? undefined : [layout, variant, type].find((candidate) => candidate && packaged[candidate]);
  if (packageKey) {
    const contract = template.sectionContracts![packageKey]!;
    const show = !contract.requiresAny.length || contract.requiresAny.some((field) => has(section, field));
    return { type, layout, key: `${template.id}:${packageKey}`, component: packaged[packageKey]!, contract, show };
  }
  const key = BY_LAYOUT[layout] ? layout : variant && BY_VARIANT[variant] ? variant : BY_TYPE[type] ? type : 'generic';
  const component = BY_LAYOUT[layout] ?? BY_VARIANT[key] ?? BY_TYPE[type] ?? Generic;
  const contract = CONTRACTS[key];
  if (!contract) throw new Error(`No contract for the section component "${key}": add it to app/components/sections/contracts.json (docs/TEMPLATE_GUIDE.md).`);
  const show = !contract.requiresAny.length || contract.requiresAny.some((field) => has(section, field));
  return { type, layout, key, component, contract, show };
}
