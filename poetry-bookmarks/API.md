# Poetry Bookmarks: native DOM API

[Source](index.html) · [Runtime](poetry-bookmarks.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#title` | input; maxlength=40; value=Golden lotus | read trimmed fictional label on Add |
| `#page` | input; type=number; min=1; max=200; value=12 | read whole model page on Add |
| `#add` | button; no declared attributes | click: append valid pair |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#bookmarks` (div)
- `#status` (p) role=status

Private local array stores label and whole page1–200. Add trims title and requires valid number; duplicates allowed because it always pushes new object. Display uses sorted copy by page ascending, not insertion order. Remove uses object identity; count all. No actual book, poem content retrieval, personal records or export.

Blank page coerces zero and is invalid. Invalid title/page silently ignored but draw still runs; input remains unchanged on Add. Sorting numeric and stable for equal pages. No storage or synchronization. Keep fictional labels only.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
