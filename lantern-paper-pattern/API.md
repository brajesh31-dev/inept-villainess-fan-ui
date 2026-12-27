# Lantern Paper Pattern: native DOM boundary

Existing selectors, native handlers and observed output form the interface, not a custom element or JS SDK.

Count slider and palette select rebuild alternating decorative spans. Palette Lotus and gold uses pink/gold, other option plum/cream; summary count independent of color. No real lantern production, lighting or export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#palette` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=range, min=2, max=12 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#lanterns` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child references. Assigning values alone does not invoke the wired input/change/click handler. Keep source IDs unique and use document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](lantern-paper-pattern.js)
