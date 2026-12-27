# Plum Gold Palette: actual DOM state and data contract

[Implementation](../plum-gold-palette.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#a` | input; type=color; value=#73446f | input: first CSS color |
| `#b` | input; type=color; value=#c6a15c | input: second CSS color |
| `#split` | input; type=range; min=0; max=100; value=50 | input: first share percentage |

No native select options.

## Declared outputs

- `#summary` (span)
- `#swatch` (div)
- `#ratio` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two native color values, split range0–100. Hard-stop CSS linear-gradient uses first color from0 to n%, second n to100%; ratio text n% / (100−n)%. Summary two uppercase hex strings, including if colors equal. No mixed pigment, actual textile process, material measurement or color science.

## Edge behavior

Gradient stops meeting at same percentage form hard division, not blended transition. At endpoints zero-area region may visually disappear, summary still reports both selected colors. CSS preview, no physical dye or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
