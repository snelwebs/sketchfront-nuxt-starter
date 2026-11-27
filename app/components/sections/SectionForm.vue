<script setup lang="ts">
/** The section's published form (formGroup; the page's View carries it), or nothing. */
import { computed, inject } from 'vue';
import type { FormTarget, Json, SiteView } from '#shared/types';
import CmsForm from '../CmsForm.vue';
import { FORMS_KEY } from './forms-key';

const props = defineProps<{ section: Json; site: SiteView }>();
const forms = inject(FORMS_KEY, { forms: {} as Record<string, Json>, target: null as FormTarget | null });
const form = computed(() => forms.forms[String(props.section.formGroup ?? '').replace(/[^A-Za-z0-9._-]+/g, '-')]);
</script>

<template>
  <CmsForm v-if="form && forms.target" :form="form" :target="forms.target" />
</template>
