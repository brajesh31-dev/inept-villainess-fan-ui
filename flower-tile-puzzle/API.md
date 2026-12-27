# Flower Tile Puzzle: native DOM boundary

Existing selectors, native handlers and observed output form the interface, not a custom element or JS SDK.

Four numbered tiles start 2,1,4,3. First click selects position, second swaps with selected; same tile twice clears selection by no-op swap. Check compares full ordering; prior result remains stale after swaps until Check again. Reset restores start and clears result.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tiles` | `HTMLDivElement` |  |
| `#check` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tiles` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated child references. Assigning values alone does not invoke the wired input/change/click handler. Keep source IDs unique and use document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](flower-tile-puzzle.js)
