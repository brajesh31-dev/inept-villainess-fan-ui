# Motif Catalog: native DOM API

[Source](index.html) · [Runtime](motif-catalog.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#theme` | select; no declared attributes | change: select toy category |
| `#sort` | select; no declared attributes | change: title/code ordering |

- `#theme`: All (`All`), Flower (`Flower`), Geometry (`Geometry`), Butterfly (`Butterfly`)
- `#sort`: Title (`Title`), Code (`Code`)

Declared output nodes:

- `#summary` (span)
- `#catalog` (div)
- `#status` (p) role=status

Four fixed fictional motif entries each have title, theme, code. Native theme selects All or exact category, then sort copied subset by title or code using localeCompare. Original input list unchanged. Summary counts visible entries, not catalog size regardless of filter. No online catalog, copyrighted motif reconstruction, real inventory or export.

Theme classification is exact, case-sensitive fixed native value; sorting operates selected subset, not mutating original list. No free-text search, edit, real pattern guide or lookup. Code order lexicographic for displayed toy codes. No download.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
