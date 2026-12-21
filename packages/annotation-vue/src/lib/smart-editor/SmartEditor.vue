<template>
  <Drawer
    class="_h-full"
    :width-left="300"
  >
    <Loading
      :loading="store.loading || !props.loader.definitionsLoaded.value"
    />
    <template v-if="loadError">
      <slot
        name="error"
        :error="loadError"
        :retry="retry"
      >
        <SmartEditorError
          :error="loadError"
          @retry="retry"
        />
      </slot>
    </template>
    <template v-else>
      <slot name="before-editor" />
      <AnnotationEditor
        :readonly="readonly"
        :configuration="definitionsState.configuration"
        :sources="store.sources"
        :annotations="store.filteredAnnotations"
        :annotation-definitions="definitionsState.definitions"
        :text-adapter="textAdapter"
        :annotation-transformer="annotationTransformer"
        :selected-annotation-id="selectedAnnotationId"
        :selected-annotation-action="selectedAnnotationAction"
        :cols="1"
        :modal-view="false"
        :layout="layout"
        @select:annotation="selectAnnotation"
        @delete:annotation="store.reload"
        @update:annotation="store.reload"
        @create:annotation="store.reload"
      />
    </template>
    <template #left-drawer>
      <div
        v-if="!loadError"
        class="gap-2 flex flex-col"
      >
        <AnnotationFilter
          v-model="store.selectedAnnotationTypes"
          :count="store.annotationsGroupedByPurpose"
          v-bind="itemClickBind"
        />

        <slot name="annotation-menu" />
      </div>
    </template>
  </Drawer>
</template>

<script lang="ts" setup>
import { computed, getCurrentInstance, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { AnnotationEditor } from '@ghentcdh/annotation-editor';
import { Drawer, Loading } from '@ghentcdh/crouton-vue';
import type { W3CAnnotation } from '@ghentcdh/w3c-utils';

import { useAnnotationDefinitions } from '../definitions/useAnnotationDefinitions';
import { type AnnotationTypeItem } from '../filter/AnnotationFilter.properties';
import AnnotationFilter from '../filter/AnnotationFilter.vue';
import {
  SmartEditorEmits,
  SmartEditorProperties,
} from './SmartEditor.properties';
import SmartEditorError from './SmartEditorError.vue';
import { type EditorLoadError, toEditorLoadError } from './editorError';
import { provideEditorStore } from './editorStore';

const props = defineProps(SmartEditorProperties);
const emit = defineEmits(SmartEditorEmits);
const hasItemClick =
  !!getCurrentInstance()?.vnode.props?.['onAnnotationtypeClick'];
const itemClickBind = hasItemClick
  ? {
      onAnnotationtypeClick: (item: AnnotationTypeItem) =>
        emit('annotationtype-click', item),
    }
  : {};

const selectedAnnotationId = ref<string | undefined>(undefined);
const selectedAnnotationAction = ref<string | undefined>(undefined);

const route = useRoute();
const router = useRouter();
const store = provideEditorStore(props.loader, props.annotationTransformer);

const definitionsState = useAnnotationDefinitions();

const loadError = computed<EditorLoadError | null>(() => {
  if (store.error) return store.error;

  if (props.loader.definitionsError?.value) {
    return props.loader.definitionsError.value;
  }

  if (definitionsState.error) {
    return toEditorLoadError(definitionsState.error);
  }

  return null;
});

const retry = () => {
  if (props.loader.definitionsError?.value || definitionsState.error) {
    props.loader.reloadDefinitions?.();
  }
  store.reloadAll();
};

onMounted(() => {
  if (!props.watchQueryParams) return;
  const { action, annotationId } = route.query;
  if (annotationId) selectedAnnotationId.value = annotationId as string;
  if (action) selectedAnnotationAction.value = action as string;
});

// The filter starts empty: once the deep-linked annotation has loaded, select
// its type so the editor can find and show it. Only once, so unticking it later sticks.
const stopRevealDeepLink = watch(
  [selectedAnnotationId, () => store.annotations],
  ([annotationId]) => {
    if (annotationId && store.revealAnnotation(annotationId)) {
      stopRevealDeepLink();
    }
  },
);

watch(
  () => props.sourceUris,
  () => {
    store.setSourceUris(props.sourceUris);
  },
  { immediate: true },
);

const selectAnnotation = (annotation: unknown, action: string | null) => {
  if (!props.watchQueryParams) return;
  const query = { ...route.query };
  if (annotation) {
    query['annotationId'] = (annotation as W3CAnnotation).id;
  } else {
    delete query['annotationId'];
  }
  if (action) {
    query['action'] = action;
  } else {
    delete query['action'];
  }
  router.replace({ query });
};
</script>
