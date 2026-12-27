# Silk Proportion: native DOM API

[Source](index.html) · [Runtime](silk-proportion.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#width` | input; type=range; min=25; max=100; value=60 | input: relative visual width |
| `#ratio` | select; no declared attributes | input: width/height ratio |

- `#ratio`: Square (`1`), 3:2 (`1.5`), 2:1 (`2`)

Declared output nodes:

- `#summary` (span)
- `#fabric` (div)
- `#size` (p)
- `#status` (p) role=status

Width percentage25–100, ratio values1,1.5,2 represent width/height. Sets fabric style.width percentage and CSS aspectRatio; displays model w × w/r rounded one decimal. Native controls update on input. This is responsive graphic proportion only, not fabric size, cutting, craft/material procedure or production.

Width is percent relative host, output numeric model units not absolute pixels or physical dimensions. CSS min-height30 and border may constrain visual proportions; reported numeric ratio is requested model only. No actual fabric measurement or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
