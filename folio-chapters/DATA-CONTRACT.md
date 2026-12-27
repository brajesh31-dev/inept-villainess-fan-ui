# State and data: Folio Chapters

Initial Silk/Poetry/Letters, active index zero. Add trims nonempty title, case-sensitive uniqueness, appends and selects. Remove deletes active entry; index clamped to remaining range; empty shows No chapters/disabled remove. No undo or manuscript storage.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tabs` | `HTMLDivElement` |  |
| `#active` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral browser closure/input/DOM only. No account, network or persistent record; no real event, correspondence or official credential. Shared Blob helper presence does not imply an export feature. Reload resets. [Exact contract](contracts/component.json) · [Type-only native selectors](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
