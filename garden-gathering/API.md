# Garden Gathering: native DOM boundary

Existing selectors, native handlers and observed output form the interface, not a custom element or JS SDK.

Add requires trimmed activity and nonempty native time; stores separate objects and sorts display by time string, equal times/duplicates allowed. Remove deletes selected object identity, field values retained. Invalid input silently adds nothing. No conflict check, actual gathering, invitations or reminders.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#activity` | `HTMLInputElement` | maxlength=40 |
| `#time` | `HTMLInputElement` | type=time |
| `#add` | `HTMLButtonElement` |  |
| `#events` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#events` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child references. Assigning values alone does not invoke the wired input/change/click handler. Keep source IDs unique and use document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](garden-gathering.js)
