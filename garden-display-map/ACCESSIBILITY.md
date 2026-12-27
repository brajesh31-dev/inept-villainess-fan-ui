# Accessibility: Garden Display Map

Generated Area buttons include index/current label and restore focus on placement. Native selection means no drag gesture.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#display` | `HTMLSelectElement` |  |
| `#garden` | `HTMLDivElement` |  |
| `#clear` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary is separate from role=status, so do not assume every model redraw is announced. Review focus after generated node replacement, readable text and 930/390/320 CSS pixels, zoom and reduced-motion behavior. Review criteria are not certified conformance.

[Markup](index.html) · [Styles](garden-display-map.css) · [Testing](TESTING.md)
