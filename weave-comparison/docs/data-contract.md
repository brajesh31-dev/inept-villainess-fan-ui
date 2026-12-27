# Weave Comparison: actual DOM state and data contract

[Implementation](../weave-comparison.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#a` | input; type=range; min=6; max=30; value=12 | input: left decorative tile size |
| `#b` | input; type=range; min=6; max=30; value=18 | input: right decorative tile size |

No native select options.

## Declared outputs

- `#summary` (span)
- `#weaves` (div)
- `#left` (div)
- `#right` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two range values6–30 set square CSS background-size for independent left/right existing abstract patterns. Summary displays selected sizes in pixels. Default12/18. Larger CSS tile means pattern spacing changes; original gradient/motif definitions remain unchanged. No real weave, textile specification, physical size or craft procedure.

## Edge behavior

CSS background size differs from physical weave count; different pattern definitions remain unchanged, so equal sizes do not equal motif appearance. Runtime modifies only size, not color or repetition algorithm. No fabrication, instructions or actual samples.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
