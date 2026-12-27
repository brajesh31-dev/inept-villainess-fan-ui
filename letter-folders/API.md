# Letter Folders: native DOM boundary

Existing selectors, native handlers and observed output form the interface, not a custom element or JS SDK.

Add trimmed nonempty title and selected folder appends object; duplicates permitted, input retained. View filters by folder or All, count is visible matching rows only. Remove deletes matching object identity, not all duplicate names; changing view never removes hidden records. No mail sending or real correspondence.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#folder` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#view` | `HTMLSelectElement` |  |
| `#letters` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#letters` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child references. Assigning values alone does not invoke the wired input/change/click handler. Keep source IDs unique and use document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](letter-folders.js)
