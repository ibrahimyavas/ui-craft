# Third-party notices

Components in this kit that are ported from, or written after the patterns of, third-party projects. Each file's first line names its source.

## Tremor (Apache License 2.0)

Copyright (c) Tremor Labs, Inc. and contributors. https://github.com/tremorlabs/tremor

Ported files (modified: kit tokens instead of fixed colours, neutral bars with one highlight, transform-based animation, locale formatting, accessibility semantics):

- `src/components/dashboard/charts/bar-list.tsx` (from BarList v1.0.0)
- `src/components/dashboard/charts/category-bar.tsx` (from CategoryBar v0.0.3)

Licensed under the Apache License, Version 2.0 (the "License"); you may not use these files except in compliance with the License. You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0. Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.

## Origin UI / coss.com ui (MIT)

Copyright (c) 2025 coss.com and Origin UI. https://github.com/origin-space/originui

Patterns followed (code written for this kit, no files copied): `ui/combobox`, `ui/number-field`, `ui/tag-input`, `ui/tree`.

## shadcn/ui (MIT)

Copyright (c) 2023 shadcn. https://github.com/shadcn-ui/ui

Component anatomy (Radix + cva + `cn`) and the combobox pattern.

## UI SDK / vercel-labs/ui (Apache License 2.0)

Copyright 2026 Vercel, Inc. https://github.com/vercel-labs/ui

`@ui-sdk/react` and `@ui-sdk/core` (pinned 0.1.0-beta.24) are used as npm dependencies, not copied. The files in `src/components/sdk/` are ui-craft compositions that import them and add kit styling. Guidance adapted (rewritten) from its `ui-sdk` and `ui-sdk-unslop` skills: behaviour rules in `skills/ui-craft/build/references/components.md` and the `tidy` verb in `skills/ui-craft/refine`.

## impeccable (Apache License 2.0)

Copyright 2025 Paul Bakaus. https://github.com/pbakaus/impeccable

Design guidance (not code) adapted and rewritten in ui-craft's skills: the craft floor in `skills/ui-craft/build/references/anti-slop.md` §5, the verbs in `skills/ui-craft/refine`, and the scoring rubric in `skills/ui-craft/review`. No impeccable files are included. Changes: rewritten for the ui-craft kit and tokens, reconciled with per-site decisions (eyebrows only as a declared signature, textures only as the hero moment, per-site radius).

## MIT License text (applies to the MIT entries above)

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
