# Folio Chapters: native DOM boundary

Existing selectors, native handlers and observed output form the interface, not a custom element or JS SDK.

Initial Silk/Poetry/Letters, active index zero. Add trims nonempty title, case-sensitive uniqueness, appends and selects. Remove deletes active entry; index clamped to remaining range; empty shows No chapters/disabled remove. No undo or manuscript storage.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#add` | `HTMLButtonElement` |  |
| `#remove` | `HTMLButtonElement` |  |
| `#tabs` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tabs` | `HTMLDivElement` |  |
| `#active` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child references. Assigning values alone does not invoke the wired input/change/click handler. Keep source IDs unique and use document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](folio-chapters.js)
