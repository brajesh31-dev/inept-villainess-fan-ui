# State and data: Garden Gathering

Add requires trimmed activity and nonempty native time; stores separate objects and sorts display by time string, equal times/duplicates allowed. Remove deletes selected object identity, field values retained. Invalid input silently adds nothing. No conflict check, actual gathering, invitations or reminders.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#events` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral browser closure/input/DOM only. No account, network or persistent record; no real event, correspondence or official credential. Shared Blob helper presence does not imply an export feature. Reload resets. [Exact contract](contracts/component.json) · [Type-only native selectors](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
