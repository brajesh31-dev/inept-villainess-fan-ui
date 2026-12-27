# Ribbon Order: native DOM API

[Source](index.html) · [Runtime](ribbon-order.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#ribbon` | select; no declared attributes | read selected label on Add |
| `#add` | button; no declared attributes | click: append snapshot edit |
| `#undo` | button; no declared attributes | click: restore previous array |

- `#ribbon`: Gold (`Gold`), Lotus (`Lotus`), Plum (`Plum`)

Declared output nodes:

- `#summary` (span)
- `#ribbons` (div)
- `#status` (p) role=status

Private array of selected ribbon labels. Add appends current native choice, repeats permitted, records previous array. Generated Move up swaps with preceding element and records history, first row disabled. Undo pops only latest edit, restoring exact order or prior count. No remove except Undo, no reset except reload. Fictional color-strip ordering only.

Selecting ribbon alone does not append. Repeated labels allowed. Native disabled is boundary for Move up at first row and empty Undo; handler assumes enabled activation, do not bypass. History includes all edits only not active selection. No export or physical instruction.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
