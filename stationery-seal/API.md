# Stationery Seal: native DOM API

[Source](index.html) · [Runtime](stationery-seal.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#shape` | select; no declared attributes | input: choose decorative shape |
| `#ink` | input; type=color; value=#a44f79 | input: set CSS color fill |
| `#initials` | input; value=LR; maxlength=3 | input: uppercase decorative text |

- `#shape`: Circle (`Circle`), Diamond (`Diamond`), Square (`Square`)

Declared output nodes:

- `#summary` (span)
- `#seal` (svg)
- `#status` (p) role=status

Existing decorative SVG draws one chosen geometric silhouette: circle, diamond polygon or square rect plus separate text. Ink fill selected; initials native string uppercased using JS and assigned as textContent. Summary shape/initials. No export, official seal, signature, credential, identity or authorization verification.

Native maxlength3 applies to editing; uppercase conversion can expand Unicode unexpectedly. No trim or nonempty check. Shape selection is fixed options; preview literal initials not actual signing. No file output, authentication or credential service.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
