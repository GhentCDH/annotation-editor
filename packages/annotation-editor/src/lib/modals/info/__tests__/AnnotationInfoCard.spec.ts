import { mount } from '@vue/test-utils';
import { defineComponent, h } from 'vue';

import { EditorPosition, type SourceModel } from '@ghentcdh/annotation-core';
import {
  type EditorAnnotation,
  editorAnnotationSchema,
} from '@ghentcdh/annotation-ui';

import AnnotationInfoCard from '../AnnotationInfoCard.vue';

const definitions: Record<string, { label: string }> = {
  orthography: { label: 'Orthography annotation' },
  typography: { label: 'Typography annotation' },
};

vi.mock('../../../composables/useEditorState', () => ({
  useEditorState: () => ({
    config: { position: EditorPosition.Right },
    editorState: { readonly: true, disableEdits: false, info: null },
    sendAnnotationEvent: vi.fn(),
    getDefinition: (uri: string) => definitions[uri],
  }),
}));

// Like crouton's CroutonForm: schema and data are read once at setup, so a
// reused instance keeps rendering whatever it was mounted with.
vi.mock('../Metadata.vue', () => ({
  default: defineComponent({
    props: { data: Object, definition: Object },
    setup: (props) => {
      const label = (props.definition as { label: string }).label;
      const id = (props.data as { id: number }).id;
      return () => h('div', { 'data-testid': 'metadata' }, `${label}:${id}`);
    },
  }),
}));

const source = {
  id: 'source-1',
  uri: 'source-uri',
  type: 'text',
  content: { text: 'Hello world', textDirection: 'ltr', offset: 0 },
} as unknown as SourceModel;

const annotation = (id: number, definitionUri: string): EditorAnnotation =>
  editorAnnotationSchema.parse({
    id,
    metadata: { id },
    selectors: [{ uri: 'source-uri', start: 0, end: 5 }],
    links: [],
    definitionUri,
  });

const mountCard = (initial: EditorAnnotation) =>
  mount(AnnotationInfoCard, {
    props: { annotation: initial, source, position: { x: 0, y: 0 } },
    global: { stubs: { LinksDetail: true, Navbar: true } },
  });

describe('AnnotationInfoCard', () => {
  it.each`
    from                          | to                            | expected
    ${[152969, 'orthography']}    | ${[708641, 'typography']}     | ${'Typography annotation:708641'}
    ${[708641, 'typography']}     | ${[708642, 'typography']}     | ${'Typography annotation:708642'}
  `(
    'shows the metadata of the newly selected annotation ($expected)',
    async ({ from, to, expected }) => {
      const wrapper = mountCard(annotation(from[0], from[1]));

      await wrapper.setProps({ annotation: annotation(to[0], to[1]) });

      expect(wrapper.get('[data-testid="metadata"]').text()).toBe(expected);
    },
  );
});
