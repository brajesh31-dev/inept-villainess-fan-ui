# Motif Catalog: actual DOM state and data contract

[Implementation](../motif-catalog.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#theme` | select; no declared attributes | change: select toy category |
| `#sort` | select; no declared attributes | change: title/code ordering |

- `#theme`: All (`All`), Flower (`Flower`), Geometry (`Geometry`), Butterfly (`Butterfly`)
- `#sort`: Title (`Title`), Code (`Code`)

## Declared outputs

- `#summary` (span)
- `#catalog` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed fictional motif entries each have title, theme, code. Native theme selects All or exact category, then sort copied subset by title or code using localeCompare. Original input list unchanged. Summary counts visible entries, not catalog size regardless of filter. No online catalog, copyrighted motif reconstruction, real inventory or export.

## Edge behavior

Theme classification is exact, case-sensitive fixed native value; sorting operates selected subset, not mutating original list. No free-text search, edit, real pattern guide or lookup. Code order lexicographic for displayed toy codes. No download.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
