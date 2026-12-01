<template>
  <!--
    Zero-height sticky bar: takes no layout space and keeps the button at the
    bottom of the viewport while the text is visible. ltr: always bottom right,
    also for right-to-left text. z-20: above text, annotations and zoom toolbar.
    Menu opens upward via bottom-full (dropdown-top isn't in the compiled css).
  -->
  <div
    class="sticky bottom-4 z-20 h-0 pointer-events-none"
    dir="ltr"
  >
    <div
      class="dropdown absolute bottom-0 right-4 pointer-events-auto"
    >
      <div
        tabindex="0"
        role="button"
        aria-label="Add annotation"
        title="Add annotation"
        class="flex size-12 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-md transition hover:bg-gray-50 hover:shadow-lg"
        :class="{ 'pointer-events-none opacity-50': editorState.disableEdits }"
      >
        <!-- Plain plus: crouton's IconEnum.Plus is a circled plus -->
        <svg
          class="size-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </div>
      <ul
        tabindex="0"
        class="dropdown-content menu bg-base-100 rounded-box w-52 p-2 mb-2 shadow-md z-50 bottom-full right-0"
      >
        <li
          v-for="type in rootTypes"
          :key="type.key"
          :class="{ 'menu-disabled': properties.disabled }"
        >
          <a @click="createAnnotation(type.key)">{{ type.label }}</a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import { useEditorState } from '../composables/useEditorState';
import {
  SourceNavbarEmits,
  SourceNavbarProperties,
} from './SourceNavbar.properties';

const properties = defineProps(SourceNavbarProperties);
const emits = defineEmits(SourceNavbarEmits);
const { editorState, allDefinitions } = useEditorState();

const rootTypes = computed(() =>
  (allDefinitions.value ?? [])
    .filter((d) => d.annotation.isRoot)
    .map((d) => ({ key: d.id, label: d.label })),
);

const createAnnotation = (annotationType: string) => {
  if (properties.disabled) return;
  emits('createAnnotation', annotationType);
  // Close the dropdown
  (document.activeElement as HTMLElement)?.blur();
};
</script>
