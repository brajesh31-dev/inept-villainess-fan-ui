# Stationery Seal: actual DOM state and data contract

[Implementation](../stationery-seal.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#shape` | select; no declared attributes | input: choose decorative shape |
| `#ink` | input; type=color; value=#a44f79 | input: set CSS color fill |
| `#initials` | input; value=LR; maxlength=3 | input: uppercase decorative text |

- `#shape`: Circle (`Circle`), Diamond (`Diamond`), Square (`Square`)

## Declared outputs

- `#summary` (span)
- `#seal` (svg)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Existing decorative SVG draws one chosen geometric silhouette: circle, diamond polygon or square rect plus separate text. Ink fill selected; initials native string uppercased using JS and assigned as textContent. Summary shape/initials. No export, official seal, signature, credential, identity or authorization verification.

## Edge behavior

Native maxlength3 applies to editing; uppercase conversion can expand Unicode unexpectedly. No trim or nonempty check. Shape selection is fixed options; preview literal initials not actual signing. No file output, authentication or credential service.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
