# Festival Print Program: native DOM boundary

Existing selectors, native handlers and observed output form the interface, not a custom element or JS SDK.

Native pages 1–40, copies 1–200 must be integers. Duplex computes ceiling pages/2 per copy, otherwise pages. Invalid quantity sets Check quantities but leaves previous detail unchanged; blank coerces zero and fails. No print file/export, actual printing order or manufacturing guidance.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#pages` | `HTMLInputElement` | type=number, min=1, max=40 |
| `#copies` | `HTMLInputElement` | type=number, min=1, max=200 |
| `#duplex` | `HTMLInputElement` | type=checkbox |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sheets` | `HTMLParagraphElement` |  |
| `#detail` | `HTMLDivElement` |  |

Redraw may replace generated child references. Assigning values alone does not invoke the wired input/change/click handler. Keep source IDs unique and use document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](festival-print-program.js)
