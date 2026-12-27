# Garden Display Map: native DOM boundary

Existing selectors, native handlers and observed output form the interface, not a custom element or JS SDK.

Six mock area slots initialized Empty. Clicking places selected display; duplicate display moved from old slot to chosen slot. Existing target display displaced, not relocated. Empty clears only selected area; Clear resets all. Fictional layout only, not real route or event setup.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#display` | `HTMLSelectElement` |  |
| `#garden` | `HTMLDivElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#garden` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child references. Assigning values alone does not invoke the wired input/change/click handler. Keep source IDs unique and use document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](garden-display-map.js)
