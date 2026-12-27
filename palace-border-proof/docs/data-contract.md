# Palace Border Proof: actual DOM state and data contract

[Implementation](../palace-border-proof.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#width` | input; type=range; min=1; max=12; value=4 | input: CSS px width |
| `#style` | select; no declared attributes | input: CSS border style |
| `#ink` | input; type=color; value=#c6a15c | input: border color |

- `#style`: double (`double`), solid (`solid`), dashed (`dashed`)

## Declared outputs

- `#summary` (span)
- `#proof` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native width range1–12, border style double/solid/dashed, color field. Draw sets one CSS border shorthand width px + style + color on #proof. Summary reports width and uppercased style, not color. This is CSS visual preview only, not material thickness, physical ornament, print specification or engineering.

## Edge behavior

Requested width is CSS pixels, not a physical measurement. Double border visual stroke splitting depends on browser rendering and small selected widths; summary reports selected value, not calculated stroke segments. No physical fabrication or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
