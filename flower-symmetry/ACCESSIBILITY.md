# Accessibility: Flower Symmetry

Generated buttons expose one-based cell and ink, redraw restores clicked cell focus. Undo disabled empty.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ink` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#grid` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary is separate from role=status, so do not assume every model redraw is announced. Review focus after generated node replacement, readable text and 930/390/320 CSS pixels, zoom and reduced-motion behavior. Review criteria are not certified conformance.

[Markup](index.html) · [Styles](flower-symmetry.css) · [Testing](TESTING.md)
