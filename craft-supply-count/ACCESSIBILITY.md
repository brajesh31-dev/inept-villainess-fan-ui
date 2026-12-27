# Accessibility: Craft Supply Count

Labelled native ranges and explicit paper/ribbon count text.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#kits` | `HTMLInputElement` | type=range, min=1, max=20 |
| `#paper` | `HTMLInputElement` | type=range, min=1, max=10 |
| `#ribbon` | `HTMLInputElement` | type=range, min=1, max=10 |

Native keyboard semantics apply; summary is separate from role=status, so do not assume every model redraw is announced. Review focus after generated node replacement, readable text and 930/390/320 CSS pixels, zoom and reduced-motion behavior. Review criteria are not certified conformance.

[Markup](index.html) · [Styles](craft-supply-count.css) · [Testing](TESTING.md)
