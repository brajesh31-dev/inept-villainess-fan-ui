# Thread Palette: native DOM API

[Source](index.html) · [Runtime](thread-palette.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#a` | input; type=color; value=#c6a15c | input: color1 |
| `#b` | input; type=color; value=#a44f79 | input: color2 |
| `#c` | input; type=color; value=#73446f | input: color3 |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#palette` (div)
- `#status` (p) role=status

Reads three native CSS color values. Each creates card with uppercase hex label and 28px border-left selected color. Summary uses Set of raw native strings to count distinct values; same color may appear in multiple cards. Cards always three. No actual textile material, color measurement, craft process or palette export.

Equality uses exact native CSS strings from standard color inputs, not perceptual closeness or material shade. No blending, optical measurement, dye recipe or actual color matching. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
