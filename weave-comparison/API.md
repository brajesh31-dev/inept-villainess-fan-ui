# Weave Comparison: native DOM API

[Source](index.html) · [Runtime](weave-comparison.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#a` | input; type=range; min=6; max=30; value=12 | input: left decorative tile size |
| `#b` | input; type=range; min=6; max=30; value=18 | input: right decorative tile size |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#weaves` (div)
- `#left` (div)
- `#right` (div)
- `#status` (p) role=status

Two range values6–30 set square CSS background-size for independent left/right existing abstract patterns. Summary displays selected sizes in pixels. Default12/18. Larger CSS tile means pattern spacing changes; original gradient/motif definitions remain unchanged. No real weave, textile specification, physical size or craft procedure.

CSS background size differs from physical weave count; different pattern definitions remain unchanged, so equal sizes do not equal motif appearance. Runtime modifies only size, not color or repetition algorithm. No fabrication, instructions or actual samples.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
