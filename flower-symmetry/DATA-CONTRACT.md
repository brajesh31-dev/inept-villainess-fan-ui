# State and data: Flower Symmetry

Sixteen cells with selected ink. Each stamp snapshots grid, sets selected cell and horizontal mirror partner if enabled. Stamping same ink still snapshots; mirror toggle applies only future stamps, not existing grid. Undo restores previous snapshot; no erase tool or export. Pure decorative puzzle.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#grid` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral browser closure/input/DOM only. No account, network or persistent record; no real event, correspondence or official credential. Shared Blob helper presence does not imply an export feature. Reload resets. [Exact contract](contracts/component.json) · [Type-only native selectors](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
