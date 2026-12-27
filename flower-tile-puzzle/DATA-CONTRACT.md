# State and data: Flower Tile Puzzle

Four numbered tiles start 2,1,4,3. First click selects position, second swaps with selected; same tile twice clears selection by no-op swap. Check compares full ordering; prior result remains stale after swaps until Check again. Reset restores start and clears result.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tiles` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral browser closure/input/DOM only. No account, network or persistent record; no real event, correspondence or official credential. Shared Blob helper presence does not imply an export feature. Reload resets. [Exact contract](contracts/component.json) · [Type-only native selectors](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
