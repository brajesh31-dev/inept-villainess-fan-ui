# Flower Symmetry: native DOM boundary

Existing selectors, native handlers and observed output form the interface, not a custom element or JS SDK.

Sixteen cells with selected ink. Each stamp snapshots grid, sets selected cell and horizontal mirror partner if enabled. Stamping same ink still snapshots; mirror toggle applies only future stamps, not existing grid. Undo restores previous snapshot; no erase tool or export. Pure decorative puzzle.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ink` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#grid` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#grid` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child references. Assigning values alone does not invoke the wired input/change/click handler. Keep source IDs unique and use document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](flower-symmetry.js)
