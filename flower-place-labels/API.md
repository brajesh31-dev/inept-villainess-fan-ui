# Flower Place Labels: native DOM boundary

Existing selectors, native handlers and observed output form the interface, not a custom element or JS SDK.

Trim nonempty title, reject duplicates case-insensitively. Add stores title/shade, appends card, sets Label added. Remove splices current index and redraws; removal does not clear previous status. No print file, actual event guests or invitations.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#shade` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#labels` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#labels` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw may replace generated child references. Assigning values alone does not invoke the wired input/change/click handler. Keep source IDs unique and use document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](flower-place-labels.js)
