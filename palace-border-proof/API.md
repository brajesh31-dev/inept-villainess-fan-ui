# Palace Border Proof: native DOM API

[Source](index.html) · [Runtime](palace-border-proof.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#width` | input; type=range; min=1; max=12; value=4 | input: CSS px width |
| `#style` | select; no declared attributes | input: CSS border style |
| `#ink` | input; type=color; value=#c6a15c | input: border color |

- `#style`: double (`double`), solid (`solid`), dashed (`dashed`)

Declared output nodes:

- `#summary` (span)
- `#proof` (div)
- `#status` (p) role=status

Native width range1–12, border style double/solid/dashed, color field. Draw sets one CSS border shorthand width px + style + color on #proof. Summary reports width and uppercased style, not color. This is CSS visual preview only, not material thickness, physical ornament, print specification or engineering.

Requested width is CSS pixels, not a physical measurement. Double border visual stroke splitting depends on browser rendering and small selected widths; summary reports selected value, not calculated stroke segments. No physical fabrication or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
