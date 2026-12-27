# Poetry Scroll: actual DOM state and data contract

[Implementation](../poetry-scroll.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#name` | input; value=Lotus morning; maxlength=40 | input: title preview |
| `#poem` | textarea; maxlength=300 | input: body preview and char count |
| `#export` | button; no declared attributes | click: existing plaintext download request |

No native select options.

## Declared outputs

- `#summary` (span)
- `#scroll` (div)
- `#title` (h2)
- `#verse` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native title and text fields mirrored raw via textContent into preview heading/body. Summary uses JavaScript string length of body only, counts UTF-16 code units rather than words or graphemes. Existing explicit download concatenates title newline body as plain text. This is a local text-only ornamental preview, no music, audio, performance or publication.

## Edge behavior

Title excluded from counter; empty body valid without readiness check. Native maxlength uses UTF-16 units, same as count under ordinary editing. Preview preserves whitespace; no markup interpreted. Existing export is local plaintext only; not music or new poetry collection, no file created here.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
