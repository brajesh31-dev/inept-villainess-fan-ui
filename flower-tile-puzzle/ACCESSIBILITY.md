# Accessibility: Flower Tile Puzzle

Generated named position/tile buttons expose aria-pressed. Redraw no explicit focus restoration; Check output is independent of selection.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tiles` | `HTMLDivElement` |  |
| `#check` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary is separate from role=status, so do not assume every model redraw is announced. Review focus after generated node replacement, readable text and 930/390/320 CSS pixels, zoom and reduced-motion behavior. Review criteria are not certified conformance.

[Markup](index.html) · [Styles](flower-tile-puzzle.css) · [Testing](TESTING.md)
