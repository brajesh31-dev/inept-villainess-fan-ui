# Accessibility: Lantern Paper Pattern

Native count/palette labels, each span gets descriptive aria-label and total is textual.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#palette` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=range, min=2, max=12 |

Native keyboard semantics apply; summary is separate from role=status, so do not assume every model redraw is announced. Review focus after generated node replacement, readable text and 930/390/320 CSS pixels, zoom and reduced-motion behavior. Review criteria are not certified conformance.

[Markup](index.html) · [Styles](lantern-paper-pattern.css) · [Testing](TESTING.md)
