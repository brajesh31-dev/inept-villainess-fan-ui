# Calligraphy Proof: native DOM boundary

Existing selectors, native handlers and observed output form the interface, not a custom element or JS SDK.

Native sample text mirrors literally using textContent; size sets inline px and line slider divided by ten sets unitless lineHeight. Summary reports numeric settings, even empty text. No font export, authentic handwriting generation or external content.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#text` | `HTMLTextAreaElement` | maxlength=150 |
| `#size` | `HTMLInputElement` | type=range, min=16, max=40 |
| `#line` | `HTMLInputElement` | type=range, min=12, max=24 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#proof` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child references. Assigning values alone does not invoke the wired input/change/click handler. Keep source IDs unique and use document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](calligraphy-proof.js)
