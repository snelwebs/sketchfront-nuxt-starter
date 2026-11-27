import type { InjectionKey } from 'vue';
import type { FormTarget, Json } from '#shared/types';

/** The page's published forms (by formGroup) and where they send, provided by the page for SectionForm. */
export const FORMS_KEY: InjectionKey<{ forms: Record<string, Json>; target: FormTarget | null }> = Symbol('forms');
