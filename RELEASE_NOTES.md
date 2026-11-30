## 0.1.1-rc.1 (2026-11-30)

### 🚀 Features

- **annotation-editor:** render editor in right drawer ([#65](https://github.com/GhentCDH/annotation-editor/pull/65))
- **annotation-editor:** resizable right sidebar, initial 1/3 width ([#68](https://github.com/GhentCDH/annotation-editor/pull/68))
- **annotation-vue:** show error state in SmartAnnotationEditor on backend failures ([#54](https://github.com/GhentCDH/annotation-editor/pull/54))
- **annotation-vue:** align status page layout with crouton ([#59](https://github.com/GhentCDH/annotation-editor/pull/59))

### 🩹 Fixes

- **annotation-editor:** unwrap reactive inputs before cloning metadata ([#66](https://github.com/GhentCDH/annotation-editor/pull/66))
- **annotation-editor:** keep drawer form buttons visible, scroll fields ([#70](https://github.com/GhentCDH/annotation-editor/pull/70))
- **build:** externalize crouton-core in core and editor bundles ([#69](https://github.com/GhentCDH/annotation-editor/pull/69))

### 🏡 Refactor

- drop duplication and unused deps ([#61](https://github.com/GhentCDH/annotation-editor/pull/61))
- consistent naming and component conventions ([#63](https://github.com/GhentCDH/annotation-editor/pull/63))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.1.1-rc.0 (2026-11-19)

### 🩹 Fixes

- restore fixes reverted by #51 squash; full strict in annotation-ui ([#53](https://github.com/GhentCDH/annotation-editor/pull/53), [#51](https://github.com/GhentCDH/annotation-editor/issues/51))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-rc.1 (2026-11-17)

This was a version bump only, there were no code changes.

## 0.1.0-rc.0 (2026-11-17)

### 🩹 Fixes

- ⚠️  use resource name as annotation id (crouton 0.1.0) ([e6efdb52](https://github.com/GhentCDH/annotation-editor/commit/e6efdb52))
- declare every package the published bundles import ([59189b8b](https://github.com/GhentCDH/annotation-editor/commit/59189b8b))
- **annotation-api:** replace removed registry findById with getAll lookup ([3aaf9609](https://github.com/GhentCDH/annotation-editor/commit/3aaf9609))
- **annotation-editor:** cast resource response to EditorAnnotation ([4f7706f9](https://github.com/GhentCDH/annotation-editor/commit/4f7706f9))
- **annotation-editor:** respect adapter startOffset in select-all ([7bf9be91](https://github.com/GhentCDH/annotation-editor/commit/7bf9be91))

### 🏡 Chore / refactor

- update to crouton 0.1.0 ([05d4372e](https://github.com/GhentCDH/annotation-editor/commit/05d4372e))
- ⚠️  **annotation-vue:** replace TransformAnnotationAdapter class with AnnotationTransformer functions ([0d5533d5](https://github.com/GhentCDH/annotation-editor/commit/0d5533d5))
- ⚠️  freeze public API types for release candidate ([27018d91](https://github.com/GhentCDH/annotation-editor/commit/27018d91))
- ⚠️  run annotation-vue lint/tests in CI, add smoke specs, remove `configureApi` ([c28904b9](https://github.com/GhentCDH/annotation-editor/commit/c28904b9))
- align repo governance with crouton: rulesets, CODEOWNERS, prereleases publish under `rc` / `alpha` dist-tags ([ac49c2fb](https://github.com/GhentCDH/annotation-editor/commit/ac49c2fb))

### ⚠️  Breaking Changes

- use resource name as annotation id (crouton 0.1.0)  ([e6efdb52](https://github.com/GhentCDH/annotation-editor/commit/e6efdb52))
  annotation resource configs must use `name` as the id and
  `title` as the label: { "id": "animals", "name": "Animals" } becomes
  { "name": "animals", "title": "Animals" }. Remove `id` from column entries
  and run `crouton migrate resources`. AnnotationResource.id is still set at
  runtime and always equals name.
- annotation transformer is a plain object  ([0d5533d5](https://github.com/GhentCDH/annotation-editor/commit/0d5533d5))
  `TransformAnnotationAdapter` and `W3cTransformAnnotationAdapter` are removed. Pass an
  `AnnotationTransformer<T>` object (`{ parse, format, transformMetadata?, defaultParams? }`),
  use `w3cAnnotationTransformer` for W3C annotations, and `parseAnnotations(transformer, raw)`
  instead of `transformer.createLinks(raw.map(transformer.parse))`.
- public API cleanup  ([27018d91](https://github.com/GhentCDH/annotation-editor/commit/27018d91))
  `annotationColumnDefinition` (annotation-core) and the unused `create:annotation:events` emit
  are removed.
- `configureApi` and the `api` option of `provideAnnotationDefinitions` are removed (both were no-ops)  ([c28904b9](https://github.com/GhentCDH/annotation-editor/commit/c28904b9))
- packaging: `vue-router` and `zod` are required peers of `@ghentcdh/annotation-vue`; `zod` and
  `@nestjs/swagger` are peers of `@ghentcdh/annotation-api`  ([59189b8b](https://github.com/GhentCDH/annotation-editor/commit/59189b8b))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.30 (2026-11-12)

### 🩹 Fixes

- **annotation-vue:** emit declarations for type-only modules of bundled packages ([e30a2feb](https://github.com/GhentCDH/annotation-editor/commit/e30a2feb))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.29 (2026-11-10)

### 🩹 Fixes

- type annotation modal show/close per key and pass real annotations ([fa8aba06](https://github.com/GhentCDH/annotation-editor/commit/fa8aba06))
- pass a parsed draft annotation when creating from the navbar ([22a32f27](https://github.com/GhentCDH/annotation-editor/commit/22a32f27))
- **annotation-core:** make annotated-text a peer dependency ([78debdf3](https://github.com/GhentCDH/annotation-editor/commit/78debdf3))
- **annotation-vue:** make annotated-text a peer dependency ([07681a44](https://github.com/GhentCDH/annotation-editor/commit/07681a44))
- **annotation-vue:** ship declarations for bundled private packages and .vue files ([0721d1be](https://github.com/GhentCDH/annotation-editor/commit/0721d1be))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.28 (2026-11-10)

### 🚀 Features

- use zoom functionality ([d33d62ae](https://github.com/GhentCDH/annotation-editor/commit/d33d62ae))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.27 (2026-11-09)

### 🚀 Features

- add slot before the editor ([c5f5da3a](https://github.com/GhentCDH/annotation-editor/commit/c5f5da3a))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.26 (2026-10-21)

### 🚀 Features

- migrate from @ghentcdh/ui to @ghentcdh/crouton-vue and add loadFromConfigs support ([bbb314d7](https://github.com/GhentCDH/annotation-editor/commit/bbb314d7))
- migrate to latest versions ([871c62d7](https://github.com/GhentCDH/annotation-editor/commit/871c62d7))
- migrate to latest versions ([28a5b52f](https://github.com/GhentCDH/annotation-editor/commit/28a5b52f))
- migrate to latest crouton ([61b16bb0](https://github.com/GhentCDH/annotation-editor/commit/61b16bb0))
- migrate from @ghentcdh/ui to @ghentcdh/crouton-vue and add loadFromConfigs support ([4aba3e44](https://github.com/GhentCDH/annotation-editor/commit/4aba3e44))
- annotation-card resize position ([ebf13fc3](https://github.com/GhentCDH/annotation-editor/commit/ebf13fc3))
- **annotation-vue:** forward item-click from SmartEditor through AnnotationFilter ([f8a0fff2](https://github.com/GhentCDH/annotation-editor/commit/f8a0fff2))
- **annotation-vue:** self-contained AnnotationFilter with item-click support ([fc9c0e2f](https://github.com/GhentCDH/annotation-editor/commit/fc9c0e2f))
- **annotation-vue:** rename item-click to annotationtype-click; fix card right-edge overflow ([45ce4086](https://github.com/GhentCDH/annotation-editor/commit/45ce4086))

### 🩹 Fixes

- make it nicer ([61cc180f](https://github.com/GhentCDH/annotation-editor/commit/61cc180f))
- make it nicer ([ee97d699](https://github.com/GhentCDH/annotation-editor/commit/ee97d699))
- **annotation-vue:** add @heroicons/vue dependency for filter button icon ([8ee755f3](https://github.com/GhentCDH/annotation-editor/commit/8ee755f3))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.25 (2026-10-05)

### 🚀 Features

- add parent selector ([2a42e201](https://github.com/GhentCDH/annotation-editor/commit/2a42e201))
- add parent selector ([cecf1757](https://github.com/GhentCDH/annotation-editor/commit/cecf1757))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.24 (2026-10-01)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.23 (2026-10-01)

### 🩹 Fixes

- **annotation-vue:** fix package.json exports to use dist-root-relative paths ([ad5cd910](https://github.com/GhentCDH/annotation-editor/commit/ad5cd910))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.22 (2026-10-01)

### 🩹 Fixes

- **annotation-vue:** fix build output path and add missing dts/copyPackageJson plugins ([21a2a71e](https://github.com/GhentCDH/annotation-editor/commit/21a2a71e))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.21 (2026-10-01)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.20 (2026-10-01)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.19 (2026-10-01)

### 🩹 Fixes

- name CSS output styles.css to match exports map ([2607202a](https://github.com/GhentCDH/annotation-editor/commit/2607202a))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.18 (2026-10-01)

### 🩹 Fixes

- rewrite CSS exports to actual vite output filename in dist package.json ([1e886a0e](https://github.com/GhentCDH/annotation-editor/commit/1e886a0e))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.17 (2026-10-01)

### 🩹 Fixes

- bundle annotation-ui and annotation-editor into annotation-vue ([2ec5366d](https://github.com/GhentCDH/annotation-editor/commit/2ec5366d))
- strip workspace-only deps from published package.json ([a2bfbed0](https://github.com/GhentCDH/annotation-editor/commit/a2bfbed0))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.16 (2026-10-01)

### 🚀 Features

- add annotation-editor adapter ([161a5266](https://github.com/GhentCDH/annotation-editor/commit/161a5266))
- add annotation-editor adapter ([63700d99](https://github.com/GhentCDH/annotation-editor/commit/63700d99))
- add annotation-editor adapter ([8b2f87e9](https://github.com/GhentCDH/annotation-editor/commit/8b2f87e9))
- add annotation-editor adapter ([992ed260](https://github.com/GhentCDH/annotation-editor/commit/992ed260))
- add annotation-editor adapter ([ee331e6d](https://github.com/GhentCDH/annotation-editor/commit/ee331e6d))
- add annotation-editor adapter ([f83c0eb1](https://github.com/GhentCDH/annotation-editor/commit/f83c0eb1))
- add annotation-editor adapter ([c79ae71e](https://github.com/GhentCDH/annotation-editor/commit/c79ae71e))
- add annotation-editor adapter ([22d04183](https://github.com/GhentCDH/annotation-editor/commit/22d04183))
- add annotation-editor adapter ([fbfdb251](https://github.com/GhentCDH/annotation-editor/commit/fbfdb251))
- add annotation-editor adapter ([a8432fa0](https://github.com/GhentCDH/annotation-editor/commit/a8432fa0))
- add annotation-editor adapter ([a619bc43](https://github.com/GhentCDH/annotation-editor/commit/a619bc43))
- add annotation-editor adapter ([25335574](https://github.com/GhentCDH/annotation-editor/commit/25335574))
- add annotation-editor adapter ([1a312e94](https://github.com/GhentCDH/annotation-editor/commit/1a312e94))
- add annotation-editor adapter ([ce5bcbfe](https://github.com/GhentCDH/annotation-editor/commit/ce5bcbfe))
- add annotation-editor adapter ([94ca508b](https://github.com/GhentCDH/annotation-editor/commit/94ca508b))
- add annotation-editor adapter ([66d50708](https://github.com/GhentCDH/annotation-editor/commit/66d50708))
- add annotation-editor adapter ([7636ccde](https://github.com/GhentCDH/annotation-editor/commit/7636ccde))
- status page ([09b43b8c](https://github.com/GhentCDH/annotation-editor/commit/09b43b8c))
- annotation-adapter ([474c7634](https://github.com/GhentCDH/annotation-editor/commit/474c7634))
- annotation-adapter ([b40d4ee3](https://github.com/GhentCDH/annotation-editor/commit/b40d4ee3))
- annotation-adapter ([3dec0b5d](https://github.com/GhentCDH/annotation-editor/commit/3dec0b5d))

### 🩹 Fixes

- small issues ([2fc17c49](https://github.com/GhentCDH/annotation-editor/commit/2fc17c49))
- small issues ([9265fadc](https://github.com/GhentCDH/annotation-editor/commit/9265fadc))
- resolve TS2883, TS2308, TS2345, TS2698 build errors in annotation-ui ([6901d7d5](https://github.com/GhentCDH/annotation-editor/commit/6901d7d5))
- save normal w3c annotation ([675242cd](https://github.com/GhentCDH/annotation-editor/commit/675242cd))
- save normal w3c annotation ([c9de3ee2](https://github.com/GhentCDH/annotation-editor/commit/c9de3ee2))
- save normal w3c annotation ([6723a08f](https://github.com/GhentCDH/annotation-editor/commit/6723a08f))
- save normal w3c annotation ([f67e1061](https://github.com/GhentCDH/annotation-editor/commit/f67e1061))
- save normal w3c annotation ([f09dd671](https://github.com/GhentCDH/annotation-editor/commit/f09dd671))
- save normal w3c annotation ([39236387](https://github.com/GhentCDH/annotation-editor/commit/39236387))
- save normal w3c annotation ([354a4fff](https://github.com/GhentCDH/annotation-editor/commit/354a4fff))
- save normal w3c annotation ([be7d94ca](https://github.com/GhentCDH/annotation-editor/commit/be7d94ca))
- save normal w3c annotation ([439554d0](https://github.com/GhentCDH/annotation-editor/commit/439554d0))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.15 (2026-09-23)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.14 (2026-09-22)

### 🩹 Fixes

- build ([f2fb4161](https://github.com/GhentCDH/annotation-editor/commit/f2fb4161))
- build ([a8fc0853](https://github.com/GhentCDH/annotation-editor/commit/a8fc0853))
- build ([1de93483](https://github.com/GhentCDH/annotation-editor/commit/1de93483))
- build ([51e53465](https://github.com/GhentCDH/annotation-editor/commit/51e53465))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.13 (2026-09-22)

### 🚀 Features

- use general annotation controller ([81db44ec](https://github.com/GhentCDH/annotation-editor/commit/81db44ec))
- use general annotation controller ([07959bff](https://github.com/GhentCDH/annotation-editor/commit/07959bff))
- use general annotation controller ([556b3d7f](https://github.com/GhentCDH/annotation-editor/commit/556b3d7f))
- use general annotation controller ([5fa26cb1](https://github.com/GhentCDH/annotation-editor/commit/5fa26cb1))
- use general annotation controller ([0006f977](https://github.com/GhentCDH/annotation-editor/commit/0006f977))
- use general annotation controller ([b18cf0e0](https://github.com/GhentCDH/annotation-editor/commit/b18cf0e0))
- use resource jsons to create/update/delete annotations ([380b2370](https://github.com/GhentCDH/annotation-editor/commit/380b2370))
- use resource jsons to create/update/delete annotations ([e08c8945](https://github.com/GhentCDH/annotation-editor/commit/e08c8945))
- use resource jsons to create/update/delete annotations ([52bd4c32](https://github.com/GhentCDH/annotation-editor/commit/52bd4c32))
- use resource jsons to create/update/delete annotations ([66c9cb5e](https://github.com/GhentCDH/annotation-editor/commit/66c9cb5e))
- use resource jsons to create/update/delete annotations ([28adaa8e](https://github.com/GhentCDH/annotation-editor/commit/28adaa8e))
- use resource jsons to create/update/delete annotations ([0913d8ee](https://github.com/GhentCDH/annotation-editor/commit/0913d8ee))
- use resource jsons to create/update/delete annotations ([228cb08a](https://github.com/GhentCDH/annotation-editor/commit/228cb08a))
- use resource jsons to create/update/delete annotations ([f5e13235](https://github.com/GhentCDH/annotation-editor/commit/f5e13235))
- use resource jsons to create/update/delete annotations ([3d9d4a03](https://github.com/GhentCDH/annotation-editor/commit/3d9d4a03))
- use resource jsons to create/update/delete annotations ([e985b170](https://github.com/GhentCDH/annotation-editor/commit/e985b170))
- use resource jsons to create/update/delete annotations ([ec6679cf](https://github.com/GhentCDH/annotation-editor/commit/ec6679cf))
- use resource jsons to create/update/delete annotations ([9772c2d1](https://github.com/GhentCDH/annotation-editor/commit/9772c2d1))
- use resource jsons to create/update/delete annotations ([58409f8a](https://github.com/GhentCDH/annotation-editor/commit/58409f8a))
- update nx.json ([d79db1b0](https://github.com/GhentCDH/annotation-editor/commit/d79db1b0))

### 🩹 Fixes

- annotation load in playground ([74260934](https://github.com/GhentCDH/annotation-editor/commit/74260934))
- show only annotation data if displayed ([939f15d1](https://github.com/GhentCDH/annotation-editor/commit/939f15d1))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.12 (2026-09-10)

### 🩹 Fixes

- annotation load in playground ([17c1789d](https://github.com/GhentCDH/annotation-editor/commit/17c1789d))
- annotation load in playground ([f816ffb2](https://github.com/GhentCDH/annotation-editor/commit/f816ffb2))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.11 (2026-09-10)

### 🚀 Features

- add annotation filter ([ad30fe94](https://github.com/GhentCDH/annotation-editor/commit/ad30fe94))
- refactor schema generation ([fab81eeb](https://github.com/GhentCDH/annotation-editor/commit/fab81eeb))
- refactor schema generation ([7fa1914c](https://github.com/GhentCDH/annotation-editor/commit/7fa1914c))
- align with crouton resources ([41d93fde](https://github.com/GhentCDH/annotation-editor/commit/41d93fde))
- align with crouton resources ([f6504ccf](https://github.com/GhentCDH/annotation-editor/commit/f6504ccf))
- align with crouton resources ([f19a4732](https://github.com/GhentCDH/annotation-editor/commit/f19a4732))
- use crouton features ([90607a1c](https://github.com/GhentCDH/annotation-editor/commit/90607a1c))
- use crouton features ([7186dca6](https://github.com/GhentCDH/annotation-editor/commit/7186dca6))
- use crouton features ([0751cd19](https://github.com/GhentCDH/annotation-editor/commit/0751cd19))
- move to crouton logic ([5e35ac34](https://github.com/GhentCDH/annotation-editor/commit/5e35ac34))
- move to crouton ([3fc8ca27](https://github.com/GhentCDH/annotation-editor/commit/3fc8ca27))
- move to crouton ([eb173ef3](https://github.com/GhentCDH/annotation-editor/commit/eb173ef3))
- refactor to crouton ([dd593e71](https://github.com/GhentCDH/annotation-editor/commit/dd593e71))
- move to crouton models ([41f0dd47](https://github.com/GhentCDH/annotation-editor/commit/41f0dd47))
- move to crouton models ([e074f519](https://github.com/GhentCDH/annotation-editor/commit/e074f519))
- move to crouton models ([a82f7adb](https://github.com/GhentCDH/annotation-editor/commit/a82f7adb))
- create playground ([6df24674](https://github.com/GhentCDH/annotation-editor/commit/6df24674))
- create playground ([09942507](https://github.com/GhentCDH/annotation-editor/commit/09942507))

### 🩹 Fixes

- typings ([15da54e1](https://github.com/GhentCDH/annotation-editor/commit/15da54e1))
- linting ([d0706e58](https://github.com/GhentCDH/annotation-editor/commit/d0706e58))
- load only when div is on the screen ([84c95ecc](https://github.com/GhentCDH/annotation-editor/commit/84c95ecc))
- anntotation adapter configuration ([68825bea](https://github.com/GhentCDH/annotation-editor/commit/68825bea))
- update nx deprecated issues ([a2285d82](https://github.com/GhentCDH/annotation-editor/commit/a2285d82))
- build config ([56843c50](https://github.com/GhentCDH/annotation-editor/commit/56843c50))
- install deps ([7bce4c96](https://github.com/GhentCDH/annotation-editor/commit/7bce4c96))
- **e2e:** import test harnesses from @ghentcdh/ui/testing subpath ([12b2ca63](https://github.com/GhentCDH/annotation-editor/commit/12b2ca63))

### ❤️ Thank You

- Bo Vandersteene
- Claude Opus 4.8

## 0.0.1-alpha.10 (2026-07-10)

### 🩹 Fixes

- some small things ([d502807](https://github.com/GhentCDH/annotation-editor/commit/d502807))
- some small things ([6912277](https://github.com/GhentCDH/annotation-editor/commit/6912277))
- some small things ([41333e9](https://github.com/GhentCDH/annotation-editor/commit/41333e9))
- gneeration of metadata ([8e309d0](https://github.com/GhentCDH/annotation-editor/commit/8e309d0))
- **annotation-vue:** remove annotation-core from peerDependencies ([f74084c](https://github.com/GhentCDH/annotation-editor/commit/f74084c))

### ❤️ Thank You

- Bo Vandersteene
- Claude Opus 4.6

## 0.0.1-alpha.9 (2026-06-30)

### 🩹 Fixes

- warning ([6eafa87](https://github.com/GhentCDH/annotation-editor/commit/6eafa87))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.8 (2026-06-30)

### 🚀 Features

- use plain text adapter as default ([4df3b30](https://github.com/GhentCDH/annotation-editor/commit/4df3b30))
- add crouton-create-cli ([c6b5cd6](https://github.com/GhentCDH/annotation-editor/commit/c6b5cd6))
- add layout to editor component ([7d59478](https://github.com/GhentCDH/annotation-editor/commit/7d59478))

### 🩹 Fixes

- enums on docker ([d671db2](https://github.com/GhentCDH/annotation-editor/commit/d671db2))
- enums on docker ([f94a77d](https://github.com/GhentCDH/annotation-editor/commit/f94a77d))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.7 (2026-06-26)

### 🩹 Fixes

- exports in packages ([1170914](https://github.com/GhentCDH/annotation-editor/commit/1170914))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.6 (2026-06-25)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.5 (2026-06-25)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.4 (2026-06-25)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.3 (2026-06-24)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.1 (2026-06-24)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.0 (2026-06-24)

### 🚀 Features

- move annotation-editor to external package ([c0d9d4b](https://github.com/GhentCDH/annotation-editor/commit/c0d9d4b))
- intial commit ([864c836](https://github.com/GhentCDH/annotation-editor/commit/864c836))
- intial commit ([0624a1d](https://github.com/GhentCDH/annotation-editor/commit/0624a1d))
- intial commit ([af7d090](https://github.com/GhentCDH/annotation-editor/commit/af7d090))
- make it build ([4e3a241](https://github.com/GhentCDH/annotation-editor/commit/4e3a241))
- make it build ([13c7ab1](https://github.com/GhentCDH/annotation-editor/commit/13c7ab1))
- make it build ([7cd476e](https://github.com/GhentCDH/annotation-editor/commit/7cd476e))
- make it build ([5b01070](https://github.com/GhentCDH/annotation-editor/commit/5b01070))
- make it build ([9ab1887](https://github.com/GhentCDH/annotation-editor/commit/9ab1887))
- make it build ([e772da9](https://github.com/GhentCDH/annotation-editor/commit/e772da9))
- make it build ([62d95a4](https://github.com/GhentCDH/annotation-editor/commit/62d95a4))
- make it build ([78b058e](https://github.com/GhentCDH/annotation-editor/commit/78b058e))
- cleanup code ([be9f884](https://github.com/GhentCDH/annotation-editor/commit/be9f884))
- cleanup code ([7db5ca4](https://github.com/GhentCDH/annotation-editor/commit/7db5ca4))
- add annotation-preview ([f3d6735](https://github.com/GhentCDH/annotation-editor/commit/f3d6735))
- prepare for first release ([f3ecdea](https://github.com/GhentCDH/annotation-editor/commit/f3ecdea))
- ad preview component rtl possibilities ([55e7433](https://github.com/GhentCDH/annotation-editor/commit/55e7433))
- add rtl possibility if available ([38cd625](https://github.com/GhentCDH/annotation-editor/commit/38cd625))
- add rtl possibility if available ([122895e](https://github.com/GhentCDH/annotation-editor/commit/122895e))
- add rtl possibility if available ([1d56d14](https://github.com/GhentCDH/annotation-editor/commit/1d56d14))

### 🩹 Fixes

- styling ([e77ca56](https://github.com/GhentCDH/annotation-editor/commit/e77ca56))
- cleanup code ([e662c5a](https://github.com/GhentCDH/annotation-editor/commit/e662c5a))
- create anntoation ([8c074c5](https://github.com/GhentCDH/annotation-editor/commit/8c074c5))
- create anntoation ([77f2ff1](https://github.com/GhentCDH/annotation-editor/commit/77f2ff1))
- create anntoation ([f1956db](https://github.com/GhentCDH/annotation-editor/commit/f1956db))
- **json-forms-vue:** fix autocomplete select value ([9165a38](https://github.com/GhentCDH/annotation-editor/commit/9165a38))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-3 (2026-06-24)

### 🚀 Features

- move annotation-editor to external package ([c0d9d4b](https://github.com/GhentCDH/annotation-editor/commit/c0d9d4b))
- intial commit ([864c836](https://github.com/GhentCDH/annotation-editor/commit/864c836))
- intial commit ([0624a1d](https://github.com/GhentCDH/annotation-editor/commit/0624a1d))
- intial commit ([af7d090](https://github.com/GhentCDH/annotation-editor/commit/af7d090))
- make it build ([4e3a241](https://github.com/GhentCDH/annotation-editor/commit/4e3a241))
- make it build ([13c7ab1](https://github.com/GhentCDH/annotation-editor/commit/13c7ab1))
- make it build ([7cd476e](https://github.com/GhentCDH/annotation-editor/commit/7cd476e))
- make it build ([5b01070](https://github.com/GhentCDH/annotation-editor/commit/5b01070))
- make it build ([9ab1887](https://github.com/GhentCDH/annotation-editor/commit/9ab1887))
- make it build ([e772da9](https://github.com/GhentCDH/annotation-editor/commit/e772da9))
- make it build ([62d95a4](https://github.com/GhentCDH/annotation-editor/commit/62d95a4))
- make it build ([78b058e](https://github.com/GhentCDH/annotation-editor/commit/78b058e))
- cleanup code ([be9f884](https://github.com/GhentCDH/annotation-editor/commit/be9f884))
- cleanup code ([7db5ca4](https://github.com/GhentCDH/annotation-editor/commit/7db5ca4))
- add annotation-preview ([f3d6735](https://github.com/GhentCDH/annotation-editor/commit/f3d6735))
- prepare for first release ([f3ecdea](https://github.com/GhentCDH/annotation-editor/commit/f3ecdea))
- ad preview component rtl possibilities ([55e7433](https://github.com/GhentCDH/annotation-editor/commit/55e7433))
- add rtl possibility if available ([38cd625](https://github.com/GhentCDH/annotation-editor/commit/38cd625))
- add rtl possibility if available ([122895e](https://github.com/GhentCDH/annotation-editor/commit/122895e))
- add rtl possibility if available ([1d56d14](https://github.com/GhentCDH/annotation-editor/commit/1d56d14))

### 🩹 Fixes

- styling ([e77ca56](https://github.com/GhentCDH/annotation-editor/commit/e77ca56))
- cleanup code ([e662c5a](https://github.com/GhentCDH/annotation-editor/commit/e662c5a))
- create anntoation ([8c074c5](https://github.com/GhentCDH/annotation-editor/commit/8c074c5))
- create anntoation ([77f2ff1](https://github.com/GhentCDH/annotation-editor/commit/77f2ff1))
- create anntoation ([f1956db](https://github.com/GhentCDH/annotation-editor/commit/f1956db))
- **json-forms-vue:** fix autocomplete select value ([9165a38](https://github.com/GhentCDH/annotation-editor/commit/9165a38))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-2 (2026-06-24)

### 🚀 Features

- move annotation-editor to external package ([c0d9d4b](https://github.com/GhentCDH/annotation-editor/commit/c0d9d4b))
- intial commit ([864c836](https://github.com/GhentCDH/annotation-editor/commit/864c836))
- intial commit ([0624a1d](https://github.com/GhentCDH/annotation-editor/commit/0624a1d))
- intial commit ([af7d090](https://github.com/GhentCDH/annotation-editor/commit/af7d090))
- make it build ([4e3a241](https://github.com/GhentCDH/annotation-editor/commit/4e3a241))
- make it build ([13c7ab1](https://github.com/GhentCDH/annotation-editor/commit/13c7ab1))
- make it build ([7cd476e](https://github.com/GhentCDH/annotation-editor/commit/7cd476e))
- make it build ([5b01070](https://github.com/GhentCDH/annotation-editor/commit/5b01070))
- make it build ([9ab1887](https://github.com/GhentCDH/annotation-editor/commit/9ab1887))
- make it build ([e772da9](https://github.com/GhentCDH/annotation-editor/commit/e772da9))
- make it build ([62d95a4](https://github.com/GhentCDH/annotation-editor/commit/62d95a4))
- make it build ([78b058e](https://github.com/GhentCDH/annotation-editor/commit/78b058e))
- cleanup code ([be9f884](https://github.com/GhentCDH/annotation-editor/commit/be9f884))
- cleanup code ([7db5ca4](https://github.com/GhentCDH/annotation-editor/commit/7db5ca4))
- add annotation-preview ([f3d6735](https://github.com/GhentCDH/annotation-editor/commit/f3d6735))
- prepare for first release ([f3ecdea](https://github.com/GhentCDH/annotation-editor/commit/f3ecdea))
- ad preview component rtl possibilities ([55e7433](https://github.com/GhentCDH/annotation-editor/commit/55e7433))
- add rtl possibility if available ([38cd625](https://github.com/GhentCDH/annotation-editor/commit/38cd625))
- add rtl possibility if available ([122895e](https://github.com/GhentCDH/annotation-editor/commit/122895e))
- add rtl possibility if available ([1d56d14](https://github.com/GhentCDH/annotation-editor/commit/1d56d14))

### 🩹 Fixes

- styling ([e77ca56](https://github.com/GhentCDH/annotation-editor/commit/e77ca56))
- cleanup code ([e662c5a](https://github.com/GhentCDH/annotation-editor/commit/e662c5a))
- create anntoation ([8c074c5](https://github.com/GhentCDH/annotation-editor/commit/8c074c5))
- create anntoation ([77f2ff1](https://github.com/GhentCDH/annotation-editor/commit/77f2ff1))
- create anntoation ([f1956db](https://github.com/GhentCDH/annotation-editor/commit/f1956db))
- **json-forms-vue:** fix autocomplete select value ([9165a38](https://github.com/GhentCDH/annotation-editor/commit/9165a38))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-1 (2026-06-12)

### 🚀 Features

- move annotation-editor to external package ([c0d9d4b](https://github.com/GhentCDH/annotation-editor/commit/c0d9d4b))
- intial commit ([864c836](https://github.com/GhentCDH/annotation-editor/commit/864c836))
- intial commit ([0624a1d](https://github.com/GhentCDH/annotation-editor/commit/0624a1d))
- intial commit ([af7d090](https://github.com/GhentCDH/annotation-editor/commit/af7d090))
- make it build ([4e3a241](https://github.com/GhentCDH/annotation-editor/commit/4e3a241))
- make it build ([13c7ab1](https://github.com/GhentCDH/annotation-editor/commit/13c7ab1))
- make it build ([7cd476e](https://github.com/GhentCDH/annotation-editor/commit/7cd476e))
- make it build ([5b01070](https://github.com/GhentCDH/annotation-editor/commit/5b01070))
- make it build ([9ab1887](https://github.com/GhentCDH/annotation-editor/commit/9ab1887))
- make it build ([e772da9](https://github.com/GhentCDH/annotation-editor/commit/e772da9))
- make it build ([62d95a4](https://github.com/GhentCDH/annotation-editor/commit/62d95a4))
- make it build ([78b058e](https://github.com/GhentCDH/annotation-editor/commit/78b058e))
- cleanup code ([be9f884](https://github.com/GhentCDH/annotation-editor/commit/be9f884))
- cleanup code ([7db5ca4](https://github.com/GhentCDH/annotation-editor/commit/7db5ca4))
- add annotation-preview ([f3d6735](https://github.com/GhentCDH/annotation-editor/commit/f3d6735))
- prepare for first release ([f3ecdea](https://github.com/GhentCDH/annotation-editor/commit/f3ecdea))

### 🩹 Fixes

- styling ([e77ca56](https://github.com/GhentCDH/annotation-editor/commit/e77ca56))
- cleanup code ([e662c5a](https://github.com/GhentCDH/annotation-editor/commit/e662c5a))
- create anntoation ([8c074c5](https://github.com/GhentCDH/annotation-editor/commit/8c074c5))
- create anntoation ([77f2ff1](https://github.com/GhentCDH/annotation-editor/commit/77f2ff1))
- create anntoation ([f1956db](https://github.com/GhentCDH/annotation-editor/commit/f1956db))
- **json-forms-vue:** fix autocomplete select value ([9165a38](https://github.com/GhentCDH/annotation-editor/commit/9165a38))

### ❤️ Thank You

- Bo Vandersteene