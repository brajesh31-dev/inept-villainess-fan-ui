# Verse Order: actual DOM state and data contract

[Implementation](../verse-order.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: compare current array with fixed goal |
| `#reset` | button; no declared attributes | click: fixed initial array and clear verdict |

No native select options.

## Declared outputs

- `#summary` (span)
- `#verses` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed short invented source labels constitute a deterministic text ordering puzzle. Initial permutation swaps first two and last two. Move Up swaps selected row with immediately preceding position. First row disabled. Check compares exact goal order and writes summary CORRECT/TRY AGAIN; move does not update verdict, so previous verdict can be stale until Check. Reset fixed permutation and clears summary. No poetry generation, music or audio.

## Edge behavior

No separate undo; manual adjacent movement or Reset. Raw callback assumes enabled row index, do not bypass disabled first row. Fixed text labels are a local ordering model, not music or evaluation of actual poetry. No export or external service.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
