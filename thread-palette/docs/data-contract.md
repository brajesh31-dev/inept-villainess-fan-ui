# Thread Palette: actual DOM state and data contract

[Implementation](../thread-palette.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#a` | input; type=color; value=#c6a15c | input: color1 |
| `#b` | input; type=color; value=#a44f79 | input: color2 |
| `#c` | input; type=color; value=#73446f | input: color3 |

No native select options.

## Declared outputs

- `#summary` (span)
- `#palette` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Reads three native CSS color values. Each creates card with uppercase hex label and 28px border-left selected color. Summary uses Set of raw native strings to count distinct values; same color may appear in multiple cards. Cards always three. No actual textile material, color measurement, craft process or palette export.

## Edge behavior

Equality uses exact native CSS strings from standard color inputs, not perceptual closeness or material shade. No blending, optical measurement, dye recipe or actual color matching. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
