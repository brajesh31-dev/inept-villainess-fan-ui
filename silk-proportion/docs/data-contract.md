# Silk Proportion: actual DOM state and data contract

[Implementation](../silk-proportion.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#width` | input; type=range; min=25; max=100; value=60 | input: relative visual width |
| `#ratio` | select; no declared attributes | input: width/height ratio |

- `#ratio`: Square (`1`), 3:2 (`1.5`), 2:1 (`2`)

## Declared outputs

- `#summary` (span)
- `#fabric` (div)
- `#size` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Width percentage25–100, ratio values1,1.5,2 represent width/height. Sets fabric style.width percentage and CSS aspectRatio; displays model w × w/r rounded one decimal. Native controls update on input. This is responsive graphic proportion only, not fabric size, cutting, craft/material procedure or production.

## Edge behavior

Width is percent relative host, output numeric model units not absolute pixels or physical dimensions. CSS min-height30 and border may constrain visual proportions; reported numeric ratio is requested model only. No actual fabric measurement or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
