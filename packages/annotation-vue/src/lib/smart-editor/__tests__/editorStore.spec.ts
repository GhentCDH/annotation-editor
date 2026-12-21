import { type App, createApp, defineComponent, h } from 'vue';

import { type BaseAnnotation } from '@ghentcdh/annotated-text';
import { type SourceModel } from '@ghentcdh/annotation-core';
import {
  type AnnotationTransformer,
  type EditorAnnotation,
  editorAnnotationSchema,
} from '@ghentcdh/annotation-ui';

import { provideAnnotationDefinitions } from '../../definitions/useAnnotationDefinitions';
import { type AnnotationEditorLoader } from '../AnnotationEditorLoader';
import { provideEditorStore } from '../editorStore';

const transformer = {
  parse: () => null,
  format: () => ({}) as BaseAnnotation,
} as AnnotationTransformer<BaseAnnotation>;

const source = {
  id: '1',
  uri: 'text:1',
  type: 'text',
  content: {
    offset: 0,
    text: 'Hello world',
  },
} as unknown as SourceModel;

type Store = ReturnType<typeof provideEditorStore<BaseAnnotation>>;

const createHarness = (
  loader: AnnotationEditorLoader<BaseAnnotation>,
  annotationTransformer: AnnotationTransformer<BaseAnnotation> = transformer,
) => {
  let store!: Store;
  const container = document.createElement('div');

  const Child = defineComponent({
    setup() {
      store = provideEditorStore(loader, annotationTransformer);
      return () => h('div');
    },
  });

  const Root = defineComponent({
    setup() {
      provideAnnotationDefinitions({});
      return () => h(Child);
    },
  });

  const app: App = createApp({ render: () => h(Root) });
  app.mount(container);

  return { store, unmount: () => app.unmount() };
};

const createLoader = (overrides: {
  loadSource?: (uri: string) => Promise<SourceModel>;
  loadAnnotations?: (uri: string) => Promise<BaseAnnotation[]>;
}) =>
  ({
    loadSource: async () => source,
    loadAnnotations: async () => [],
    loadResources: async () => [],
    ...overrides,
  }) as unknown as AnnotationEditorLoader<BaseAnnotation>;

describe('editorStore error handling', () => {
  let errorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    errorSpy = vi.spyOn(console, 'error').mockImplementation(vi.fn());
  });

  afterEach(() => {
    errorSpy.mockRestore();
  });

  it('exposes a 404 error when loading the source fails', async () => {
    const loader = createLoader({
      loadSource: async () => {
        throw {
          message: 'Request failed with status code 404',
          response: { status: 404, data: { message: 'Text not found' } },
        };
      },
    });
    const { store, unmount } = createHarness(loader);

    store.setSourceUris(['text:1']);

    await vi.waitFor(() => expect(store.loading).toBe(false));

    expect(store.error).toMatchObject({
      status: 404,
      isNotFound: true,
      message: 'Text not found',
    });
    unmount();
  });

  it('clears the error after a successful retry', async () => {
    const loadSource = vi
      .fn()
      .mockRejectedValueOnce({ response: { status: 404 } })
      .mockResolvedValue(source);
    const loader = createLoader({ loadSource });
    const { store, unmount } = createHarness(loader);

    store.setSourceUris(['text:1']);
    await vi.waitFor(() => expect(store.error).not.toBeNull());

    store.reloadAll();
    await vi.waitFor(() => expect(store.loading).toBe(false));

    expect(store.error).toBeNull();
    expect(store.sources).toHaveLength(1);
    unmount();
  });

  it('ignores an error from a stale request', async () => {
    let rejectFirst!: (reason: unknown) => void;
    const firstRequest = new Promise<SourceModel>((_resolve, reject) => {
      rejectFirst = reject;
    });
    const loadSource = vi
      .fn()
      .mockReturnValueOnce(firstRequest)
      .mockResolvedValue(source);
    const loader = createLoader({ loadSource });
    const { store, unmount } = createHarness(loader);

    store.setSourceUris(['text:1']);
    store.setSourceUris(['text:2']);

    rejectFirst({ response: { status: 404 } });

    await vi.waitFor(() => expect(store.loading).toBe(false));

    expect(store.error).toBeNull();
    unmount();
  });
});

describe('editorStore annotation type filter', () => {
  const annotation = (id: number, definitionUri: string) =>
    ({ id, definitionUri }) as unknown as BaseAnnotation;

  const passThrough = {
    parse: (a: BaseAnnotation) =>
      editorAnnotationSchema.parse({
        ...a,
        metadata: {},
        selectors: [{ uri: 'text:1', start: 0, end: 1 }],
      }),
    format: () => ({}) as BaseAnnotation,
  } as unknown as AnnotationTransformer<BaseAnnotation>;

  const loadedStore = async () => {
    const loader = createLoader({
      loadAnnotations: async () => [
        annotation(1, 'orthography'),
        annotation(2, 'typography'),
        annotation(3, 'typography'),
      ],
    });
    const harness = createHarness(loader, passThrough);
    harness.store.setSourceUris(['text:1']);
    await vi.waitFor(() => expect(harness.store.annotations).toHaveLength(3));
    return harness;
  };

  const ids = (annotations: EditorAnnotation[]) =>
    annotations.map((a) => a.id).sort();

  it.each`
    selected                           | expected
    ${[]}                              | ${[]}
    ${['typography']}                  | ${[2, 3]}
    ${['orthography', 'typography']}   | ${[1, 2, 3]}
  `('shows $expected for selected types $selected', async ({ selected, expected }) => {
    const { store, unmount } = await loadedStore();

    store.selectedAnnotationTypes = selected;

    expect(ids(store.filteredAnnotations)).toEqual(expected);
    unmount();
  });

  it('starts with no types selected and no annotations shown', async () => {
    const { store, unmount } = await loadedStore();

    expect(store.selectedAnnotationTypes).toEqual([]);
    expect(store.filteredAnnotations).toEqual([]);
    unmount();
  });

  it.each`
    id     | selectedBefore     | selectedAfter                     | revealed
    ${'2'} | ${[]}              | ${['typography']}                 | ${true}
    ${'1'} | ${['typography']}  | ${['typography', 'orthography']}  | ${true}
    ${'3'} | ${['typography']}  | ${['typography']}                 | ${true}
    ${'9'} | ${[]}              | ${[]}                             | ${false}
  `(
    'revealAnnotation($id) selects its type: $selectedBefore → $selectedAfter',
    async ({ id, selectedBefore, selectedAfter, revealed }) => {
      const { store, unmount } = await loadedStore();
      store.selectedAnnotationTypes = selectedBefore;

      expect(store.revealAnnotation(id)).toBe(revealed);

      expect(store.selectedAnnotationTypes).toEqual(selectedAfter);
      unmount();
    },
  );
});
