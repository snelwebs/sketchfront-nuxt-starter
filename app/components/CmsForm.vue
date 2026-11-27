<script setup lang="ts">
/**
 * A published form of the website (settings/form/<group>): its fields, sent to the Websites API (forms/submit) from the
 * browser with the website's address, so the message arrives in its Sketchfront admin panel. No key: forms are public,
 * protected against spam by the CMS (a hidden honeypot field here).
 */
import { computed, ref } from 'vue';
import type { FormTarget, Json } from '#shared/types';

type Field = {
  name: string;
  type?: string;
  label?: string;
  placeholder?: string;
  helpText?: string;
  defaultValue?: string;
  width?: string;
  options?: { value: string; label: string }[];
  validation?: { required?: boolean; maxLength?: number };
};

const props = defineProps<{ form: Json; target: FormTarget }>();
const errors = ref<Record<string, string>>({});
const error = ref('');
const busy = ref(false);
const done = ref('');
const uid = computed(() => String(props.form.form?.uid ?? ''));
const fields = computed(() => (props.form.fields ?? []) as Field[]);
const messages = computed(() => (props.form.settings?.messages ?? {}) as Json);
const failed = computed(() => messages.value.formError || 'Sorry, your message could not be sent. Please try again later.');
const required = computed(() => messages.value.fieldDefaults?.required || 'This field is required.');

async function submit(event: Event) {
  const element = event.currentTarget as HTMLFormElement;
  const values: Record<string, string | boolean> = {};
  const missing: Record<string, string> = {};
  for (const field of fields.value) {
    const input = element.elements.namedItem(field.name) as HTMLInputElement | null;
    if (!input) continue;
    const value = field.type === 'consent' ? input.checked : input.value.trim();
    values[field.name] = value;
    if (field.validation?.required && (value === '' || value === false)) missing[field.name] = required.value;
  }
  errors.value = missing;
  error.value = '';
  if (Object.keys(missing).length) return;
  busy.value = true;
  try {
    const response = await fetch(`${props.target.api}/forms/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Auth-API-Website-Id': props.target.website, 'X-Content-Locale': props.form.form?.locale || props.target.locale },
      body: JSON.stringify({
        uid: uid.value,
        revision: Number(props.form.form?.revision) || 0,
        values,
        honeypot: (element.elements.namedItem('__website') as HTMLInputElement | null)?.value || '',
        sourceUrl: location.href,
      }),
    });
    const body = await response.json().catch(() => null);
    if (response.ok && body?.data) {
      if (body.data.result === 'redirect' && typeof body.data.redirectUrl === 'string') {
        location.assign(body.data.redirectUrl);
        return;
      }
      done.value = body.data.message || 'Thank you!';
      return;
    }
    errors.value = body?.error?.fieldErrors || {};
    error.value = body?.error?.error || failed.value;
  } catch {
    error.value = failed.value;
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <p v-if="done" class="form-done" role="status">{{ done }}</p>
  <form v-else class="cms-form" novalidate @submit.prevent="submit">
    <div class="hp" aria-hidden="true">
      <label>Leave this field empty <input type="text" name="__website" tabindex="-1" autocomplete="off"></label>
    </div>
    <div class="form-grid">
      <div v-for="field in fields" :key="field.name" :class="['field', { half: field.width === 'half' }]">
        <label v-if="field.type === 'consent'" class="check">
          <input :id="`f-${uid}-${field.name}`" type="checkbox" :name="field.name" :required="!!field.validation?.required" :aria-invalid="errors[field.name] ? true : undefined">
          <span>{{ `${field.label ?? field.name}${field.validation?.required ? ' *' : ''}` }}</span>
        </label>
        <template v-else>
          <label :for="`f-${uid}-${field.name}`">{{ `${field.label ?? field.name}${field.validation?.required ? ' *' : ''}` }}</label>
          <textarea v-if="field.type === 'textarea' || field.type === 'richtext'" :id="`f-${uid}-${field.name}`" :name="field.name" rows="5"
            :required="!!field.validation?.required" :maxlength="field.validation?.maxLength" :placeholder="field.placeholder" :aria-invalid="errors[field.name] ? true : undefined" />
          <select v-else-if="field.type === 'select'" :id="`f-${uid}-${field.name}`" :name="field.name" :required="!!field.validation?.required" :aria-invalid="errors[field.name] ? true : undefined">
            <option value="" selected>—</option>
            <option v-for="option in field.options ?? []" :key="option.value" :value="option.value">{{ option.label }}</option>
          </select>
          <input v-else :id="`f-${uid}-${field.name}`" :name="field.name" :type="field.type === 'email' || field.type === 'number' ? field.type : 'text'"
            :required="!!field.validation?.required" :maxlength="field.validation?.maxLength" :placeholder="field.placeholder" :value="field.defaultValue"
            :aria-invalid="errors[field.name] ? true : undefined">
          <small v-if="field.helpText" class="help">{{ field.helpText }}</small>
        </template>
        <small v-if="errors[field.name]" class="field-error" role="alert">{{ errors[field.name] }}</small>
      </div>
    </div>
    <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    <button class="btn btn-primary" type="submit" :disabled="busy">{{ form.settings?.submitLabel || 'Send' }}</button>
  </form>
</template>
