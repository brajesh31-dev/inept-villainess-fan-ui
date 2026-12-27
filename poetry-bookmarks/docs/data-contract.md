# Poetry Bookmarks: actual DOM state and data contract

[Implementation](../poetry-bookmarks.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#title` | input; maxlength=40; value=Golden lotus | read trimmed fictional label on Add |
| `#page` | input; type=number; min=1; max=200; value=12 | read whole model page on Add |
| `#add` | button; no declared attributes | click: append valid pair |

No native select options.

## Declared outputs

- `#summary` (span)
- `#bookmarks` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private local array stores label and whole page1–200. Add trims title and requires valid number; duplicates allowed because it always pushes new object. Display uses sorted copy by page ascending, not insertion order. Remove uses object identity; count all. No actual book, poem content retrieval, personal records or export.

## Edge behavior

Blank page coerces zero and is invalid. Invalid title/page silently ignored but draw still runs; input remains unchanged on Add. Sorting numeric and stable for equal pages. No storage or synchronization. Keep fictional labels only.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
