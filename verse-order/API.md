# Verse Order: native DOM API

[Source](index.html) · [Runtime](verse-order.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: compare current array with fixed goal |
| `#reset` | button; no declared attributes | click: fixed initial array and clear verdict |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#verses` (div)
- `#status` (p) role=status

Four fixed short invented source labels constitute a deterministic text ordering puzzle. Initial permutation swaps first two and last two. Move Up swaps selected row with immediately preceding position. First row disabled. Check compares exact goal order and writes summary CORRECT/TRY AGAIN; move does not update verdict, so previous verdict can be stale until Check. Reset fixed permutation and clears summary. No poetry generation, music or audio.

No separate undo; manual adjacent movement or Reset. Raw callback assumes enabled row index, do not bypass disabled first row. Fixed text labels are a local ordering model, not music or evaluation of actual poetry. No export or external service.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
