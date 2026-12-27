# Accessibility: Lotus Medallion

Native range/color controls, text count; decorative SVG label supplemental.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#count` | `HTMLInputElement` | type=range, min=4, max=16 |
| `#ink` | `HTMLInputElement` | type=color |

Native keyboard semantics apply; summary is separate from role=status, so do not assume every model redraw is announced. Review focus after generated node replacement, readable text and 930/390/320 CSS pixels, zoom and reduced-motion behavior. Review criteria are not certified conformance.

[Markup](index.html) · [Styles](lotus-medallion.css) · [Testing](TESTING.md)
