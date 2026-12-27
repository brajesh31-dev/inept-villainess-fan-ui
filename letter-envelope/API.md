# Letter Envelope: native DOM boundary

Existing selectors, native handlers and observed output form the interface, not a custom element or JS SDK.

Flap height and shade rebuild fixed SVG rectangle and triangular flap path. Summary height in abstract units, not actual dimensions, folding instructions, postal compliance or export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#height` | `HTMLInputElement` | type=range, min=20, max=90 |
| `#shade` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#envelope` | `SVGSVGElement` | aria-label=Decorative envelope |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child references. Assigning values alone does not invoke the wired input/change/click handler. Keep source IDs unique and use document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](letter-envelope.js)
