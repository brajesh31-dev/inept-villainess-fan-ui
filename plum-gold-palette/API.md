# Plum Gold Palette: native DOM API

[Source](index.html) · [Runtime](plum-gold-palette.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#a` | input; type=color; value=#73446f | input: first CSS color |
| `#b` | input; type=color; value=#c6a15c | input: second CSS color |
| `#split` | input; type=range; min=0; max=100; value=50 | input: first share percentage |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#swatch` (div)
- `#ratio` (p)
- `#status` (p) role=status

Two native color values, split range0–100. Hard-stop CSS linear-gradient uses first color from0 to n%, second n to100%; ratio text n% / (100−n)%. Summary two uppercase hex strings, including if colors equal. No mixed pigment, actual textile process, material measurement or color science.

Gradient stops meeting at same percentage form hard division, not blended transition. At endpoints zero-area region may visually disappear, summary still reports both selected colors. CSS preview, no physical dye or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
