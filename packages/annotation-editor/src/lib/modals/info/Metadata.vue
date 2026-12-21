<template>
  <CroutonForm
    v-if="show"
    :id="`annotation-selection-modal`"
    :data="data"
    :readonly="true"
    :views="views"
  />
</template>
<script setup lang="ts">
import { computed } from 'vue';

import { type ViewConfig } from '@ghentcdh/crouton-core';
import { CroutonForm } from '@ghentcdh/crouton-vue';

import { MetadataProperties } from './Metadata.properties';

const properties = defineProps(MetadataProperties);

const views = computed(
  (): Record<string, ViewConfig> =>
    (properties.definition?.schemas ?? {}) as Record<string, ViewConfig>,
);
const show = computed(() => {
  const elements = views.value['view']?.['ui']?.['elements'] as
    | unknown[]
    | undefined;
  return (elements?.length ?? 0) > 0;
});
</script>
