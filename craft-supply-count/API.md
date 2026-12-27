# Craft Supply Count: native DOM boundary

Existing selectors, native handlers and observed output form the interface, not a custom element or JS SDK.

Native kits, paper per kit and ribbon per kit multiplied into two model counts, summary total n×(p+r). Every input redraws two cards. No purchases, craft safety, stock management or actual inventory.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#kits` | `HTMLInputElement` | type=range, min=1, max=20 |
| `#paper` | `HTMLInputElement` | type=range, min=1, max=10 |
| `#ribbon` | `HTMLInputElement` | type=range, min=1, max=10 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#supplies` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child references. Assigning values alone does not invoke the wired input/change/click handler. Keep source IDs unique and use document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](craft-supply-count.js)
