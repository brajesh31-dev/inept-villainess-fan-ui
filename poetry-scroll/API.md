# Poetry Scroll: native DOM API

[Source](index.html) · [Runtime](poetry-scroll.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#name` | input; value=Lotus morning; maxlength=40 | input: title preview |
| `#poem` | textarea; maxlength=300 | input: body preview and char count |
| `#export` | button; no declared attributes | click: existing plaintext download request |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#scroll` (div)
- `#title` (h2)
- `#verse` (p)
- `#status` (p) role=status

Native title and text fields mirrored raw via textContent into preview heading/body. Summary uses JavaScript string length of body only, counts UTF-16 code units rather than words or graphemes. Existing explicit download concatenates title newline body as plain text. This is a local text-only ornamental preview, no music, audio, performance or publication.

Title excluded from counter; empty body valid without readiness check. Native maxlength uses UTF-16 units, same as count under ordinary editing. Preview preserves whitespace; no markup interpreted. Existing export is local plaintext only; not music or new poetry collection, no file created here.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
