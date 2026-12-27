# Ribbon Order: actual DOM state and data contract

[Implementation](../ribbon-order.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#ribbon` | select; no declared attributes | read selected label on Add |
| `#add` | button; no declared attributes | click: append snapshot edit |
| `#undo` | button; no declared attributes | click: restore previous array |

- `#ribbon`: Gold (`Gold`), Lotus (`Lotus`), Plum (`Plum`)

## Declared outputs

- `#summary` (span)
- `#ribbons` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private array of selected ribbon labels. Add appends current native choice, repeats permitted, records previous array. Generated Move up swaps with preceding element and records history, first row disabled. Undo pops only latest edit, restoring exact order or prior count. No remove except Undo, no reset except reload. Fictional color-strip ordering only.

## Edge behavior

Selecting ribbon alone does not append. Repeated labels allowed. Native disabled is boundary for Move up at first row and empty Undo; handler assumes enabled activation, do not bypass. History includes all edits only not active selection. No export or physical instruction.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
